export type OpenMessage = {
  id: string
  type: 'drive' | 'doc'
  name?: string
  replace?: boolean
}
