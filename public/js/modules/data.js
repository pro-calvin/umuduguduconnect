/**
 * Data Module
 * Centralized constants and multi-language strings.
 */

export const COLORS = ['#3B6D11', '#639922', '#27500A', '#0F6E56', '#1a5f3c', '#4a7c20'];

export const JOB_OPTIONS = [
  { emoji: '<i data-lucide="sparkles"></i>', label: 'Cleaner' },
  { emoji: '<i data-lucide="baby"></i>', label: 'Babysitter' },
  { emoji: '<i data-lucide="shield"></i>', label: 'Guard' },
  { emoji: '<i data-lucide="chef-hat"></i>', label: 'Cook' },
  { emoji: '<i data-lucide="trees"></i>', label: 'Gardener' },
  { emoji: '<i data-lucide="car"></i>', label: 'Driver' },
  { emoji: '<i data-lucide="heart-pulse"></i>', label: 'Nurse' },
  { emoji: '<i data-lucide="moon-star"></i>', label: 'Night guard' },
  { emoji: '<i data-lucide="graduation-cap"></i>', label: 'Teacher' },
  { emoji: '<i data-lucide="calculator"></i>', label: 'Accountant' },
  { emoji: '<i data-lucide="stethoscope"></i>', label: 'Doctor' },
  { emoji: '<i data-lucide="wrench"></i>', label: 'Plumber' },
  { emoji: '<i data-lucide="bolt"></i>', label: 'Electrician' },
  { emoji: '<i data-lucide="hammer"></i>', label: 'Carpenter' },
  { emoji: '<i data-lucide="scissors"></i>', label: 'Hairdresser' },
  { emoji: '<i data-lucide="paintbrush"></i>', label: 'Painter' },
  { emoji: '<i data-lucide="briefcase-business"></i>', label: 'Lawyer' },
  { emoji: '<i data-lucide="monitor-smartphone"></i>', label: 'IT Support' },
  { emoji: '<i data-lucide="camera"></i>', label: 'Photographer' },
  { emoji: '<i data-lucide="truck"></i>', label: 'Mover' },
];

export const CATS = JOB_OPTIONS;

export const DISTRICTS = ['Kimihurura', 'Kacyiru', 'Gikondo', 'Nyamirambo', 'Remera', 'Gisozi', 'Kinyinya', 'Kibagabaga', 'Masaka', 'Muhima', 'Rwampara', 'Niboye'];

export const LANGS = ['EN', 'RW', 'FR'];

