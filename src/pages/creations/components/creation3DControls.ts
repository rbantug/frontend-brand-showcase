/**
 * Pure view-state math for the 3D viewer (3D-02): drag/keyboard rotation,
 * wheel/pinch zoom, and the reset view. Kept free of Three.js so the
 * clamping behaviour is unit-testable without WebGL.
 */
export interface Creation3DView {
  rotationX: number
  rotationY: number
  distance: number
}

export const DEFAULT_VIEW: Readonly<Creation3DView> = {
  rotationX: 0,
  rotationY: 0,
  distance: 3.2,
}

export const MIN_DISTANCE = 1.8
export const MAX_DISTANCE = 6
export const MAX_ROTATION_X = 1.2

const DRAG_ROTATION_SPEED = 0.005
const WHEEL_ZOOM_SPEED = 0.001

export function createDefaultView(): Creation3DView {
  return { ...DEFAULT_VIEW }
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value))
}

export function rotateViewByDrag(
  view: Creation3DView,
  deltaX: number,
  deltaY: number,
): Creation3DView {
  return {
    ...view,
    rotationX: clamp(
      view.rotationX + deltaY * DRAG_ROTATION_SPEED,
      -MAX_ROTATION_X,
      MAX_ROTATION_X,
    ),
    rotationY: view.rotationY + deltaX * DRAG_ROTATION_SPEED,
  }
}

export function rotateViewByKeyboard(
  view: Creation3DView,
  deltaX: number,
  deltaY: number,
): Creation3DView {
  return {
    ...view,
    rotationX: clamp(view.rotationX + deltaY, -MAX_ROTATION_X, MAX_ROTATION_X),
    rotationY: view.rotationY + deltaX,
  }
}

export function zoomViewByFactor(view: Creation3DView, factor: number): Creation3DView {
  if (!Number.isFinite(factor) || factor <= 0) return view
  return { ...view, distance: clamp(view.distance / factor, MIN_DISTANCE, MAX_DISTANCE) }
}

export function zoomViewByWheel(view: Creation3DView, deltaY: number): Creation3DView {
  return zoomViewByFactor(view, Math.exp(-deltaY * WHEEL_ZOOM_SPEED))
}

export function zoomViewToDistance(view: Creation3DView, distance: number): Creation3DView {
  return { ...view, distance: clamp(distance, MIN_DISTANCE, MAX_DISTANCE) }
}
