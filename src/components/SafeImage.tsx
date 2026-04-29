import type { ImgHTMLAttributes } from 'react';
import { resolveImageUrl } from '../lib/image';

interface SafeImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  src?: string;
}

const DRIVE_THUMBNAIL_URL_RE = /^https:\/\/drive\.google\.com\/thumbnail\?id=([^&]+)&sz=([^&]+)/;

function isDriveThumbnailUrl(url?: string) {
  return typeof url === 'string' && DRIVE_THUMBNAIL_URL_RE.test(url);
}

function createDriveDirectUrl(thumbnailUrl: string) {
  const match = thumbnailUrl.match(DRIVE_THUMBNAIL_URL_RE);
  if (!match) return thumbnailUrl;
  const [, id, size] = match;
  return `https://lh3.googleusercontent.com/d/${id}=${size}`;
}

export default function SafeImage({ src, ...props }: SafeImageProps) {
  const resolvedUrl = resolveImageUrl(src);
  const isDrive = isDriveThumbnailUrl(resolvedUrl);
  const imageUrl = isDrive ? createDriveDirectUrl(resolvedUrl) : resolvedUrl;

  return (
    <img
      src={imageUrl}
      referrerPolicy={isDrive ? 'no-referrer' : undefined}
      crossOrigin={isDrive ? 'anonymous' : undefined}
      {...props}
    />
  );
}
