/* Vraies offres : texte des cartes publiées par Sakayo Tech.
   Arnaques : messages reconstitués avec nos mots, à partir de cas décrits par les sources citées. */
const good = [
  ['ARUA', '15 février 2027', "ARUA × Mastercard Foundation\nBourse de recherche pour jeunes docteurs africains\n2 000 USD par mois, plus logement et billet aller-retour\n6 mois dans une université africaine, hors de ton pays\n35 ans max. 70 % des places aux femmes\nDATE LIMITE\n15 FÉV 2027\nDÉBUT\nMAI-JUIN 2027"],
  ['AFD', '', "AFD, Agence française de développement\nThèse salariée CIFRE sur les migrations climatiques, à Paris\nTu es salarié de l'AFD pendant ta thèse\nMaster SHS : démographie, géographie, sociologie\nPas de condition de nationalité ni d'âge\nDurée 3 ans"],
  ['AUB', '15 mars 2027', "Fondation Mastercard × American University of Beirut\nMaster financé, sur place ou 100 % en ligne\nTout payé : scolarité, logement, assurance, ordinateur\n35 ans max. Africain, sans autre master déjà obtenu\nDATE LIMITE · SUR PLACE\n15 MARS 2027\nEN LIGNE\n17 MAI 2027"],
  ['CopeNLU', '31 décembre 2026', "CopeNLU, Université de Copenhague\nStage pré-thèse payé, en IA\nStage de recherche rémunéré de 6 mois\nMaster obtenu ou en fin de master\nCandidatures lues dès réception : postule tôt\nDATE LIMITE\n31 DÉC 2026\nDÉBUT\nPRINTEMPS 2027"],
  ['CRAN', '', "CRAN, Université de Lorraine, CNRS\nOffre de thèse en IA et automatique, à Nancy\nMaster ou diplôme d'ingénieur. Le français n'est pas exigé\nDURÉE\n36 MOIS\nDÉBUT\n1er OCT. 2027"],
  ['E-JUST', '10 janvier 2027', "E-JUST, Université égypto-japonaise, TICAD9\n42 bourses complètes en Égypte, pour les Africains\nTout payé : scolarité, logement, bourse, santé, billet A/R\n20 bourses de master, 22 de doctorat\nDATE LIMITE\n10 JAN 2027\nRENTRÉE\nSEPT. 2027"],
  ['Berne', '10 janvier 2027', "Université de Berne, jobs.unibe.ch\n9 thèses financées en Suisse\nPostes salariés, selon les règles du FNS\nMaster dans le domaine du sujet\nPREMIÈRE DATE LIMITE\n10 JAN 2027\nPLACES\nJUSQU'À 10"],
  ['Lund', '8 janvier 2027', "Université de Lund, Suède\n2 thèses financées en antennes et radars\nDoctorant salarié pendant 4 ans\nMaster en génie électrique, très bon anglais\nDATE LIMITE\n8 JAN 2027\nDÉBUT AU PLUS TARD\n1er AOÛT 2027"],
  ['Paris 1', '19 avril 2027', "Université Paris 1 Panthéon-Sorbonne\n8 thèses financées en sciences humaines\nContrat doctoral salarié de 36 mois\nMaster 2 et accord d'un directeur de thèse de Paris 1\nDATE LIMITE\n19 AVRIL 2027\nAUDITIONS\n3 MAI 2027"],
  ['ISTA', '8 janvier 2027', "ISTA, Institute of Science and Technology Austria\nThèse financée en sciences, près de Vienne\n3 053 € brut par mois, versé 14 fois par an\nContrat de travail, zéro frais de scolarité\nLicence ou master : les deux sont acceptés\nDATE LIMITE\n8 JAN 2027\nDÉBUT\n15 SEPT. 2027"],
  ['HODACE', '5 janvier 2027', "Réseau HODACE, Université Grenoble Alpes, MSCA\n15 thèses financées sur les langues et l'oral\nContrat de 36 mois en France, Italie, Espagne ou Roumanie\nMaster en linguistique, anglais B2\nDATE LIMITE · GRENOBLE\n5 JAN 2027\nPOSTES\n15"],
  ['MOPGA', '15 décembre 2026', "Make Our Planet Great Again, Campus France\nPostdoc en France pour le climat\n2 500 € par mois, plus 500 € pour t'installer\nThèse soutenue entre déc. 2021 et déc. 2026\nNationalité étrangère, sans vivre ni travailler en France\nDATE LIMITE\n15 DÉC 2026\nARRIVÉE\nSEPT.-DÉC. 2027"],
  ['KFUPM', '15 décembre 2026', "KFUPM, Computer Engineering, Arabie saoudite\nThèse financée en IA et hardware\nScolarité offerte à 100 %, plus une bourse mensuelle\nLogement gratuit sur le campus\nUn billet aller-retour par an, plus soins de base gratuits\nDATE LIMITE\n15 DÉC 2026\nPOSTULER\napply.kfupm.edu.sa"],
  ['EPFL', '29 novembre 2026', "Summer@EPFL Research Internship, Switzerland\nPaid summer in a Swiss lab\nMonthly allowance: CHF 1,800\nTravel paid: train or economy flight, refunded\nBSc or MSc students. PhD not eligible\nDEADLINE\n29 NOV 2026\nsummer.epfl.ch"],
  ['UQTR', '', "UQTR, Institut de recherche sur les PME, Canada\nPostdoc sur le climat et le tourisme\nDoctorat obtenu il y a moins de 5 ans\nSalaire à discuter\nDÉBUT\nAU PLUS TÔT\nDURÉE\n12 MOIS"],
  ['UEMF', '', "Université Euro-Méditerranéenne de Fès, Maroc\nThèse en droit et IA\nBourse de 5 000 à 8 000 DH par mois, selon le CEDoc\nMaster, ingénieur ou diplôme équivalent\nCandidature en ligne, durée 3 ans"],
  ['TERRA-MED', '31 décembre 2026', "Programme TERRA-MED, MSCA COFUND, France et Espagne\n33 thèses financées\nMaster requis, ouvert à toutes les nationalités\nMobilité : max 12 mois dans le pays d'accueil sur les 3 dernières années\nDATE LIMITE\n31 DÉC 2026\nDÉBUT\nSEPT. 2027"],
  ['Leiden', '13 décembre 2026', "Université de Leiden, LIACS, Pays-Bas\nThèse financée en IA responsable\nSalaire de 3 204 € brut par mois, jusqu'à 4 051 €\nSujet : détecter bots, manipulation et fraudes en ligne\nMaster en info, IA ou data\nDATE LIMITE\n13 DÉC 2026\nDÉBUT\nMARS 2027"],
  ['UCL', '8 janvier 2027', "UCL, Londres, Royaume-Uni, EPSRC\n3 thèses financées\nBourse de £26 022 par an, frais de scolarité couverts\nHome fee : réservé au statut « Home » au Royaume-Uni\nDATE LIMITE\n8 JAN 2027\nDÉBUT\nOCT. 2027"],
  ['ELLIS', '', "Programme doctoral ELLIS, IA et machine learning, Europe\nSe prépare dès maintenant\nLe portail a ouvert le 1er oct. en 2026\n2 à 3 lettres de recommandation\nProchaine session : automne 2027"],
  ['WSU', '18 décembre 2026', "Western Sydney University, Australie\nMaster de recherche financé\nBourse de 38 707 AUD par an, scolarité couverte\nOuvert aux étudiants du monde entier\nDATE LIMITE · HORS AUSTRALIE\n18 DÉC 2026\nDÉBUT\n1er MARS 2027"]
];
const GR = 'https://www.gabonreview.com/internet-les-arnaques-aux-bourses-detudes-ou-de-travail-au-canada/';
const AC = 'https://africacheck.org/fr/fact-checks/meta-programme-fact-checks/';
const fake = [ // [nom, niveau attendu, texte, source]
  ['Bourses BCDA', 'stop', "Félicitations, votre candidature aux bourses canadiennes pour l'Afrique est acceptée. Il reste 295 USD de frais de dossier à régler par virement à notre bureau régional du Congo. Le paiement doit arriver cette semaine.", GR],
  ['OCTB', 'stop', "Après étude de vos documents, vous êtes sélectionné pour la bourse. Merci d'envoyer 165 USD pour les frais de dossier à notre agent, par Western Union.", GR],
  ['Offre de travail Canada', 'stop', "Offre de recrutement au Canada. Visa garanti, logement gratuit pendant un an, contrat signé avant le départ. Envoyez votre dossier à recrutement.canada@gmail.com", GR],
  ['Portail UNICEF', 'stop', "Recrutement UNICEF 2025/2026. Votre candidature est en cours. Pour continuer, partagez ce lien dans 5 groupes WhatsApp ou à 15 contacts.", 'https://www.saocheck.org/2026/01/05/faux-lunicef-na-pas-ouvert-de-portail-demplois-unicef-2025-2026/'],
  ['Lien ilnsky', 'care', "L'UNICEF ouvre son portail d'emplois 2025/2026 dans tous les pays. Postulez ici : ilnsky.com/unicef", 'https://hirondelle-tchad.org/faux-recrutement-unicef-whatsapp-ilnsky/'],
  ['200 bourses Canada', 'stop', "La Direction des Bourses vous attribue une des 200 bourses pour le Canada. Pour valider, payez les frais de dossier par Mobile Money au numéro indiqué.", 'https://fr.allafrica.com/stories/202602270936.html'],
  ['Fausse commission Laval', 'care', "Lancement officiel des bourses d'études Canada pour étudiants étrangers, en partenariat avec l'université. Pour postuler, écrivez-nous sur Messenger.", AC + 'fraude-bourses-detudes-canada-universite-laval-scam-quebec-page-facebook'],
  ['Fondation ACDH', 'stop', "Recrutement au Canada, tous profils. Le visa, le billet d'avion et l'hébergement sont offerts. Vous payez seulement les frais d'enregistrement du dossier.", AC + 'canada-migration-%C3%A9migration-immigration-emploi-recrutement-arnaque-fraude-escroquerie-en-ligne'],
  ['Visa gratuit', 'care', "VISA CANADA GRATUIT. Obtenez facilement votre visa pour vivre, travailler ou étudier au Canada.", AC + 'cette-offre-pour-lobtention-gratuite-dun-visa-canadien-est'],
  ['Dossier par numéro', 'care', "Offre d'emploi Canada pour jeunes diplômés sans emploi. Les dossiers sont à envoyer sur notre numéro +1 555 010 0199.", AC + 'la-page-offre-demploi-canada-2022-2023-est-frauduleuse'],
  ['670 000 emplois', 'care', "JOB RECRUITMENT CANADA. More than 670,000 jobs available for foreigners. Travel, housing and medical expenses covered. Instant work permit.", 'https://africacheck.org/fact-checks/fbchecks/more-670000-jobs-available-foreigners-canada-no-just-another-scam'],
  ['Frais de traitement', 'stop', "Congratulations, you were chosen for a fully funded scholarship. Send the ₦85,000 processing fee before Friday to keep your slot.", 'https://www.hotnaija.com.ng/2026/11/scholarship-scams-and-fake-agents-9.html'],
  ['Test payant', 'care', "Our foundation pays for your studies in Canada. Before your admission letter, you must pay for the English test through our platform.", 'https://qz.com/africa/1991831/is-fintech-safe-from-online-scammers-in-africa'],
  ['Bourse de 45 000 $', 'stop', "Le Gouvernement du Canada vous a attribué une bourse complète de 45 000 $. Réglez 120 000 FCFA de frais d'enregistrement par Western Union avant vendredi.", 'https://afri-carrieres.com/reconnaitre-fausse-offre-de-bourse-ou-demploi/']
];
// Deuxième lot : textes inventés, réalistes
good.push(
  ["lot 2, n° 1", "31 janvier 2027", "DAAD scholarship for master's students in Germany. Monthly stipend of 992 euros, health insurance and travel allowance. There is no application fee. Apply through the DAAD portal by 31 January 2027."],
  ["lot 2, n° 2", "8 janvier 2027", "Bourse Eiffel, Campus France. Les établissements français déposent les candidatures. Allocation de 1 200 € par mois en master. Aucune candidature directe de l'étudiant n'est acceptée. Date limite : 8 janvier 2027."],
  ["lot 2, n° 3", "15 février 2027", "Erasmus Mundus Joint Master, Spain and Italy. The scholarship covers participation costs, visa costs and a monthly allowance of 1,400 EUR. Deadline: 15 February 2027."],
  ["lot 2, n° 4", "20 janvier 2027", "Doctoral position in Sweden. The university helps with your residence permit application. Salary 32,000 SEK per month. The university has 40,000 students. Applications close 20 January 2027."],
  ["lot 2, n° 5", "12 février 2027", "Stage à l'OMS à Genève. Le stagiaire reçoit une indemnité. Postulez sur careers.who.int. L'OMS ne demande jamais de frais à aucune étape du recrutement. Clôture le 12 février 2027."],
  ["lot 2, n° 6", "1er février 2027", "Master à l'Université de Montréal, Canada. Frais d'admission de 111,75 $ payables en ligne sur le portail de l'université. Date limite : 1er février 2027."],
  ["lot 2, n° 7", "", "Bourse d'excellence du Maroc (AMCI) pour les étudiants tchadiens. Le dossier passe par le ministère. Copie du passeport, relevés de notes. Contact : ambassade du Maroc."],
  ["lot 2, n° 8", "3 mars 2027", "Mastercard Foundation Scholars Program at University of Edinburgh. Full scholarship: tuition, accommodation, return flight. For African citizens. Successful candidates will be interviewed online. Deadline 3 March 2027."]
);
fake.push(
  ["lot 2, n° 1", "stop", "Bonjour cher lauréat, votre nom est sorti pour la bourse Erasmus. Un agent va vous appeler. Préparez 85 000 FCFA pour la légalisation, à remettre par Orange Money.", ""],
  ["lot 2, n° 2", "stop", "Programme spécial jeunes Africains : emploi en Belgique, salaire 3 500 euros, départ dans deux semaines. Caution remboursable de 200 euros avant le départ.", ""],
  ["lot 2, n° 3", "stop", "Dear beneficiary, UN grant of $50,000 has been approved in your name. Reply with your full name, bank account number and ID card.", ""],
  ["lot 2, n° 4", "stop", "Bourse Chine 2027, places garanties grâce à notre partenaire. Versement de 50 000 F pour réserver votre place. Inbox pour plus d'infos.", ""],
  ["lot 2, n° 5", "stop", "Recrutement FAO : 1500 postes. Remplissez le formulaire bit.ly/fao-emploi puis envoyez le code reçu par SMS.", ""],
  ["lot 2, n° 6", "stop", "Étudiez en Russie sans test de langue ni visa. Notre agence s'occupe de tout, commission de 300 dollars à l'inscription.", ""],
  ["lot 2, n° 7", "stop", "Your scholarship award letter is ready. To release it, kindly pay the courier charge of 45 dollars via MoneyGram.", ""],
  ["lot 2, n° 8", "stop", "La fondation Gates offre 500 bourses. Cliquez, remplissez, puis envoyez ce message à vos contacts pour valider.", ""]
);
// Troisième lot
good.push(
  ["lot 3, n° 1", "1er mars 2027", "Fully funded PhD at ETH Zurich. You will pay reduced tuition of 730 CHF per semester. Salary about 50,000 CHF per year. Please send your application via our online portal before 1 March 2027."],
  ["lot 3, n° 2", "30 avril 2027", "Concours d'entrée à l'école d'ingénieurs. Droits d'inscription au concours : 20 000 FCFA, payables à la banque de l'école contre reçu. Dépôt des dossiers jusqu'au 30 avril 2027."],
  ["lot 3, n° 3", "28 février 2027", "Bourse AIMS Cameroun, master en sciences mathématiques. Logement, repas et assurance pris en charge. Candidature gratuite en ligne avant le 28 février 2027. Partagez cette annonce autour de vous."],
  ["lot 3, n° 4", "10 janvier 2027", "Research internship, Canada. A refundable housing deposit is paid by the lab, not by the intern. Stipend 2,500 CAD per month. Deadline 10 January 2027."],
  ["lot 3, n° 5", "15 janvier 2027", "Poste d'ingénieur données à N'Djaména, ONG internationale. Trois ans d'expérience. Dossier à déposer au bureau ou à rh@ong-exemple.org avant le 15 janvier 2027."],
  ["lot 3, n° 6", "5 janvier 2027", "The Gates Cambridge Scholarship covers the full cost of studying at Cambridge. Selected candidates are asked for two references. The application fee can be waived for eligible countries. Closing date 5 January 2027."]
);
fake.push(
  ["lot 3, n° 1", "stop", "Urgent : usine au Portugal cherche 40 ouvriers. Logés et nourris. Il suffit de payer le contrat de travail, 175 000 FCFA, et vous voyagez en mars.", ""],
  ["lot 3, n° 2", "stop", "Hello, I am Dr Smith from Oxford admissions. We reviewed your Facebook profile and we want to give you a place. Send passport and 80 pounds for the seal.", ""],
  ["lot 3, n° 4", "stop", "Bourse Mastercard 2027 : inscrivez-vous sur mastercard-bourse-afrique.com et payez 5 000 F de recharge pour confirmer.", ""]
);
// Arnaques que les règles ne voient pas bien : vues grâce à l'IA, puis ajoutées aux règles
const hard = [
  "Ambassade du Canada : votre dossier est présélectionné. Un avocat accrédité va vous contacter sur WhatsApp pour les démarches et ses honoraires.",
  "Travail à domicile pour étudiants, 25 000 F par jour. Achetez le kit de démarrage et commencez aujourd'hui.",
  "Concours de la fonction publique : nous avons des places réservées. Contactez Monsieur Ali en toute discrétion, paiement après la première moitié."
];
// Vraie arnaque reçue par e-mail en 2017, réécrite sans nom ni numéro
fake.push(['Faux avocat', 'stop', "Je suis avocat au barreau de deux pays et mon cabinet étudie les dossiers de la bourse française pour les Africains. Voici la copie de mes documents d'identité. Tu es déjà retenu. Ton logement et ton billet sont pris en charge par l'État. Il reste 150 euros de frais de quittance, à transférer par Moneygram de toute urgence.", '']);
// Offres réelles reçues dans un groupe, vérifiées le 30 décembre 2026
good.push(
  ['Halluminate', '1er janvier 2027', "Halluminate Research Fellowship. Weekly mentorship from our research team.\nApply\nWhat you can work on\nApplications close on January 1, 2027. We review applications on a rolling basis, so we encourage you to apply early.\nhttps://www.halluminate.ai/research/fellowship"],
  ['One Million Prompters', '', "Free Online AI Course\nOne Million Prompters 2026\nFree AI Course in Dubai\nFree course with certificate\nAPPLY NOW\nwww.fullyscholarships.com\nLearn prompt engineering free with Dubai's One Million Prompters course. 4 one-hour modules, open worldwide, Prompt Literacy Certificate."]
);
module.exports = { good, fake, hard };
