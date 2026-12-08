import { afterEach, expect, it, vi } from 'vitest'
import { api } from './client'

afterEach(() => vi.unstubAllGlobals())

const root = { name: 'music', display_name: 'Music', host_path: '/music' }
const cases = [
  ['PUT', 'cover', { auto_write: false }, () => api.updateCoverSettings({ auto_write: false })],
  ['PUT', 'organize', { mode: 'off' }, () => api.updateOrganizeSettings({ mode: 'off' })],
  ['PUT', 'dedupe', { auto_scan: false }, () => api.updateDedupeSettings({ auto_scan: false })],
  ['PUT', 'lyrics', { translation: 'off' }, () => api.updateLyricsSettings({ translation: 'off' })],
  ['PUT', 'acoustid', { enabled: false }, () => api.updateAcoustidSettings({ enabled: false })],
  ['PUT', 'roots', { labels: { music: 'Music' } }, () => api.updateRootLabels({ music: 'Music' })],
  ['PUT', 'roots', { roots: [root] }, () => api.updateRootDisplay([root])],
  ['POST', 'roots', { name: 'new', path: '/new' }, () => api.addRoot({ name: 'new', path: '/new' })],
] as const

it.each(cases)('%s /settings/%s sends the form values', async (method, section, body, save) => {
  const fetch = vi.fn().mockResolvedValue(new Response('{}'))
  vi.stubGlobal('fetch', fetch)
  await save()
  expect(fetch).toHaveBeenCalledWith(`/api/v1/settings/${section}`, expect.objectContaining({
    method, body: JSON.stringify(body),
  }))
})
