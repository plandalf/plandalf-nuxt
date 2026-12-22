export type Mode = 'live' | 'test'
export interface Settings {
  host: string
  mode: Mode
  loadOnEveryPage: boolean
}

export function settings(input: Partial<Settings>): Settings {
  const { host = 'admin.plandalf.dev', mode = 'live', loadOnEveryPage = false } = input
  if (typeof host !== 'string' || host.length > 253 || !/^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+plandalf\.dev$/i.test(host))
    throw new Error('Use a Plandalf hostname such as shop.plandalf.dev')
  if (mode !== 'live' && mode !== 'test')
    throw new Error('Plandalf mode must be live or test')
  if (typeof loadOnEveryPage !== 'boolean')
    throw new TypeError('Plandalf loadOnEveryPage must be a boolean')
  return { host: host.toLowerCase(), mode, loadOnEveryPage }
}

export function priceKeys(price?: string | string[]) {
  return (Array.isArray(price) ? price.join(',') : price) || undefined
}
