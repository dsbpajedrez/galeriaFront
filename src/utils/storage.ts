const TOKEN_KEY = 'arte.token'

let cachedToken: string | null = null
let isTokenCacheLoaded = false

export function getStoredToken(): string | null {
  try {
    if (!isTokenCacheLoaded) {
      cachedToken = localStorage.getItem(TOKEN_KEY)
      isTokenCacheLoaded = true
    }
    return cachedToken
  } catch {
    return null
  }
}

export function setStoredToken(token: string) {
  try {
    localStorage.setItem(TOKEN_KEY, token)
    cachedToken = token
    isTokenCacheLoaded = true
  } catch {
    // ignore
  }
}

export function clearStoredToken() {
  try {
    localStorage.removeItem(TOKEN_KEY)
    cachedToken = null
    isTokenCacheLoaded = true
  } catch {
    // ignore
  }
}

