export interface Picture {
  img: { src: string; w: number; h: number }
  sources: Record<string, string>
}

export interface ManifestImage {
  picture: Picture
  alt: string
  /** CSS object-position keeping the subject in frame when the photo is cropped to fill its slot. */
  focus?: string
}