export const T = {
  EN: {
    heroFlag: '🇷🇼 Kigali\'s #1 Local Worker Platform', heroTitle: 'Hire <em>trusted local workers.</em><br>Get help fast.', heroSub: 'Connect with verified cleaners, babysitters, guards, cooks, drivers and more in your neighborhood.',
    srchLabel: 'Search', lblJob: 'Job type', lblLoc: 'Neighborhood', lblAvail: 'Availability',
    browseH: 'All workers', catTitle: 'Explore by job type', catSub: 'Click a category to filter profiles',
    featTitle: 'Featured workers', featSub: 'Top-rated this week', featAll: 'See all →',
    howTitle: 'How it works', howSub: 'Finding the right worker has never been simpler',
    s1h: 'Search', s1p: 'Filter by job type, district and availability.', s2h: 'Review', s2p: 'Read reviews and check the trust score.', s3h: 'Contact', s3p: 'Connect directly via WhatsApp.', s4h: 'Rate', s4p: 'Leave a review to help the community.',
    mbTitle: 'Smart Match — Try the chatbot', mbSub: 'Type: "cleaner in Kimihurura available now"', mbBtn: 'Try it →',
    premTitle: 'Stand out with Premium', premSub: 'Boost your visibility and get hired faster',
    statWLabel: 'Workers registered', statDLabel: 'Districts covered', statRLabel: 'Average rating', statJLabel: 'Connections made',
    distH: 'Explore by district', distSub: 'Click a neighborhood to see available workers',
    rwTitle: 'Create my worker profile', rwSub: 'Fill in your details to appear in employer searches.',
    rwProgLabel: 'Profile completeness',
    t1: 'Verified workers', t2: 'Authentic reviews', t3: 'Direct WhatsApp contact', t4: 'Trust score system', t5: 'Fast hiring',
  },
  RW: {
    heroFlag: '🇷🇼 Platform #1 y\'Akazi i Kigali', heroTitle: 'Gushaka umukozi <em>mwegeranye.</em><br>Bigende vuba.', heroSub: 'Huza n\'abakozi b\'inzobere mu mugi wawe — abasuku, abarizi, abarinzi n\'abandi.',
    srchLabel: 'Shakisha', lblJob: 'Ubwoko bw\'akazi', lblLoc: 'Akarere', lblAvail: 'Ubushobozi',
    browseH: 'Abakozi bose', catTitle: 'Shakisha ubwoko bw\'akazi', catSub: 'Kanda category kugira ngo unyuzemo',
    featTitle: 'Abakozi batoze', featSub: 'Abashyirwaho cyane iki cyumweru', featAll: 'Reba bose →',
    howTitle: 'Uburyo bikorwa', howSub: 'Gushaka umukozi neza ntabwo bigeze kuba byoroshye',
    s1h: 'Shakisha', s1p: 'Shyira filtre ya ubwoko, akarere n\'ubushobozi.', s2h: 'Reba', s2p: 'Soma ibivugwa n\'trust score.', s3h: 'Vugana', s3p: 'Vugana na WhatsApp kanda rimwe.', s4h: 'Nota', s4p: 'Tanga igitekerezo nyuma y\'akazi.',
    mbTitle: 'Smart Match — Gerageza chatbot', mbSub: 'Andika: "umusuku i Kimihurura ubashobora nonaha"', mbBtn: 'Gerageza →',
    premTitle: 'Ongerera ubunararibonye', premSub: 'Ongerera kubonekana, uhabwe akazi vuba',
    statWLabel: 'Abakozi biyandikishije', statDLabel: 'Akarere gakuriye', statRLabel: 'Nota ya hagati', statJLabel: 'Guhuza byakozwe',
    distH: 'Shakisha akarere', distSub: 'Kanda akarere urebe abakozi babashobora',
    rwTitle: 'Kora profile y\'umukozi', rwSub: 'Uzuza amakuru yawe ngo ubonekane mu bisakuzo by\'abacuruzi.',
    rwProgLabel: 'Uburyo buto bwa profile',
    t1: 'Profile zisuzumwe', t2: 'Ibivugwa by\'ukuri', t3: 'Guhuzwa hakoreshejwe WhatsApp', t4: 'Trust score system', t5: 'Gushaka vuba',
  },
  FR: {
    heroFlag: '🇷🇼 Plateforme #1 des travailleurs à Kigali', heroTitle: 'Embauchez <em>localement.</em><br>Faites-le vite.', heroSub: 'Connectez-vous avec des travailleurs de confiance dans votre quartier.',
    srchLabel: 'Rechercher', lblJob: 'Type de métier', lblLoc: 'Quartier', lblAvail: 'Disponibilité',
    browseH: 'Tous les travailleurs', catTitle: 'Explorer par métier', catSub: 'Cliquez une catégorie pour filtrer',
    featTitle: 'Profils en vedette', featSub: 'Les mieux notés cette semaine', featAll: 'Voir tous →',
    howTitle: 'Comment ça marche', howSub: 'Trouver le bon travailleur n\'a jamais été aussi simple',
    s1h: 'Cherchez', s1p: 'Filtrez par métier, quartier et disponibilité.', s2h: 'Consultez', s2p: 'Lisez les avis et vérifiez le score de confiance.', s3h: 'Contactez', s3p: 'Connectez directement via WhatsApp.', s4h: 'Évaluez', s4p: 'Laissez un avis pour aider la communauté.',
    mbTitle: 'Smart Match — Essayez le chatbot', mbSub: 'Tapez : "nettoyeur à Kimihurura disponible maintenant"', mbBtn: 'Essayer →',
    premTitle: 'Démarquez-vous avec Premium', premSub: 'Boostez votre visibilité et soyez embauché plus vite',
    statWLabel: 'Travailleurs inscrits', statDLabel: 'Quartiers couverts', statRLabel: 'Note moyenne', statJLabel: 'Mises en relation',
    distH: 'Explorer par quartier', distSub: 'Cliquez sur un quartier pour voir les travailleurs disponibles',
    rwTitle: 'Créer mon profil travailleur', rwSub: 'Complétez vos informations pour apparaître dans les recherches.',
    rwProgLabel: 'Complétude du profil',
    t1: 'Profils vérifiés', t2: 'Avis authentiques', t3: 'Contact WhatsApp direct', t4: 'Système de confiance', t5: 'Embauche rapide',
  }
};
