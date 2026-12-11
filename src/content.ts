import type { OpenMessage } from './shared'

const MD = /\.(md|markdown)$/i
const open = (
  id: string,
  name: string,
  type: OpenMessage['type'],
  replace?: boolean,
  text?: string,
) => {
  try {
    const msg: OpenMessage = {
      id,
      name,
      type,
      replace,
      text,
    }
    chrome.runtime.sendMessage(msg).catch(() => {})
  } catch (e) {
    // extension reloaded: this content script is orphaned
    if (confirm('Markdown Viewer was updated. Reload this page?')) location.reload()
  }
}

// --- Drive file list: dblclick + hover button ---
function rowInfo(el: EventTarget | null) {
  const row = el instanceof Element ? el.closest<HTMLElement>('[data-id]') : null
  if (!row) return null
  const lines = (row.innerText || '').split('\n').map((s) => s.trim())
  const name = lines.find((l) => MD.test(l))
  return name ? { id: row.dataset.id!, name, row } : null
}

if (location.hostname === 'drive.google.com') {
  document.addEventListener(
    'dblclick',
    (e) => {
      const r = rowInfo(e.target)
      if (!r) return
      e.stopImmediatePropagation()
      e.preventDefault()
      open(r.id, r.name, 'drive')
    },
    true,
  )

  const btn = document.createElement('button')
  btn.textContent = 'MD'
  btn.title = 'Open in Markdown Viewer'
  btn.style.cssText =
    'position:fixed;display:none;z-index:99999;padding:2px 8px;border:1px solid #1a73e8;border-radius:12px;background:#fff;color:#1a73e8;font:600 11px sans-serif;cursor:pointer'
  document.body.appendChild(btn)
  let cur: ReturnType<typeof rowInfo> = null
  // window capture runs before Drive's own handlers can swallow the event
  const eat = (e: Event) => {
    if (e.target === btn) {
      e.stopImmediatePropagation()
      e.preventDefault()
    }
  }
  ;['pointerdown', 'mousedown', 'mouseup'].forEach((t) => addEventListener(t, eat, true))
  addEventListener(
    'click',
    (e) => {
      if (e.target !== btn) return
      eat(e)
      cur && open(cur.id, cur.name, 'drive')
    },
    true,
  )
  document.addEventListener('mouseover', (e) => {
    if (e.target === btn) return
    const r = rowInfo(e.target)
    cur = r
    if (!r) {
      btn.style.display = 'none'
      return
    }
    const b = r.row.getBoundingClientRect()
    btn.style.left = Math.max(b.left + b.width * 0.45, 0) + 'px'
    btn.style.top = b.top + b.height / 2 - 11 + 'px'
    btn.style.display = 'block'
  })
}

// --- Native viewer / Docs editor opened on an .md file: redirect ---
const isGoogle = /^(drive|docs)\.google\.com$/.test(location.hostname)
// #mdv = opened from the viewer's Docs buttons: don't bounce back
const m = isGoogle && location.hash !== '#mdv' && location.pathname.match(/^\/(file|document)\/d\/([^/]+)/)
if (m) {
  let tries = 0
  const t = setInterval(() => {
    const name = document.title.replace(/ - Google (Drive|Docs)$/, '').trim()
    if (MD.test(name)) {
      clearInterval(t)
      open(m[2], name, m[1] === 'file' ? 'drive' : 'doc', true)
    } else if (++tries > 10) clearInterval(t)
  }, 400)
}

// --- Any other .md URL (http/https/file) served as plain text: hand the text to the viewer ---
// HTML pages (e.g. GitHub blob view) are left alone
if (
  !isGoogle &&
  MD.test(location.pathname) &&
  document.contentType.startsWith('text/') &&
  document.contentType !== 'text/html'
) {
  const name = decodeURIComponent(location.pathname.split('/').pop()!)
  open(location.href, name, 'url', true, document.body.textContent ?? '')
}
