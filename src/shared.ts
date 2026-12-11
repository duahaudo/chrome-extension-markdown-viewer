export type OpenMessage = {
  id: string
  type: 'drive' | 'doc' | 'url'
  name?: string
  replace?: boolean
  text?: string
}
