const DRIVE_THUMBNAIL_BASE = 'https://drive.google.com/thumbnail';
const DRIVE_THUMBNAIL_DEFAULT_SIZE = 'w1280';

function driveUrl(id: string, size = DRIVE_THUMBNAIL_DEFAULT_SIZE) {
  return `${DRIVE_THUMBNAIL_BASE}?id=${id}&sz=${size}`;
}

export function resolveImageUrl(src?: string, size = DRIVE_THUMBNAIL_DEFAULT_SIZE) {
  if (!src) return src;

  const normalized = src
    .trim()
    .replace(/^h(https?:\/\/)/, '$1');

  const driveFileMatch = normalized.match(/https?:\/\/drive\.google\.com\/file\/d\/([^/]+)(?:\/view(?:\?.*)?)?/);
  if (driveFileMatch) {
    return driveUrl(driveFileMatch[1], size);
  }

  const driveOpenMatch = normalized.match(/https?:\/\/drive\.google\.com\/open\?id=([^&]+)/);
  if (driveOpenMatch) {
    return driveUrl(driveOpenMatch[1], size);
  }

  const driveUcMatch = normalized.match(/https?:\/\/drive\.google\.com\/uc\?(?:.*&)?id=([^&]+)/);
  if (driveUcMatch) {
    return driveUrl(driveUcMatch[1], size);
  }

  const driveThumbnailMatch = normalized.match(/https?:\/\/drive\.google\.com\/thumbnail\?(?:.*&)?id=([^&]+)/);
  if (driveThumbnailMatch) {
    return driveUrl(driveThumbnailMatch[1], size);
  }

  return normalized;
}
