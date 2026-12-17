import { act, renderHook, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useGithub } from './useGithub.js'

describe('useGithub', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn())
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('loads user and repository data', async () => {
    const fetchMock = vi.mocked(fetch)
    fetchMock
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ followers: 9, public_repos: 16 }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [{ name: 'asep-portfolio' }],
      })

    const { result } = renderHook(() => useGithub())

    await waitFor(() => expect(result.current.loading).toBe(false))
    expect(result.current.user).toEqual({ followers: 9, public_repos: 16 })
    expect(result.current.repos).toEqual([{ name: 'asep-portfolio' }])
    expect(result.current.error).toBeNull()
  })

  it('reports an error and can retry the request', async () => {
    const fetchMock = vi.mocked(fetch)
    fetchMock
      .mockRejectedValueOnce(new Error('network unavailable'))
      .mockRejectedValueOnce(new Error('network unavailable'))
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ followers: 9, public_repos: 16 }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [{ name: 'asep-portfolio' }],
      })

    const { result } = renderHook(() => useGithub())

    await waitFor(() => expect(result.current.error).not.toBeNull())
    expect(result.current.loading).toBe(false)

    act(() => result.current.retry())

    await waitFor(() => expect(result.current.loading).toBe(false))
    expect(result.current.error).toBeNull()
    expect(result.current.repos).toEqual([{ name: 'asep-portfolio' }])
  })
})
