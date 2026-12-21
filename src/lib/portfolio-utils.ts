export function safeHref(value: string, fallback = "#"): string {
  const href = value.trim();
  if (!href) return fallback;
  if (href.startsWith("/") && !href.startsWith("//") && !href.startsWith("/\\")) return href;
  if (href.startsWith("#")) return href;
  try {
    const url = new URL(href);
    if (["http:", "https:", "mailto:", "tel:"].includes(url.protocol)) return href;
  } catch {
    // Invalid and unsupported schemes are not rendered as links.
  }
  return fallback;
}

export function sectionAnchor(id: string): string {
  return id === "hero" ? "home" : id;
}
