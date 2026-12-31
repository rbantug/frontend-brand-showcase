import { describe, expect, it } from 'vitest'

import {
  DEFAULT_VIEW,
  MAX_DISTANCE,
  MAX_ROTATION_X,
  MIN_DISTANCE,
  createDefaultView,
  rotateViewByDrag,
  rotateViewByKeyboard,
  zoomViewByFactor,
  zoomViewByWheel,
  zoomViewToDistance,
} from '@/pages/creations/components/creation3DControls'

describe('creation3DControls', () => {
  it('starts from the default view', () => {
    expect(createDefaultView()).toEqual({ rotationX: 0, rotationY: 0, distance: 3.2 })
    expect(DEFAULT_VIEW.distance).toBe(3.2)
  })

  it('rotates by drag deltas and clamps vertical rotation', () => {
    const view = rotateViewByDrag(createDefaultView(), 100, 50)
    expect(view.rotationY).toBeCloseTo(0.5)
    expect(view.rotationX).toBeCloseTo(0.25)

    const clamped = rotateViewByDrag(view, 0, 100000)
    expect(clamped.rotationX).toBe(MAX_ROTATION_X)

    const clampedDown = rotateViewByDrag(view, 0, -100000)
    expect(clampedDown.rotationX).toBe(-MAX_ROTATION_X)
  })

  it('rotates by keyboard steps with the same clamp', () => {
    const view = rotateViewByKeyboard(createDefaultView(), 0.15, -0.15)
    expect(view.rotationY).toBeCloseTo(0.15)
    expect(view.rotationX).toBeCloseTo(-0.15)
    expect(rotateViewByKeyboard(view, 0, -100).rotationX).toBe(-MAX_ROTATION_X)
  })

  it('zooms by factor and wheel delta, clamped to the distance limits', () => {
    expect(zoomViewByFactor(createDefaultView(), 1.6).distance).toBeCloseTo(2)
    expect(zoomViewByFactor(createDefaultView(), 100).distance).toBe(MIN_DISTANCE)
    expect(zoomViewByFactor(createDefaultView(), 0.01).distance).toBe(MAX_DISTANCE)
    expect(zoomViewByFactor(createDefaultView(), 0).distance).toBe(DEFAULT_VIEW.distance)

    expect(zoomViewByWheel(createDefaultView(), -100).distance).toBeLessThan(3.2)
    expect(zoomViewByWheel(createDefaultView(), 100).distance).toBeGreaterThan(3.2)
    expect(zoomViewByWheel(createDefaultView(), -100000).distance).toBe(MIN_DISTANCE)
  })

  it('clamps pinch distances', () => {
    expect(zoomViewToDistance(createDefaultView(), 0.5).distance).toBe(MIN_DISTANCE)
    expect(zoomViewToDistance(createDefaultView(), 99).distance).toBe(MAX_DISTANCE)
    expect(zoomViewToDistance(createDefaultView(), 4).distance).toBe(4)
  })

  it('does not mutate the input view', () => {
    const view = createDefaultView()
    rotateViewByDrag(view, 100, 100)
    zoomViewByWheel(view, -100)
    expect(view).toEqual(createDefaultView())
  })
})
