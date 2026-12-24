// Embed URL for a YouTube or Google Drive video link, or null if it is neither.
export function videoEmbedUrl(url: string): string | null {
  const youtube = url.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{6,})/);
  if (youtube) return `https://www.youtube-nocookie.com/embed/${youtube[1]}`;
  const drive = url.match(/drive\.google\.com\/file\/d\/([\w-]{20,})/);
  if (drive) return `https://drive.google.com/file/d/${drive[1]}/preview`;
  return null;
}
