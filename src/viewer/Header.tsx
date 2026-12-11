const THEMES = [
  ['light', '☀️ Light'],
  ['dark', '🌙 Dark'],
  ['sepia', '📜 Sepia'],
  ['ocean', '🌊 Ocean'],
  ['dracula', '🧛 Dracula'],
  ['forest', '🌲 Forest'],
  ['sunset', '🌅 Sunset'],
]

const ctrlCls =
  'cursor-pointer rounded-full border border-line bg-card px-3.5 py-1.5 text-[14px] text-fg transition hover:border-accent hover:shadow-[0_0_0_3px] hover:shadow-accent/18'

type Props = {
  title: string
  theme: string
  raw: boolean
  viewUrl?: string
  editUrl?: string
  onMenu: () => void
  onTheme: (theme: string) => void
  onToggleRaw: () => void
}

export default function Header({ title, theme, raw, viewUrl, editUrl, onMenu, onTheme, onToggleRaw }: Props) {
  return (
    <header className="fixed inset-x-0 top-0 z-2 flex h-14 items-center gap-3 border-b border-line bg-card/75 px-[18px] backdrop-blur-[14px] backdrop-saturate-[1.4] after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:bg-linear-to-r after:from-accent after:to-accent2 after:content-['']">
      <button className={ctrlCls} onClick={onMenu}>
        ☰
      </button>
      <span className="flex-1 truncate bg-linear-to-r from-accent to-accent2 bg-clip-text text-[17px] font-bold text-transparent">
        {title}
      </span>
      <select
        className={ctrlCls}
        title="Theme"
        value={theme}
        onChange={(e) => onTheme(e.target.value)}
      >
        {THEMES.map(([value, label]) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>
      {editUrl && (
        <a className={ctrlCls} href={editUrl} target="_blank">
          Edit in Docs
        </a>
      )}
      <button className={ctrlCls} onClick={onToggleRaw}>
        {raw ? 'Preview' : 'Markdown'}
      </button>
      {viewUrl && (
        <a className={ctrlCls} href={viewUrl} target="_blank" title="View in Google" aria-label="View in Google">
          <svg className="size-[18px]" viewBox="0 0 48 48" aria-hidden="true">
            <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z" />
            <path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.2 5.5-4.7 7.2l7.6 5.9c4.4-4.1 6.9-10.1 6.9-17.6z" />
            <path fill="#FBBC05" d="M10.5 28.7c-.5-1.4-.8-3-.8-4.7s.3-3.2.8-4.7l-7.9-6.1C.9 16.4 0 20.100 0 24s.9 7.600 2.600 10.800l7.900-6.100z" />
            <path fill="#34A853" d="M24 48c6.500 0 11.900-2.100 15.900-5.800l-7.600-5.900c-2.100 1.400-4.900 2.300-8.300 2.300-6.300 0-11.600-4.100-13.500-9.800l-7.900 6.100C6.500 42.600 14.600 48 24 48z" />
          </svg>
        </a>
      )}
    </header>
  )
}
