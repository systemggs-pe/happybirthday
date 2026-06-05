import "server-only";
import crypto from "node:crypto";
import { getSupabaseAdminClient } from "@/lib/supabase/admin";

type MemoryEntry = {
  hits: number;
  resetAt: number;
};

const memory = new Map<string, MemoryEntry>();

function hashKey(key: string) {
  return crypto.createHash("sha256").update(key).digest("hex");
}

export async function checkRateLimit(
  bucket: string,
  key: string,
  limit: number,
  windowSeconds: number
): Promise<{ allowed: boolean; resetAt: Date }> {
  const now = Date.now();
  const resetAt = new Date(now + windowSeconds * 1000);
  const safeKey = hashKey(key || "unknown");
  const supabase = getSupabaseAdminClient();

  if (!supabase) {
    const mapKey = `${bucket}:${safeKey}`;
    const current = memory.get(mapKey);
    if (!current || current.resetAt < now) {
      memory.set(mapKey, { hits: 1, resetAt: resetAt.getTime() });
      return { allowed: true, resetAt };
    }
    current.hits += 1;
    return { allowed: current.hits <= limit, resetAt: new Date(current.resetAt) };
  }

  const { data } = await supabase
    .from("rate_limits")
    .select("*")
    .eq("bucket", bucket)
    .eq("key_hash", safeKey)
    .maybeSingle();

  if (!data || new Date(data.reset_at).getTime() < now) {
    await supabase.from("rate_limits").upsert(
      {
        bucket,
        key_hash: safeKey,
        hits: 1,
        reset_at: resetAt.toISOString()
      },
      { onConflict: "bucket,key_hash" }
    );
    return { allowed: true, resetAt };
  }

  const hits = Number(data.hits) + 1;
  await supabase
    .from("rate_limits")
    .update({ hits })
    .eq("bucket", bucket)
    .eq("key_hash", safeKey);

  return { allowed: hits <= limit, resetAt: new Date(data.reset_at) };
}
