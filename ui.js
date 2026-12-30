/* Affichage du résultat, partagé par la page et l'extension. Tout passe par textContent. */
(function (root) {
  const el = (tag, cls, ...kids) => { const e = document.createElement(tag); if (cls) e.className = cls; e.append(...kids.filter(k => k != null && k !== '')); return e; };
  const sec = (title, ...kids) => el('section', '', el('h3', '', title), ...kids);
  const item = (x, cls) => el('div', 'item ' + (cls || ''), el('b', '', x.label), el('p', '', x.advice), x.quote ? el('q', '', x.quote) : null);

  function aiBox(box, r) {
    const url = (root.CONFIG || {}).AI_URL; if (!url || !root.AI || r.level === 'short' && r.text.trim().length < 60) return null;
    const s = el('section', 'ia', el('h3', '', "Deuxième lecture par l'IA"));
    if (r.ai) {
      const a = r.ai;
      if (a.resume) s.append(el('p', '', a.resume));
      if (a.signs.length) s.append(el('h4', '', 'Autres points à vérifier'), ...a.signs.map(x => item(x, x.high ? 'high' : '')));
      if (a.conds.length) s.append(el('h4', '', 'Autres conditions'), ...a.conds.map(x => item(x)));
      if (!a.signs.length && !a.conds.length) s.append(el('p', a.doubt ? '' : 'soft', a.doubt ? "L'IA trouve cette offre suspecte, sans pouvoir citer une phrase précise. Vérifiez avant de répondre." : a.agrees ? "L'IA confirme les signes déjà trouvés et n'en ajoute pas." : "L'IA n'ajoute aucun signe. Cela ne prouve pas que l'offre est vraie."));
      if (a.todo.length) s.append(el('h4', '', 'Avant de postuler'), el('ul', '', ...a.todo.map(t => el('li', '', t))));
      s.append(el('p', 'soft', "L'IA peut se tromper. Chaque point ajouté cite un passage retrouvé dans le texte."));
      return s;
    }
    const b = el('button', 'main', "Analyser avec l'IA"), msg = el('p', 'soft', "Pour les cas que les règles ne connaissent pas. Le texte part vers un service d'IA hébergé par Cloudflare. Les numéros de téléphone et les noms d'adresses e-mail sont masqués avant l'envoi. N'y laissez pas d'autres données personnelles.");
    b.type = 'button'; msg.setAttribute('role', 'status');
    b.onclick = async () => {
      b.disabled = true; b.textContent = 'Lecture en cours…';
      try { const next = await root.AI.ask(r, url); if (s.isConnected) { render(box, next); box.querySelector('.ia')?.scrollIntoView({ block: 'nearest' }); } }
      catch (e) { msg.textContent = e.message; b.disabled = false; b.textContent = 'Réessayer'; }
    };
    s.append(el('p', '', "L'IA relit l'offre et cherche d'autres incohérences. Elle peut ajouter une alerte, jamais en retirer une."), b, msg);
    return s;
  }

  function render(box, r) {
    box.replaceChildren();
    box.append(el('div', 'verdict ' + r.level, el('div', 'wrap', el('h2', '', r.title), el('p', '', r.advice))));
    if (!r.text.trim()) return;
    const left = el('div'), right = el('div');
    if (r.flags.length) left.append(sec("Signes d'alerte", ...r.flags.map(f => item(f, f.level))));
    const ia = aiBox(box, r); if (ia) left.append(ia);
    left.append(sec("L'essentiel", ...r.facts.map(f => el('div', 'fact', el('span', '', f.label), f.value ? el('b', '', f.value, f.note ? el('small', '', f.note) : null) : el('span', '', f.note)))));
    if (r.links.length) left.append(sec('À ouvrir aussi', ...r.links.map(l => { const a = el('a', '', l.text); a.href = l.url; a.target = '_blank'; a.rel = 'noopener'; return el('div', 'fact', el('span', '', l.label), a); })));
    if (r.traps.length) left.append(sec("Pièges d'éligibilité", ...r.traps.map(t => item(t))));
    const src = el('div', 'src'); src.tabIndex = 0;
    for (const m of r.marks) { const s = r.text.slice(m.a, m.b); src.append(m.t ? el('mark', m.t, s) : s); }
    right.append(sec('Le texte vérifié', el('div', 'key', el('mark', 'flag', 'Alerte'), el('mark', 'trap', 'Condition'), el('mark', 'fact', 'Information')), src));
    if (r.level !== 'short') {
      const ta = el('textarea'); ta.id = 'partage'; ta.rows = 11; ta.value = r.share; ta.setAttribute('aria-label', 'Message à partager');
      const btn = el('button', 'main', 'Copier le message'); btn.type = 'button';
      btn.onclick = async () => {
        let ok = true;
        try { await navigator.clipboard.writeText(ta.value); } catch (e) { ta.select(); try { ok = document.execCommand('copy'); } catch (e2) { ok = false; } }
        btn.textContent = ok ? 'Copié' : 'Texte sélectionné, copiez-le'; setTimeout(() => btn.textContent = 'Copier le message', 2200);
      };
      right.append(sec(r.level === 'stop' ? 'Prévenir les autres' : 'Message à partager', ta, btn));
    }
    for (const q of ['.item', 'div.fact']) left.querySelectorAll(q).forEach((e, i) => e.style.setProperty('--i', Math.min(i, 8)));
    src.querySelectorAll('mark').forEach((e, i) => e.style.setProperty('--i', Math.min(i, 8)));
    box.append(el('div', 'wrap cols', left, right));
  }
  root.UI = { render };
})(self);
