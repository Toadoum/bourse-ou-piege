const { analyze } = require('../engine.js'), assert = require('assert');
const today = '2026-12-30T08:00:00';
const run = (t, o) => analyze(t, { today, ...o });
const F = (r, k) => r.facts.find(f => f.key === k);
let n = 0; const T = (name, fn) => { try { fn(); n++; } catch (e) { console.log('ECHEC', name, '\n ', e.message); process.exitCode = 1; } };

T('arnaque classique', () => { const r = run("Félicitations ! Vous avez été sélectionné pour une bourse complète au Canada. Payez 150 € de frais de dossier par Western Union sous 48 heures. Contact : bourse.canada@gmail.com"); assert.equal(r.level, 'stop'); assert(r.flags.length >= 4); assert.equal(F(r, 'funding').value, 'Financement complet annoncé'); });
T('offre propre', () => { const r = run("Thèse en informatique à Lens, France. Salaire : 2 300 € brut par mois. Date limite : 15 mars 2027. Envoyer un CV, une lettre de motivation et les relevés de notes via https://www.univ-artois.fr/theses."); assert.equal(r.level, 'none', JSON.stringify(r.flags)); assert.equal(F(r, 'deadline').value, '15 mars 2027'); assert(/dans 75 jours/.test(F(r, 'deadline').note), F(r,'deadline').note); assert(/2 300 € par mois|2 300 €.*mois/.test(F(r, 'funding').value), F(r, 'funding').value); assert(/Doctorat/.test(F(r, 'level').value)); assert.equal(F(r, 'docs').value, 'CV, Lettre de motivation, Relevés de notes'); });
T('négations', () => { for (const t of ["Aucun frais de dossier n'est demandé pour cette bourse de master en France.", "There is no application fee for this fully funded PhD in Germany.", "Les frais de visa sont pris en charge par la bourse de master en France.", "Ne payez jamais par Western Union pour une bourse de master en France."]) { const r = run(t); assert.equal(r.flags.length, 0, t + JSON.stringify(r.flags)); } });
T('frais université = prudence', () => { const r = run("Master in Data Science, Germany. A non-refundable application fee of 75 EUR must be paid on the university portal. Deadline: January 31, 2027"); assert.equal(r.level, 'care'); assert.equal(F(r, 'deadline').value, '31 janvier 2027'); });
T('conditionnel sélectionné', () => { const r = run("If you are selected, you will receive a grant of 1,200 EUR per month in Italy for your master. Apply by 1 February 2027."); assert.equal(r.flags.length, 0, JSON.stringify(r.flags)); assert.equal(F(r, 'deadline').value, '1er février 2027'); assert(/1,200 EUR par mois/.test(F(r, 'funding').value), F(r, 'funding').value); });
T('date passée', () => { const r = run("Bourse de master en Hongrie. Date limite : 10/11/2026"); assert.equal(F(r, 'deadline').value, '10 novembre 2026'); assert(/passée/.test(F(r, 'deadline').note)); assert(/inversés/.test(F(r, 'deadline').note)); assert(r.traps[0].label.includes('passée')); });
T('sans année', () => { const r = run("Candidatures ouvertes jusqu'au 20 janvier pour un stage au Maroc"); assert.equal(F(r, 'deadline').value, '20 janvier'); assert(/année/.test(F(r, 'deadline').note)); });
T('dates non limites', () => { const r = run("Le programme commence le 1er septembre 2027 en France. Master en IA."); assert.equal(F(r, 'deadline').value, ''); });
T('plusieurs dates', () => { const r = run("Deadline round 1: 10 December 2026. Deadline round 2: 10 February 2027. PhD in Sweden."); assert.equal(F(r, 'deadline').value, '10 février 2027'); });
T('faux domaine', () => { assert(run("Bourse de master en France, voir https://campusfrance.org.bourses-info.com/x").flags.length); assert(run("Bourse", { url: 'https://campusfrance-bourse.com/a' }).flags.length); for (const u of ['https://www.tchad.campusfrance.org/x', 'https://www.daad.de/en', 'https://erasmus-plus.ec.europa.eu/', 'https://www.chevening.org/']) assert.equal(run("Bourse de master en France", { url: u }).flags.length, 0, u); });
T('pièges', () => { const r = run("UKRI PhD studentship, United Kingdom. Funding covers Home fees only. Applicants must have an IELTS score of 6.5. Candidates must be under 35 years old. Researchers must not have resided in the host country for more than 12 months in the 36 months before."); const l = r.traps.map(t => t.label).join('|'); for (const x of ['Home fee', 'langue', 'âge', 'mobilité']) assert(l.includes(x), x + ' / ' + l); assert.equal(r.flags.length, 0); });
T('pyramide', () => assert.equal(run("Gagnez de l'argent : invitez 5 amis et recevez un bonus de parrainage en France.").level, 'stop'));
T('visa garanti', () => assert.equal(run("Travaillez au Canada, visa garanti, contactez-nous sur WhatsApp").level, 'stop'));
T('whatsapp après un e-mail', () => assert(run("Bourse de master en France. Contact : a.b@univ.fr ou sur WhatsApp.").flags.some(f => f.label.includes('WhatsApp'))));
T('visa garanti et logement gratuit', () => assert(run('Bourse au Canada. Visa garanti et logement gratuit.').flags.some(f => f.label === 'Un résultat est garanti')));
T('site de relais, sans alerte', () => { const r = run('Free AI Course in Dubai, with certificate. Register on www.fullyscholarships.com'); assert.equal(r.level, 'none'); assert.equal(F(r, 'country').value, 'Émirats arabes unis'); assert(/Gratuit/.test(F(r, 'funding').value)); assert(r.traps.some(x => /relaie/.test(x.label))); });
T('faux avocat, premier message sans argent', () => { const r = run("Bonjour, je suis avocat international, au barreau de Paris et dans mon pays. J'ai la double nationalité. Mon cabinet attribue la bourse française aux Africains. Vous trouverez la copie de tous mes documents d'identité. Je te confirme que tu es déjà retenu pour cette bourse. Ton logement est pris en charge par l'État."); assert.equal(r.level, 'stop'); for (const k of [/avocat/, /déjà choisi/, /pièce d'identité/]) assert(r.flags.some(f => k.test(f.label)), k); assert(!r.traps.some(x => /nationalité/.test(x.label))); });
T('« dès que » et avocat étudiant', () => { const r = run("Bourse de master en droit à Lyon pour futurs avocats. Une fois que vous êtes retenu, un dossier est demandé. Date limite : 3 mars 2027. Allocation de 900 euros par mois."); assert.equal(r.level, 'none'); });
T('phrases collées et mots entiers', () => { const r = run('Mon cabinet étudie les dossiers de la bourse au Bénin.Je te confirme que tu es déjà retenu.Merci. ' + 'Voici une longue phrase sans point '.repeat(9) + 'avec maitre.exemple@gmail.com ' + 'et encore des mots pour finir '.repeat(9)); assert.equal(r.flags.find(f => /déjà choisi/.test(f.label)).quote, 'Je te confirme que tu es déjà retenu.'); for (const m of r.marks) for (const k of [m.a, m.b]) assert(!/^[\p{L}\d]{2}$/u.test(r.text.slice(Math.max(0, k - 1), k + 1)), r.text.slice(k - 9, k + 9)); });
T('page ouverte : relais et accueil', () => { assert(!analyze('Payez 150 euros de frais de dossier par Western Union.', { url: 'https://bourses-monde.org/x' }).traps.some(t => /relaie/.test(t.label))); const x = 'Master scholarship in Turkey. Deadline: 24 January 2027. '.repeat(40); const o = analyze(x, { today: '2026-12-30T08:00:00', url: 'https://fullyscholarships.com/' }); assert(o.traps.some(t => /relaie/.test(t.label))); assert(o.traps.some(t => /accueil/.test(t.label))); const p = analyze(x, { today: '2026-12-30T08:00:00', url: 'https://www.uni.edu/offre/12' }); assert(!p.traps.some(t => /relaie|accueil/.test(t.label))); });
T('« du Canada »', () => { const l = run('https://bourse-canada-gratuite-2027.org/inscription').flags.map(f => f.label).join(); assert(/officiel du Canada/.test(l), l); });
T('trop court', () => assert.equal(run("bonjour").level, 'short'));
T('vide et grand texte', () => { run(''); const t = Date.now(); run('Bourse de master en France, 500 € par mois. Date limite 3 mars 2027.\n'.repeat(800)); assert(Date.now() - t < 1500, 'lent ' + (Date.now() - t)); });
T('texte reconstitué', () => { const r = run("İstanbul œuvre 𝒳 bourse master.\nDate limite : 3 mars 2027 en Turquie"); assert.equal(r.marks.map(m => r.text.slice(m.a, m.b)).join(''), r.text); assert.equal(F(r, 'deadline').value, '3 mars 2027'); });
T('page université, anglais', () => {
  const r = run(`Scholarship terms
For applicants who want an M.Sc. or Ph.D. for the Fall 2027 semester in Egypt.
African Countries (Except for Egypt)
You must have a current home address in an African country.
Endorsement by your institution is required, so that you return to home institutions later.
This fully funded scholarship covers:
Tuition fees
Accommodation
Monthly stipend
Medical care
Flight ticket
A progress report goes to the sponsor, with the student's transcript.
Students are not allowed to work elsewhere.`, { url: 'https://uni.edu.eg/scholarships?fbclid=abc', links: [{ text: 'Procedures and deadlines', url: 'https://uni.edu.eg/deadlines' }, { text: 'Required documents', url: 'https://uni.edu.eg/documents' }, { text: 'Deadlines', url: 'javascript:alert(1)' }] });
  assert.equal(r.level, 'none', JSON.stringify(r.flags));
  assert.equal(F(r, 'level').value, 'Master, Doctorat'); assert.equal(F(r, 'intake').value, 'automne 2027'); assert.equal(F(r, 'docs').value, '');
  assert(/logement.*voyage.*santé/.test(F(r, 'funding').value), F(r, 'funding').value);
  const l = r.traps.map(t => t.label).join('|'); for (const x of ['nationalité', 'résidence', 'Retour', 'Accord', 'Pas de travail']) assert(l.includes(x), x + ' / ' + l);
  assert.deepEqual(r.links.map(x => x.url), ['https://uni.edu.eg/deadlines', 'https://uni.edu.eg/documents']); assert(/bon signe/.test(r.advice)); assert(!/fbclid/.test(r.share) && r.share.includes('uni.edu.eg/scholarships\n'), r.share);
});
T('faux edu', () => assert(!/bon signe/.test(run('Bourse de master en France', { url: 'https://uni.edu.com-bourse.xyz/' }).advice)));
const TABLE = sep => ['Dates and deadlines', '1', 'Application Submission', 'November 8, 2026 - January 10, 2027', '2', 'Primary Screening', 'February 15, 2027', '4', 'Result announcement', 'March 31, 2027', '5', 'Deadline to receive the original certificates', 'April 29, 2027', '6', 'Arrival', 'September 11, 2027'].join(sep);
T('calendrier : candidature avant certificats', () => { for (const sep of ['\n', '\n\n', '\n\t\n']) { const r = run(TABLE(sep)); assert.equal(F(r, 'deadline').value, '10 janvier 2027', JSON.stringify(sep) + JSON.stringify(F(r, 'deadline'))); }
  const row = run("Calendar\n1\tApplication Submission\tNovember 8, 2026 - January 10, 2027\n5\tDeadline to receive certificates\tApril 29, 2027"); assert.equal(F(row, 'deadline').value, '10 janvier 2027'); });
T('candidature passée, certificats futurs', () => assert(/passée/.test(F(run("Application submission\nNovember 8, 2026 - December 10, 2026\nDeadline to receive certificates\nApril 29, 2027"), 'deadline').note)));
T('seulement une étape suivante', () => { const f = F(run("Deadline to receive the original certificates: April 29, 2027. Master in Egypt."), 'deadline'); assert.equal(f.value, ''); assert(/étape/.test(f.note)); });
T('période en français', () => assert.equal(F(run("Candidatures du 8 novembre 2026 au 10 janvier 2027 pour un master au Maroc."), 'deadline').value, '10 janvier 2027'));
console.log(n + ' tests réussis');
