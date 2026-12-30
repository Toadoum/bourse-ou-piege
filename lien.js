/* Lecture d'un lien : le service ouvre la page, le navigateur en extrait le texte.
   La page reçue est un document inerte : ses scripts et ses images ne se chargent pas. */
(function (root) {
  const LOGIN = /(^|\.)(facebook\.com|fb\.com|fb\.watch|m\.me|messenger\.com|instagram\.com|wa\.me|whatsapp\.com|t\.me|telegram\.(me|org)|tiktok\.com|linkedin\.com|lnkd\.in|x\.com|twitter\.com)$/i;
  // Premier lien du texte. Une adresse e-mail n'est pas un lien.
  function find(t) {
    const out = [];
    for (const m of String(t).matchAll(/https?:\/\/[^\s<>"«»]+|(?<![@\w.-])(?:[a-z0-9-]+\.)+(?:com|org|net|fr|ca|info|xyz|top|site|online|tk|ml|ga|cf|gq|shop|club|eu|edu|gov|td|cm|sn|ci|ly|me|co|io|ai|int|be|ch|de|uk|ma|bj|bf|ne|tg|ga|cg|cd|ng|gh|rw|ke|za)(?![\w@-]|\.[a-z0-9])(?:\/[^\s<>"«»]*)?/gi)) {
      const raw = m[0].replace(/[.,;:!?'’*_]+$/, '').replace(/\)+$/, s => m[0].includes('(') ? s : '');
      try { const u = new URL(/^https?:/i.test(raw) ? raw : 'https://' + raw); if (u.hostname.includes('.')) out.push({ raw, url: u.href, host: u.hostname, login: LOGIN.test(u.hostname) }); } catch (e) { }
    }
    return out.find(x => !x.login) || out[0] || null;
  }
  // Vrai si le texte ne contient presque que le lien
  const only = (t, l) => !!l && String(t).replace(/https?:\/\/\S+/g, ' ').replace(l.raw, ' ').replace(/[\s\p{P}\p{S}]+/gu, '').length < 12;

  const SKIP = 'script,style,noscript,template,svg,canvas,iframe,object,nav,footer,select,button,[hidden],[aria-hidden=true],[role=navigation],[role=contentinfo],[role=dialog]';
  const BLOCK = /^(ADDRESS|ARTICLE|ASIDE|BLOCKQUOTE|DD|DIV|DL|DT|FIGCAPTION|FIGURE|FORM|H[1-6]|HEADER|HR|LI|MAIN|OL|P|PRE|SECTION|TABLE|TR|UL|LABEL|LEGEND)$/;
  function text(el) {
    let o = '';
    const walk = n => {
      if (n.nodeType === 3) { o += n.data.replace(/\s+/g, ' '); return; }
      if (n.nodeType !== 1 || n.matches(SKIP) || /display:\s*none|visibility:\s*hidden/i.test(n.getAttribute('style') || '')) return;
      if (n.tagName === 'BR') { o += '\n'; return; }
      const b = BLOCK.test(n.tagName); if (b) o += '\n'; else if (/^T[DH]$/.test(n.tagName)) o += ' ';
      n.childNodes.forEach(walk); if (b) o += '\n';
    };
    walk(el); return o.replace(/[ \t\u00a0]+/g, ' ').replace(/ ?\n ?/g, '\n').replace(/\n{2,}/g, '\n').trim();
  }
  function extract(html, url) {
    const d = new DOMParser().parseFromString(html, 'text/html'), body = d.body ? text(d.body) : '';
    const zone = [...d.querySelectorAll('article,main,[role=main]')].map(text).sort((a, b) => b.length - a.length)[0] || '';
    const abs = h => { try { const u = new URL(h, url); return /^https?:$/.test(u.protocol) ? u.href : ''; } catch (e) { return ''; } };
    const links = [...d.querySelectorAll('a[href]')].map(a => ({ text: a.textContent.replace(/\s+/g, ' ').trim(), url: abs(a.getAttribute('href')) })).filter(l => l.url && l.text && l.text.length < 60).slice(0, 800);
    const h = d.querySelector('main h1,article h1,h1'), og = d.querySelector('meta[property="og:title"]');
    return { text: (zone.length > 200 ? zone : body).slice(0, 55000), title: ((h && h.textContent) || (og && og.content) || d.title || '').replace(/\s+/g, ' ').trim().slice(0, 160), links };
  }

  const HELP = ' Ouvrez la page, puis collez son texte ici ou lisez une capture.';
  const MSG = {
    connexion: "Cette page demande un compte, l'outil ne peut pas l'ouvrir." + HELP,
    adresse: "Cette adresse ne peut pas être ouverte. Vérifiez qu'elle est complète.",
    bloque: "Ce site refuse d'être lu par un outil. Ce n'est pas un signe d'arnaque." + HELP,
    absente: "Cette page n'existe pas ou n'existe plus. Demandez le lien officiel à la personne qui vous l'a envoyé.",
    injoignable: "Ce site ne répond pas. Vérifiez l'adresse, et cherchez l'organisme vous-même.",
    pdf: "Ce lien ouvre un PDF, que l'outil ne lit pas encore. Ouvrez-le, puis copiez le texte ici.",
    format: "Ce lien n'ouvre pas une page de texte." + HELP,
    vide: "La page s'est ouverte, mais son texte n'est pas lisible par l'outil." + HELP,
    limite: 'Trop de demandes en ce moment. Réessayez dans une minute.',
    reseau: 'Le lien n\'a pas pu être ouvert. Vérifiez votre connexion, puis réessayez.'
  };
  const fail = k => Object.assign(new Error(MSG[k] || MSG.reseau), { code: k });
  async function read(url, service) {
    if (LOGIN.test(new URL(url).hostname)) throw fail('connexion');
    const c = new AbortController(), t = setTimeout(() => c.abort(), 25000);
    try {
      let res; try { res = await fetch(new URL('lien', service), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ url }), signal: c.signal, credentials: 'omit', referrerPolicy: 'no-referrer' }); } catch (e) { throw fail('reseau'); }
      if (!res.ok) throw fail((await res.json().catch(() => ({}))).erreur);
      const buf = await res.arrayBuffer(), final = res.headers.get('X-Page-Url') || url;
      if (LOGIN.test(new URL(final).hostname)) throw fail('connexion');
      let cs = res.headers.get('X-Page-Charset') || (/<meta[^>]+charset=["']?([\w-]+)/i.exec(new TextDecoder('latin1').decode(buf.slice(0, 2048))) || [])[1] || 'utf-8', dec;
      try { dec = new TextDecoder(cs); } catch (e) { dec = new TextDecoder(); }
      const p = extract(dec.decode(buf), final); if (p.text.length < 120) throw fail('vide');
      return { ...p, url: final, host: new URL(final).hostname };
    } finally { clearTimeout(t); }
  }
  root.Lien = { find, only, extract, read };
})(typeof self !== 'undefined' ? self : globalThis);
if (typeof module !== 'undefined' && module.exports) module.exports = globalThis.Lien;
