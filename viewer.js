const $ = id => document.getElementById(id);
const p = new URLSearchParams(location.search);
const id = p.get("id"), type = p.get("type"), name = p.get("name");
$("title").textContent = document.title = name || "Markdown";

async function load() {
  const urls = [`https://drive.google.com/uc?export=download&id=${id}`,
                `https://docs.google.com/document/d/${id}/export?format=md`];
  if (type === "doc") urls.reverse();
  for (const u of urls) {
    try {
      const r = await fetch(u, { credentials: "include" });
      const t = await r.text();
      if (r.ok && !/^\s*<(!doctype|html)/i.test(t)) return t;
    } catch (e) {}
  }
  throw new Error("Could not fetch file. Sign in to Google in this browser and check access.");
}

marked.use({ gfm: true, breaks: false, renderer: {
  code({ text, lang }) {
    const l = hljs.getLanguage(lang || "") ? lang : null;
    const h = l ? hljs.highlight(text, { language: l }).value : text.replace(/[&<>]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]));
    return `<pre><code class="hljs">${h}</code></pre>`;
  }
}});

function outline() {
  const list = $("list"); list.innerHTML = "";
  const hs = [...$("content").querySelectorAll("h1,h2,h3,h4,h5,h6")];
  hs.forEach((h, i) => {
    h.id = h.id || "h" + i;
    const a = document.createElement("a");
    a.href = "#" + h.id; a.textContent = h.textContent;
    a.style.paddingLeft = 8 + (+h.tagName[1] - 1) * 12 + "px";
    a.onclick = e => { e.preventDefault(); h.scrollIntoView({ behavior: "smooth" }); };
    const li = document.createElement("li"); li.appendChild(a); list.appendChild(li);
    h._a = a;
  });
  const spy = () => {
    let cur = hs[0];
    for (const h of hs) if (h.getBoundingClientRect().top < 80) cur = h;
    hs.forEach(h => h._a.classList.toggle("on", h === cur));
  };
  addEventListener("scroll", spy); spy();
}

(async () => {
  try {
    const md = await load();
    $("raw").textContent = md;
    $("content").innerHTML = DOMPurify.sanitize(marked.parse(md));
    $("content").querySelectorAll("li > input[type=checkbox]").forEach(c => c.parentElement.classList.add("task"));
    $("content").querySelectorAll("a[href^=http]").forEach(a => a.target = "_blank");
    outline();
  } catch (e) { $("content").textContent = e.message; }
})();

$("toggle").onclick = () => {
  const raw = $("raw").hidden;
  $("raw").hidden = !raw; $("content").hidden = raw;
  $("toggle").textContent = raw ? "View rendered" : "View raw";
};
$("menu").onclick = () => $("outline").classList.toggle("hide");
const setTheme = t => { document.documentElement.dataset.theme = $("theme").value = t; localStorage.theme = t; };
setTheme(localStorage.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
$("theme").onchange = e => setTheme(e.target.value);
