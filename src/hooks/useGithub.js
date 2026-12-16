import { useEffect, useState } from 'react'
import { USER } from '../data/portfolio.js'

export function useGithub() {
  const [data, setData] = useState({ user: null, repos: [] })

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
      .then(([user, repos]) => setData({ user, repos: Array.isArray(repos) ? repos : [] }))
      .catch((error) => {
        if (error.name !== 'AbortError') {
          console.error('Unable to load GitHub profile data.', error)
        }
      })

    return () => ctl.abort()
  }, [])

  return data
}
