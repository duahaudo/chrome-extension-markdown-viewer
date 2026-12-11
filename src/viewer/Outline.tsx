import { useEffect, useState, type RefObject } from 'react'

type Heading = { id: string; text: string; level: number }

type Props = {
  open: boolean
  md: string | null
  contentRef: RefObject<HTMLElement | null>
}

export default function Outline({ open, md, contentRef }: Props) {
  const [headings, setHeadings] = useState<Heading[]>([])
  const [active, setActive] = useState<string>()

  useEffect(() => {
    const hs = [...contentRef.current!.querySelectorAll('h1,h2,h3,h4,h5,h6')]
    setHeadings(hs.map((h) => ({ id: h.id, text: h.textContent!, level: +h.tagName[1] })))
    const spy = () => {
      let cur = hs[0]
      for (const h of hs) if (h.getBoundingClientRect().top < 80) cur = h
      setActive(cur?.id)
    }
    addEventListener('scroll', spy)
    spy()
    return () => removeEventListener('scroll', spy)
  }, [md, contentRef])

  return (
    <nav
      className={`fixed top-14 bottom-0 left-0 w-[270px] overflow-auto px-3.5 py-5 text-sm max-[800px]:hidden ${open ? '' : 'hidden'}`}
    >
      <h4 className="m-0 mb-2.5 ml-2 text-xs tracking-[.12em] text-mute uppercase">Outline</h4>
      <ul className="m-0 list-none p-0">
        {headings.map((h) => (
          <li key={h.id}>
            <a
              href={'#' + h.id}
              style={{ paddingLeft: 8 + (h.level - 1) * 12 }}
              className={`my-px block truncate rounded-lg py-[5px] pr-2.5 no-underline transition ${
                h.id === active
                  ? 'bg-linear-to-r from-accent to-accent2 font-semibold text-white shadow-[0_4px_14px] shadow-accent/35'
                  : 'text-mute hover:bg-accent/10 hover:text-fg'
              }`}
              onClick={(e) => {
                e.preventDefault()
                document.getElementById(h.id)!.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              {h.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
