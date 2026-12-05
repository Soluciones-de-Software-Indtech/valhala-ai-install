import { afterEach, describe, expect, it, vi } from 'vitest'

vi.mock('@/valhala/shell', () => ({ CLASSIC_SHELL_ALLOWED: false }))

describe('Valhala AI shell lock', () => {
  afterEach(() => {
    window.localStorage.clear()
    vi.resetModules()
  })

  it('always renders the redesign and never offers the way back to classic', async () => {
    window.localStorage.setItem('hermes.desktop.agentShell.v1', 'false')
    const shell = await import('@/store/shell-variant')

    expect(shell.SHELL_SWITCH_AVAILABLE).toBe(false)
    expect(shell.$portalPreferred.get()).toBe(true)
    expect(shell.$portalShell.get()).toBe(true)

    shell.setPortalPreferred(false)

    expect(shell.$portalPreferred.get()).toBe(true)
    expect(shell.$portalShell.get()).toBe(true)
  })
})
