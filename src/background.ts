import type { OpenMessage } from './shared'

chrome.runtime.onMessage.addListener(async (m: OpenMessage, sender) => {
  if (m.text != null) await chrome.storage.session.set({ [m.id]: m.text })
  const q = new URLSearchParams({ id: m.id, type: m.type, name: m.name || '' })
  const url = chrome.runtime.getURL('viewer.html?' + q)
  if (m.replace && sender.tab) chrome.tabs.update(sender.tab.id!, { url })
  else chrome.tabs.create({ url, index: sender.tab ? sender.tab.index + 1 : undefined })
})
