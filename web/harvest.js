(() => {
  const out = new Set(), add = (u) => { if (typeof u !== "string" || out.size > 6000) return; u = u.trim(); if (u.startsWith("//")) u = "https:" + u; if (!/^https?:\/\//i.test(u) || u.length > 2000) return; out.add(u);
    try { const q = new URL(u).searchParams; for (const [, v] of q) { if (/^https?:\/\//i.test(v)) add(v); else if (/^https?%3A/i.test(v)) { try { add(decodeURIComponent(v)); } catch (e) {} } } } catch (e) {} };
  try {
    for (const a of document.querySelectorAll("a[href]")) add(a.href);
    for (const i of document.querySelectorAll("img,source,video")) { add(i.currentSrc); add(i.src); add(i.getAttribute("data-src") || ""); const ss = i.getAttribute("srcset"); if (ss) for (const p of ss.split(",")) add(new URL(p.trim().split(/\s+/)[0], location.href).href); }
    for (const e of document.querySelectorAll("*")) for (const at of e.attributes) if (at.name.startsWith("data-") && at.value.includes("http") && at.value.length < 20000) { const m = at.value.replace(/&amp;/g, "&").replace(/\\\//g, "/").replace(/\\u002[fF]/g, "/").replace(/\\u0026/g, "&").match(/https?:\/\/[^\s"'<>\\)]+/g); if (m) m.forEach(add); }
    const html = document.documentElement.outerHTML.slice(0, 6e6).replace(/&quot;|&#34;|&#x22;/g, '"').replace(/&amp;/g, "&").replace(/\\\//g, "/").replace(/\\u002[fF]/g, "/").replace(/\\u003[dD]/g, "=").replace(/\\u0026/g, "&");
    const m = html.match(/https?:\/\/[^\s"'<>\\)]+/g); if (m) m.forEach(add);
  } catch (e) {}
  const txt = (document.body ? document.body.innerText : "").slice(0, 3000);
  return { href: location.href, title: document.title, urls: [...out], text: txt, height: document.documentElement.scrollHeight };
})()