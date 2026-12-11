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
  onMenu: () => void
  onTheme: (theme: string) => void
  onToggleRaw: () => void
}

export default function Header({ title, theme, raw, onMenu, onTheme, onToggleRaw }: Props) {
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
      <button className={ctrlCls} onClick={onToggleRaw}>
        {raw ? 'View rendered' : 'View raw'}
      </button>
    </header>
  )
}
