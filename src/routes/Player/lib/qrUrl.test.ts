import { afterEach, describe, expect, it, vi } from 'vitest'
import { buildQrUrl, getQrBaseUrl } from './qrUrl'

const stubBase = (baseURI: string) => vi.stubGlobal('document', { baseURI })

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('getQrBaseUrl', () => {
  it('returns the app root from document.baseURI', () => {
    stubBase('http://karaoke.local/')
    expect(getQrBaseUrl().href).toBe('http://karaoke.local/')
  })

  it('drops a trailing /player (builds without a base tag)', () => {
    stubBase('http://karaoke.local/player')
    expect(getQrBaseUrl().href).toBe('http://karaoke.local/')
  })

  it('prefers a parseable admin-supplied URL', () => {
    stubBase('http://karaoke.local/')
    expect(getQrBaseUrl('https://example.com/party?x=1').href).toBe('https://example.com/party?x=1')
  })

  it('falls back to the app root for an unparseable admin URL', () => {
    stubBase('http://karaoke.local/')
    expect(getQrBaseUrl('not a url').href).toBe('http://karaoke.local/')
  })
})

describe('buildQrUrl', () => {
  it('sets the roomId on the app root', () => {
    stubBase('http://karaoke.local/')
    expect(buildQrUrl({ roomId: 3 }).href).toBe('http://karaoke.local/?roomId=3')
  })

  it('appends the room password only when the pref asks for it', () => {
    stubBase('http://karaoke.local/')
    expect(buildQrUrl({ roomId: 3, password: 'c2VjcmE0', includePassword: true }).href)
      .toBe('http://karaoke.local/?roomId=3&password=c2VjcmE0')
    expect(buildQrUrl({ roomId: 3, password: 'c2VjcmE0' }).href)
      .toBe('http://karaoke.local/?roomId=3')
    expect(buildQrUrl({ roomId: 3, includePassword: true }).href)
      .toBe('http://karaoke.local/?roomId=3')
  })

  it('keeps extra params of a custom URL', () => {
    stubBase('http://karaoke.local/')
    expect(buildQrUrl({ customUrl: 'https://example.com/party?x=1', roomId: 3 }).href)
      .toBe('https://example.com/party?x=1&roomId=3')
  })
})
