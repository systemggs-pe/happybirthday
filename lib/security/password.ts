import "server-only";
import bcrypt from "bcryptjs";
import crypto from "node:crypto";

function timingSafeEqual(a: string, b: string) {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  if (left.length !== right.length) return false;
  return crypto.timingSafeEqual(left, right);
}

export async function verifyAdminPassword(password: string) {
  const hash = process.env.ADMIN_PASSWORD_HASH;

  if (!hash) {
    if (process.env.NODE_ENV === "production") {
      throw new Error("ADMIN_PASSWORD_HASH no esta configurado.");
    }
    return timingSafeEqual(password, "admin12345");
  }

  if (hash.startsWith("$2")) {
    return bcrypt.compare(password, hash);
  }

  if (process.env.NODE_ENV === "production") {
    throw new Error("ADMIN_PASSWORD_HASH debe ser un hash bcrypt.");
  }

  return timingSafeEqual(password, hash);
}
