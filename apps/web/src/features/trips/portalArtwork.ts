// Keep the early HTML preload and the responsive React image on the same URL and candidate.
// Cover scales the 3:2 master to at least 1.5 times the illustration's height.
export const portalImageSizes =
  "(width < 640px) max(100vw, 84dvh), (width < 1024px) max(100vw, 99dvh), max(100vw, 150dvh)"

function artwork(name: string) {
  const base = `/portal/hero-portal-${name}`
  return {
    src: `${base}.webp`,
    srcSet: `${base}-768.webp 768w, ${base}-1080.webp 1080w, ${base}.webp 1536w`,
  }
}

export const portalArtwork = { light: artwork("sky"), dark: artwork("night-2") }
