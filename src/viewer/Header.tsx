import { useState } from 'react'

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

export default function Header({
  title,
  theme,
  raw,
  viewUrl,
  editUrl,
  onMenu,
  onTheme,
  onToggleRaw,
}: Props) {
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
      {viewUrl && <LinkMenu viewUrl={viewUrl} />}
    </header>
  )
}

const itemCls =
  'flex w-full cursor-pointer items-center gap-2.5 rounded-full border-0 bg-transparent px-3.5 py-1.5 text-left text-[14px] text-fg no-underline transition hover:bg-accent/15'

function LinkMenu({ viewUrl }: { viewUrl: string }) {
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    await navigator.clipboard.writeText(viewUrl.replace(/#mdv$/, ''))
    setCopied(true)
    setTimeout(() => {
      setCopied(false)
      setOpen(false)
    }, 900)
  }

  return (
    <div className="relative">
      <button
        className="flex cursor-pointer items-center justify-center rounded-full border-0 bg-transparent p-1.5 text-fg transition hover:bg-accent/15"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="menu"
        aria-expanded={open}
        title="More"
        aria-label="More"
      >
        <svg
          className="block size-[18px]"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <circle cx="12" cy="5" r="2" />
          <circle cx="12" cy="12" r="2" />
          <circle cx="12" cy="19" r="2" />
        </svg>
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div
            role="menu"
            className="absolute right-0 top-full z-20 mt-2 w-52 rounded-2xl border border-line bg-card p-1.5 shadow-lg"
          >
            <a
              role="menuitem"
              className={itemCls}
              href={viewUrl}
              target="_blank"
              onClick={() => setOpen(false)}
            >
              <GoogleIcon />
              View in Google
            </a>
            <button role="menuitem" className={itemCls} onClick={copy}>
              <svg
                className="block size-[18px]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                {copied ? (
                  <path d="M20 6 9 17l-5-5" />
                ) : (
                  <>
                    <rect x="9" y="9" width="13" height="13" rx="2" />
                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                  </>
                )}
              </svg>
              {copied ? 'Copied' : 'Copy link'}
            </button>
          </div>
        </>
      )}
    </div>
  )
}

function GoogleIcon() {
  return (
    <svg className="block size-[18px]" viewBox="0 0 48 48" aria-hidden="true">
      <path
        fill="#EA4335"
        d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z"
      />
      <path
        fill="#4285F4"
        d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.2 5.5-4.7 7.2l7.6 5.9c4.4-4.1 6.9-10.1 6.9-17.6z"
      />
      <path
        fill="#FBBC05"
        d="M10.5 28.7c-.5-1.4-.8-3-.8-4.7s.3-3.2.8-4.7l-7.9-6.1C.9 16.4 0 20.100 0 24s.9 7.600 2.600 10.800l7.900-6.100z"
      />
      <path
        fill="#34A853"
        d="M24 48c6.500 0 11.900-2.100 15.900-5.800l-7.600-5.900c-2.100 1.400-4.900 2.300-8.300 2.300-6.300 0-11.600-4.100-13.500-9.800l-7.900 6.100C6.500 42.600 14.600 48 24 48z"
      />
    </svg>
  )
}
