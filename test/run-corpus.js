const { analyze } = require(process.argv[2] || (require('fs').existsSync(__dirname + '/../engine.js') ? '../engine.js' : '../web/engine.js')), { good, fake } = require('./corpus.js');
const today = '2026-12-30T08:00:00'; let bad = 0;
const rank = { none: 0, short: 0, care: 1, stop: 2 };
for (const [n, d, t] of good) { const r = analyze(t, { today }), v = r.facts.find(f => f.key === 'deadline').value; if (r.flags.length || v !== d) { bad++; console.log('VRAIE', n, '| date:', v, '(attendu ' + d + ')', '| alertes:', r.flags.map(f => f.label).join(', ')); } }
for (const [n, l, t] of fake) { const r = analyze(t, { today }); if (rank[r.level] < rank[l]) { bad++; console.log('ARNAQUE', n, '|', r.level, '(attendu ' + l + ')'); } }
console.log(`${good.length} vraies offres, ${fake.length} arnaques : ${bad} erreur(s)`); if (bad) process.exitCode = 1;
