export async function notifyWebRevalidate() {
  const webUrl = process.env.NEXT_PUBLIC_WEB_URL?.trim();
  if (!webUrl) return;
  try {
    const headers: Record<string, string> = { "Content-Type": "application/json" };
    if (process.env.CMS_REVALIDATE_SECRET) {
      headers["X-Revalidate-Secret"] = process.env.CMS_REVALIDATE_SECRET;
    }
    await fetch(`${webUrl.replace(/\/$/, "")}/api/revalidate`, {
      method: "POST",
      headers,
      body: JSON.stringify({ tag: "cms" }),
      signal: AbortSignal.timeout(2000),
    });
  } catch {
    // Situs publik mungkin sedang tidak aktif di localhost; abaikan tanpa menggagalkan penyimpanan CMS.
  }
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export function resolvePreviewImage(src: string): string {
  if (!src) return "";
  if (src.startsWith("http://") || src.startsWith("https://") || src.startsWith("/api/uploads/") || src.startsWith("/logo-")) {
    return src;
  }
  const webUrl = (process.env.NEXT_PUBLIC_WEB_URL || "http://localhost:3000").replace(/\/$/, "");
  return `${webUrl}${src.startsWith("/") ? "" : "/"}${src}`;
}
