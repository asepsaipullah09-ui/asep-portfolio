import { useCallback, useEffect, useState } from 'react'
import { USER } from '../data/portfolio.js'

export function useGithub() {
  const [data, setData] = useState({
    user: null,
    repos: [],
    loading: true,
    error: null,
  })
  const [requestId, setRequestId] = useState(0)

  const retry = useCallback(() => {
    setData((current) => ({ ...current, loading: true, error: null }))
    setRequestId((current) => current + 1)
  }, [])

  useEffect(() => {
    const ctl = new AbortController()

    const get = (path) =>
      fetch(`https://api.github.com/users/${USER}${path}`, { signal: ctl.signal }).then((response) => {
        if (!response.ok) {
          throw new Error(`GitHub API request failed (${response.status})`)
        }
        return response.json()
      })

    Promise.all([get(''), get('/repos?per_page=100&sort=pushed')])
      .then(([user, repos]) => setData({
        user,
        repos: Array.isArray(repos) ? repos : [],
        loading: false,
        error: null,
      }))
      .catch((error) => {
        if (error.name !== 'AbortError') {
          console.error('Unable to load GitHub profile data.', error)
          setData((current) => ({
            ...current,
            loading: false,
            error: 'GitHub profile data is temporarily unavailable.',
          }))
        }
      })

    return () => ctl.abort()
  }, [requestId])

  return { ...data, retry }
}
