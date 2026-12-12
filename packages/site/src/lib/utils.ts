export function extractYoutubeId(url: string): string | null {
  // Match ?v=ID or &v=ID
  let match = url.match(/[?&]v=([^&]+)/);
  if (match) return match[1];
  // Match youtu.be/ID
  match = url.match(/youtu\.be\/([^?&/]+)/);
  if (match) return match[1];
  return null;
}

export const formatDate = (
  date: string,
  format: "short" | "long" | "auto" = "auto",
) => {
  const value = new Date(date);
  if (!Number.isFinite(value.getTime())) return "";
  if (
    format === "short" ||
    (format === "auto" &&
      value.getUTCFullYear() === new Date().getUTCFullYear())
  ) {
    return value.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      timeZone: "UTC",
    });
  }
  return value.toISOString().slice(0, 10);
};
