/* Affichage du résultat, partagé par la page et l'extension. Tout passe par textContent. */
(function (root) {
  const el = (tag, cls, ...kids) => { const e = document.createElement(tag); if (cls) e.className = cls; e.append(...kids.filter(k => k != null && k !== '')); return e; };
  const sec = (title, ...kids) => el('section', '', el('h3', '', title), ...kids);
  const item = (x, cls) => el('div', 'item ' + (cls || ''), el('b', '', x.label), el('p', '', x.advice), x.quote ? el('q', '', x.quote) : null);

  function render(box, r) {
    box.replaceChildren();
    box.append(el('div', 'verdict ' + r.level, el('div', 'wrap', el('h2', '', r.title), el('p', '', r.advice))));
    if (!r.text.trim()) return;
    const left = el('div'), right = el('div');
    if (r.flags.length) left.append(sec("Signes d'alerte", ...r.flags.map(f => item(f, f.level))));
    left.append(sec("L'essentiel", ...r.facts.map(f => el('div', 'fact', el('span', '', f.label), f.value ? el('b', '', f.value, f.note ? el('small', '', f.note) : null) : el('span', '', f.note)))));
    if (r.traps.length) left.append(sec("Pièges d'éligibilité", ...r.traps.map(t => item(t))));
    const src = el('div', 'src'); src.tabIndex = 0;
    for (const m of r.marks) { const s = r.text.slice(m.a, m.b); src.append(m.t ? el('mark', m.t, s) : s); }
    right.append(sec("Le texte vérifié", el('div', 'key', el('mark', 'flag', 'Alerte'), el('mark', 'trap', 'Condition'), el('mark', 'fact', 'Information')), src));

    const ta = el('textarea'); ta.id = 'partage'; ta.rows = 11; ta.value = r.share; ta.setAttribute('aria-label', 'Message à partager');
    const btn = el('button', 'main', 'Copier le message'); btn.type = 'button';
    btn.onclick = async () => {
      let ok = true;
      try { await navigator.clipboard.writeText(ta.value); } catch (e) { ta.select(); try { ok = document.execCommand('copy'); } catch (e2) { ok = false; } }
      btn.textContent = ok ? 'Copié' : 'Texte sélectionné, copiez-le'; setTimeout(() => btn.textContent = 'Copier le message', 2200);
    };
    right.append(sec(r.level === 'stop' ? 'Prévenir les autres' : 'Message à partager', ta, btn));
    if (r.level === 'short') right.lastChild.remove();
    box.append(el('div', 'wrap cols', left, right));
  }
  root.UI = { render };
})(self);
