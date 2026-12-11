import { useEffect, useRef, useState } from 'react'
import Header from './Header'
import MarkdownView from './MarkdownView'
import Outline from './Outline'

const params = new URLSearchParams(location.search)
const id = params.get('id')
const type = params.get('type')
const name = params.get('name')
const title = name || 'Markdown'
const viewUrl =
  type === 'doc'
    ? `https://docs.google.com/document/d/${id}/view#mdv`
    : type === 'drive'
      ? `https://drive.google.com/file/d/${id}/view#mdv`
      : undefined
const editUrl = type === 'doc' ? `https://docs.google.com/document/d/${id}/edit#mdv` : undefined

async function load() {
  if (type === 'url') {
    const t = (await chrome.storage.session.get(id!))[id!]
    if (typeof t === 'string') return t
    throw new Error('File content expired. Reopen the original .md URL.')
  }
  const urls = [
    `https://drive.google.com/uc?export=download&id=${id}`,
    `https://docs.google.com/document/d/${id}/export?format=md`,
  ]
  if (type === 'doc') urls.reverse()
  for (const u of urls) {
    try {
      const r = await fetch(u, { credentials: 'include' })
      const t = await r.text()
      if (r.ok && !/^\s*<(!doctype|html)/i.test(t)) return t
    } catch (e) {}
  }
  throw new Error('Could not fetch file. Sign in to Google in this browser and check access.')
}

const pageCls =
  'mx-auto my-0 min-h-[80vh] max-w-[880px] rounded-[18px] border border-line bg-card px-[68px] py-14 shadow-[0_10px_40px_-12px] shadow-accent/25 max-[800px]:px-5 max-[800px]:py-6'

export default function App() {
  const [md, setMd] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [raw, setRaw] = useState(false)
  const [outlineOpen, setOutlineOpen] = useState(true)
  const [theme, setTheme] = useState(
    () =>
      localStorage.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'),
  )
  const contentRef = useRef<HTMLElement>(null)

  useEffect(() => {
    document.title = title
    load().then(setMd, (e: Error) => setError(e.message))
  }, [])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.theme = theme
  }, [theme])

  return (
    <>
      <Header
        title={title}
        theme={theme}
        raw={raw}
        viewUrl={viewUrl}
        editUrl={editUrl}
        onMenu={() => setOutlineOpen((o) => !o)}
        onTheme={setTheme}
        onToggleRaw={() => setRaw((r) => !r)}
      />
      <div className="flex pt-14">
        <Outline open={outlineOpen} md={md} contentRef={contentRef} />
        <main
          className={`flex-1 px-6 py-8 max-[800px]:ml-0 max-[800px]:px-2.5 max-[800px]:py-4 ${outlineOpen ? 'ml-[270px]' : 'ml-0'}`}
        >
          <MarkdownView ref={contentRef} md={md} error={error} hidden={raw} className={pageCls} />
          <pre
            className={`${pageCls} font-[ui-monospace,Menlo,monospace] text-[13px] leading-[1.6] wrap-anywhere whitespace-pre-wrap ${raw ? '' : 'hidden'}`}
          >
            {md}
          </pre>
        </main>
      </div>
    </>
  )
}
