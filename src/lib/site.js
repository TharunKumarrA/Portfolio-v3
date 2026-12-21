export const navigation = [
  { href: "/projects", label: "Work" },
  { href: "/experience", label: "Experience" },
  { href: "/writing", label: "Writing" },
  { href: "/clippings", label: "Clippings" },
  { href: "/about", label: "About" },
  { href: "/resume", label: "Résumé" },
];
const productionOrigin = "https://tharun-kumarr.vercel.app";

export function getSiteOrigin(value = process.env.NEXT_PUBLIC_SITE_URL) {
  if (!value && process.env.VERCEL_ENV === "production") value = productionOrigin;
  if (!value) return undefined;
  const url = new URL(value);
  if (!["http:", "https:"].includes(url.protocol))
    throw new Error("Site URL must use HTTP or HTTPS");
  return url.origin;
}
export function pageMetadata(title, description, path) {
  const origin = getSiteOrigin();
  return {
    title,
    description,
    ...(origin
      ? { alternates: { canonical: new URL(path, origin).href } }
      : {}),
  };
}
