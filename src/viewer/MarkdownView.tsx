import { useMemo, type Ref } from 'react'
import { marked } from 'marked'
import DOMPurify from 'dompurify'
import hljs from 'highlight.js/lib/common'

marked.use({
  gfm: true,
  breaks: false,
  renderer: {
    code({ text, lang }) {
      const l = hljs.getLanguage(lang || '') ? lang : null
      const h = l
        ? hljs.highlight(text, { language: l }).value
        : text.replace(
            /[&<>]/g,
            (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c as '&' | '<' | '>'],
          )
      return `<pre><code class="hljs">${h}</code></pre>`
    },
  },
})

function render(md: string) {
  const t = document.createElement('template')
  t.innerHTML = DOMPurify.sanitize(marked.parse(md, { async: false }))
  t.content
    .querySelectorAll('li > input[type=checkbox]')
    .forEach((c) => c.parentElement!.classList.add('task'))
  t.content.querySelectorAll('table').forEach((tb) => {
    const w = document.createElement('div')
    w.className = 'table-wrap'
    tb.replaceWith(w)
    w.append(tb)
  })
  t.content
    .querySelectorAll<HTMLAnchorElement>('a[href^=http]')
    .forEach((a) => (a.target = '_blank'))
  t.content.querySelectorAll('h1,h2,h3,h4,h5,h6').forEach((h, i) => (h.id = h.id || 'h' + i))
  return t.innerHTML
}

type Props = {
  md: string | null
  error: string | null
  hidden: boolean
  className: string
  ref: Ref<HTMLElement>
}

export default function MarkdownView({ md, error, hidden, className, ref }: Props) {
  const html = useMemo(() => (md === null ? '' : render(md)), [md])
  return (
    <article
      ref={ref}
      className={`md ${className} ${hidden ? 'hidden' : ''}`}
      dangerouslySetInnerHTML={error ? undefined : { __html: html }}
    >
      {error}
    </article>
  )
}
