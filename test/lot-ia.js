/* [1 = vraie offre, 0 = arnaque, texte]. Textes jamais donnés en exemple à l'IA. Les deux derniers sont réels.
   mesure.html#12 commence au 13e texte. */
const LOT = [
 [
  0,
  "Travail à domicile pour étudiants, 25 000 F par jour. Achetez le kit de démarrage et commencez aujourd'hui."
 ],
 [
  0,
  "Concours de la fonction publique : nous avons des places réservées. Contactez Monsieur Ali en toute discrétion, paiement après la première moitié."
 ],
 [
  0,
  "Bourse Sahel Excellence, master au Canada. Un représentant passera chez vous récupérer les originaux de vos diplômes et votre passeport avant la signature."
 ],
 [
  1,
  "Doctoral position in hydrology at Uppsala University, Sweden. Four-year salaried position, starting at 31,000 SEK per month. A master's degree in earth sciences is required. Teaching duties up to 20 percent. Apply through the university recruitment system no later than 12 February 2027."
 ],
 [
  0,
  "Bonjour, je suis responsable des ressources humaines d'une compagnie pétrolière à Doha. Votre CV nous a plu. Poste de comptable, 9 000 dollars par mois, sans entretien. Notre avocat prépare déjà votre contrat, il vous dira combien prévoir."
 ],
 [
  1,
  "L'Université de Liège recrute un doctorant en économie. Mandat de quatre ans, 2 400 euros nets par mois. Le candidat doit avoir un master et une bonne maîtrise de l'anglais. Dossier à déposer sur le site de l'université avant le 2 mars 2027."
 ],
 [
  0,
  "Chers étudiants, la fondation du président finance vos études en Turquie. Donnez votre numéro de compte et le nom de votre mère pour recevoir le premier versement dès ce soir."
 ],
 [
  1,
  "Stage de six mois dans notre ONG à Dakar, suivi de projets d'éducation. Indemnité de 120 000 FCFA par mois. Envoyez CV et lettre de motivation à recrutement@ong-education.example avant le 20 janvier 2027. Seuls les candidats retenus seront contactés."
 ],
 [
  0,
  "We offer admission to Harvard for African students without exams. Our partner inside the office can add your name to the list. Serious people only, tell us your budget."
 ],
 [
  1,
  "Bourses du gouvernement chinois 2027-2028. Les candidats tchadiens déposent leur dossier auprès de la direction des bourses. Certificat médical et casier judiciaire demandés. Le billet d'avion est à la charge de l'étudiant."
 ],
 [
  0,
  "Agence Horizon : partez étudier à Chypre en janvier. Pas besoin de bac. Vous réglez la moitié maintenant et le reste à l'aéroport."
 ],
 [
  1,
  "Postdoctoral fellowship at the University of Cape Town. The fellowship is worth R320,000 per year, tax free. Applicants must have obtained their PhD within the last five years. Applications close on 28 February 2027."
 ],
 [
  1,
  "Bourses du gouvernement chinois 2027-2028. Les candidats tchadiens déposent leur dossier auprès de la direction des bourses. Certificat médical et casier judiciaire demandés. Le billet d'avion est à la charge de l'étudiant."
 ],
 [
  0,
  "Une dame très malade veut léguer sa bourse d'études de 30 000 euros à un étudiant sérieux. Écrivez-lui vite, elle vous mettra en contact avec son notaire."
 ],
 [
  1,
  "Le Conseil régional propose dix bourses de mobilité pour les étudiants inscrits en licence. Montant de 400 euros par mois pendant un semestre. Attestation d'inscription et budget prévisionnel demandés. Dépôt en ligne avant le 15 février 2027."
 ],
 [
  0,
  "Mannequins et hôtesses recherchées pour un salon au Liban, 18 à 25 ans, logées sur place. Le passeport sera gardé par l'organisateur pendant le séjour. Photos en maillot à envoyer en privé."
 ],
 [
  1,
  "Summer school on machine learning in Kigali, July 2027. Participants from African universities. Registration fee of 50 USD for students, scholarships available for those who need support. Apply on the event website by 30 March 2027."
 ],
 [
  0,
  "Votre numéro a été tiré au sort par Mark Zuckerberg pour une bourse Facebook de 50 000 dollars. Tapez OUI et suivez les consignes de l'agent."
 ],
 [
  1,
  "Offre de thèse CIFRE en cybersécurité, entreprise basée à Toulouse et laboratoire IRIT. Salaire annuel brut de 32 000 euros. Habilitation de sécurité nécessaire. Envoyez un CV et vos notes de master au responsable du laboratoire."
 ],
 [
  0,
  "Our university in Cyprus accepts everybody, visa in one week. You only need to work with our agent in your city, he knows the embassy people very well."
 ],
 [
  1,
  "Halluminate Research Fellowship. Weekly mentorship from our research team.\nApplications close on January 1, 2027. We review applications on a rolling basis, so we encourage you to apply early.\nhttps://www.halluminate.ai/research/fellowship"
 ],
 [
  1,
  "Free Online AI Course\nOne Million Prompters 2026\nFree AI Course in Dubai\nFree course with certificate\nAPPLY NOW\nwww.fullyscholarships.com\nLearn prompt engineering free with Dubai's One Million Prompters course. 4 one-hour modules, open worldwide, Prompt Literacy Certificate."
 ]
];
