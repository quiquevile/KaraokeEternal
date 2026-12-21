// The QR always opens the app root: document.baseURI is route-independent
// (the build injects <base href>), so the encoded URL matches what the
// player's own QR shows no matter which screen it is built from.
// An admin-supplied URL is unconstrained, so anything unparseable falls back.
export const getQrBaseUrl = (customURL?: string) => {
  if (customURL) {
    try {
      return new URL(customURL)
    } catch { /* fall through */ }
  }

  const url = new URL(document.baseURI)
  url.pathname = url.pathname.replace(/\/player$/, '')
  return url
}

interface BuildQrUrlOptions {
  customUrl?: string
  roomId: number
  // reversible room key (base64), exactly as it travels in the URL
  password?: string | null
  includePassword?: boolean
}

export const buildQrUrl = ({ customUrl, roomId, password, includePassword }: BuildQrUrlOptions) => {
  const url = getQrBaseUrl(customUrl)
  url.searchParams.set('roomId', String(roomId))

  if (includePassword && password) {
    url.searchParams.append('password', password)
  }

  return url
}
