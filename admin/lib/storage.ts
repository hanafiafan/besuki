import fs from "node:fs";
import os from "node:os";
import path from "node:path";

/**
 * Mengembalikan direktori data SQLite yang aman untuk ditulis.
 * Di Vercel Serverless (/var/task read-only), otomatis memakai /tmp.
 */
export function getDataDir(): string {
  const dir = process.env.CMS_DATA_DIR
    ? path.resolve(process.env.CMS_DATA_DIR)
    : process.env.VERCEL === "1"
      ? path.join(os.tmpdir(), "besuki-cms-data")
      : path.join(process.cwd(), "data");
  fs.mkdirSync(dir, { recursive: true });
  return dir;
}

/**
 * Mengembalikan direktori unggahan media yang aman untuk ditulis.
 */
export function getUploadDir(): string {
  const dir = process.env.CMS_UPLOAD_DIR
    ? path.resolve(process.env.CMS_UPLOAD_DIR)
    : process.env.VERCEL === "1"
      ? path.join(os.tmpdir(), "besuki-cms-uploads")
      : path.join(process.cwd(), "public", "uploads");
  fs.mkdirSync(dir, { recursive: true });
  return dir;
}
