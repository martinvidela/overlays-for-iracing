import { useEffect, useState } from 'react'

export const FALLBACK_VERSION = 'v0.2.0'
export const GITHUB_REPO_URL = 'https://github.com/patricio-ar/overlays-for-iracing'
export const LATEST_RELEASE_URL =
  'https://github.com/patricio-ar/overlays-for-iracing/releases/latest'
export const WINDOWS_DOWNLOAD_URL =
  'https://github.com/patricio-ar/overlays-for-iracing/releases/latest/download/Overlays-for-iRacing.zip'

const RELEASE_API_URL =
  'https://api.github.com/repos/patricio-ar/overlays-for-iracing/releases/latest'
const CACHE_KEY = 'halfsec_latest_release_tag'

function normalizeTag(raw: string): string {
  const trimmed = raw.trim()
  if (!trimmed) return FALLBACK_VERSION
  return trimmed.startsWith('v') ? trimmed : `v${trimmed}`
}

export function useLatestRelease() {
  const [version, setVersion] = useState<string>(() => {
    try {
      const cached = sessionStorage.getItem(CACHE_KEY)
      return cached ? normalizeTag(cached) : FALLBACK_VERSION
    } catch {
      return FALLBACK_VERSION
    }
  })

  useEffect(() => {
    try {
      const cached = sessionStorage.getItem(CACHE_KEY)
      if (cached) return
    } catch {
      // Ignore storage access errors in restricted contexts
    }

    const controller = new AbortController()

    async function fetchLatestVersion() {
      try {
        const response = await fetch(RELEASE_API_URL, {
          headers: {
            Accept: 'application/vnd.github+json',
          },
          signal: controller.signal,
        })

        if (!response.ok) return

        const data: unknown = await response.json()
        if (
          typeof data === 'object' &&
          data !== null &&
          'tag_name' in data &&
          typeof data.tag_name === 'string' &&
          data.tag_name.trim().length > 0
        ) {
          const normalized = normalizeTag(data.tag_name)
          setVersion(normalized)
          try {
            sessionStorage.setItem(CACHE_KEY, normalized)
          } catch {
            // Ignore storage write errors
          }
        }
      } catch {
        // Fallback to FALLBACK_VERSION on network error, abort, or rate limit
      }
    }

    void fetchLatestVersion()

    return () => {
      controller.abort()
    }
  }, [])

  return { version }
}
