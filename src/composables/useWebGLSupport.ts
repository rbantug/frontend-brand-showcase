/**
 * Client-only WebGL availability check for the 3D viewer (3D-01).
 * Returns false during SSG prerender (no window/document) and in
 * environments without a WebGL context, so unsupported visitors
 * simply never see slide 04.
 */
export function isWebGLAvailable(): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') return false

  try {
    const canvas = document.createElement('canvas')
    const context = canvas.getContext('webgl2') ?? canvas.getContext('webgl')
    if (!context) return false
    // Release the probe context immediately; the real viewer creates its own.
    context.getExtension?.('WEBGL_lose_context')?.loseContext()
    return true
  } catch {
    return false
  }
}
