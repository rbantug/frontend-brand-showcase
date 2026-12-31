import { afterEach, describe, expect, it, vi } from 'vitest'

import { isWebGLAvailable } from '@/composables/useWebGLSupport'

function stubGetContext(implementation: () => unknown) {
  return vi
    .spyOn(HTMLCanvasElement.prototype, 'getContext')
    .mockImplementation(implementation as typeof HTMLCanvasElement.prototype.getContext)
}

describe('isWebGLAvailable', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('returns true when a WebGL context can be created', () => {
    stubGetContext(() => ({}))

    expect(isWebGLAvailable()).toBe(true)
  })

  it('returns false when no WebGL context can be created', () => {
    stubGetContext(() => null)

    expect(isWebGLAvailable()).toBe(false)
  })

  it('returns false instead of throwing when context creation fails', () => {
    stubGetContext(() => {
      throw new Error('WebGL unavailable')
    })

    expect(isWebGLAvailable()).toBe(false)
  })
})
