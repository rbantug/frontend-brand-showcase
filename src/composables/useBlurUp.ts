/**
 * Blur-up reveal: images start transparent over their blurred thumb
 * background and gain `.is-loaded` (opacity 1) once loaded. The mount
 * sweep covers images that completed before hydration attached @load
 * listeners (SSR-prerendered pages).
 */
export function markImageLoaded(event: Event): void {
  ;(event.currentTarget as HTMLElement | null)?.classList.add('is-loaded')
}

export function revealLoadedImages(root: HTMLElement | null): void {
  root?.querySelectorAll('img').forEach((image) => {
    if (image.complete && image.naturalWidth > 0) {
      image.classList.add('is-loaded')
    }
  })
}
