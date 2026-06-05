import { NextResponse } from "next/server";
import { listGuests } from "@/lib/repositories/guests";
import { requireAdminSession } from "@/lib/security/session";
import { guestsToCsv } from "@/lib/utils/csv";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  await requireAdminSession();
  const csv = guestsToCsv(await listGuests());

  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="scary-birthday-rsvp.csv"`
    }
  });
}
