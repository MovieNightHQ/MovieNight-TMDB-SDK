export const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/" as const;

export const IMAGE_SIZES = {
  backdrop: ["w300", "w780", "w1280", "original"],
  logo: ["w45", "w92", "w154", "w185", "w300", "w500", "original"],
  poster: ["w92", "w154", "w185", "w342", "w500", "w780", "original"],
  profile: ["w45", "w185", "h632", "original"],
  still: ["w92", "w185", "w300", "original"],
} as const;

export type ImageKind = keyof typeof IMAGE_SIZES;
export type BackdropSize = (typeof IMAGE_SIZES.backdrop)[number];
export type LogoSize = (typeof IMAGE_SIZES.logo)[number];
export type PosterSize = (typeof IMAGE_SIZES.poster)[number];
export type ProfileSize = (typeof IMAGE_SIZES.profile)[number];
export type StillSize = (typeof IMAGE_SIZES.still)[number];

export type ImageSize =
  | BackdropSize
  | LogoSize
  | PosterSize
  | ProfileSize
  | StillSize;

export function imageUrl(
  path: string | null | undefined,
  size: ImageSize,
): string | null {
  if (!path) {
    return null;
  }
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${IMAGE_BASE_URL}${size}${normalizedPath}`;
}
