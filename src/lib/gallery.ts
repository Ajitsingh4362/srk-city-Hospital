import { cacheLife } from "next/cache";
import { gallery as builtIn, type GalleryPhoto } from "@/content/site";

type Row = { image_url: string; title: string | null };

/**
 * Photos for the website gallery: the ones uploaded in Admin → Gallery (visible,
 * in their admin order) first, then the hospital's built-in photos.
 * Kept for a minute, so visitors don't wait for the database and a new upload shows up soon after.
 * If the database can't be reached, only the built-in photos are shown.
 */
export async function getGalleryPhotos(): Promise<GalleryPhoto[]> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 60, expire: 86400 });
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const slug = process.env.NEXT_PUBLIC_TENANT_SLUG;
  if (!url || !anon || !slug) return builtIn;

  const headers = { apikey: anon };
  try {
    const t = await fetch(`${url}/rest/v1/tenants?select=id&slug=eq.${encodeURIComponent(slug)}`, { headers });
    const tenantId = ((await t.json()) as { id: string }[])[0]?.id;
    if (!tenantId) return builtIn;

    const r = await fetch(
      `${url}/rest/v1/gallery?select=image_url,title&tenant_id=eq.${tenantId}&visible=is.true&order=sort_order.asc,created_at.desc`,
      { headers },
    );
    if (!r.ok) return builtIn;
    const rows = (await r.json()) as Row[];
    const uploaded: GalleryPhoto[] = rows.map((g) => {
      const t = g.title?.trim() ?? "";
      return { src: g.image_url, alt: { en: t, hi: t } };
    });
    return [...uploaded, ...builtIn];
  } catch {
    return builtIn;
  }
}
