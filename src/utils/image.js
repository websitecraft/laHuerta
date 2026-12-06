// Pide las fotos de Unsplash al tamaño en que se muestran (más ligeras y en formato moderno).
// Las fotos de otros sitios o las propias del proyecto se usan tal cual.
//   imageSrc("https://images.unsplash.com/photo-123", 400)
//   -> "https://images.unsplash.com/photo-123?w=400&q=70&auto=format&fit=crop"
export function imageSrc(src, width) {
  if (!src || !src.startsWith("https://images.unsplash.com/")) return src;
  const url = new URL(src);
  url.searchParams.set("w", String(width));
  url.searchParams.set("q", "70");
  url.searchParams.set("auto", "format");
  url.searchParams.set("fit", "crop");
  return url.toString();
}
