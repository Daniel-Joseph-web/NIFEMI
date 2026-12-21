export const PORTFOLIO_MEDIA_BUCKET = "portfolio-media";
export const MAX_IMAGE_BYTES = 8 * 1024 * 1024;
export const MAX_RESUME_BYTES = 20 * 1024 * 1024;

const imageTypes = new Set(["image/jpeg", "image/png", "image/webp", "image/avif", "image/gif"]);

export function getUploadKind(file: File): "image" | "resume" | null {
  if (imageTypes.has(file.type) && file.size <= MAX_IMAGE_BYTES) return "image";
  if (file.type === "application/pdf" && file.size <= MAX_RESUME_BYTES) return "resume";
  return null;
}
