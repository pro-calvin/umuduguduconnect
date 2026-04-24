// ═══════════════════════════════════════
// DATA
// ═══════════════════════════════════════
const COLORS = ['#3B6D11', '#639922', '#27500A', '#0F6E56', '#1a5f3c', '#4a7c20'];
const workers = [
  { id: 1, name: 'Dr. Marie Uwimana', job: 'Doctor', loc: 'Kimihurura', avail: 'Available Now', bio: 'General practitioner with 8 years of clinical experience. Home consultations available.', rating: 4.9, reviews: 42, trust: 97, verified: true, rate: 25000, exp: 8, phone: '250780111001', skills: ['General Medicine', 'Pediatrics', 'Chronic Disease', 'Home Visits'], boosted: true, online: true, reviewList: [{ name: 'Claire M.', stars: 5, txt: 'Dr. Marie is incredible — thorough, kind and very professional.', date: '3 Apr 2025' }, { name: 'Eric N.', stars: 5, txt: 'Best doctor I have consulted in Kigali. Highly recommend.', date: '28 Mar 2025' }] },
  { id: 2, name: 'Jean Habimana', job: 'Lawyer', loc: 'Kacyiru', avail: 'Available Now', bio: 'Corporate and civil law specialist. 10 years at the Kigali Bar. Contracts, disputes and real estate.', rating: 4.8, reviews: 29, trust: 92, verified: true, rate: 40000, exp: 10, phone: '250780111002', skills: ['Contract Law', 'Real Estate', 'Civil Litigation', 'Corporate Law'], boosted: false, online: true, reviewList: [{ name: 'Paul D.', stars: 5, txt: 'Jean handled my case with great professionalism and won.', date: '5 Apr 2025' }] },
  { id: 3, name: 'Alice Mukamana', job: 'Accountant', loc: 'Remera', avail: 'Available Now', bio: 'Certified CPA. Expert in tax filing, financial reporting and payroll management for SMEs.', rating: 4.8, reviews: 31, trust: 93, verified: true, rate: 20000, exp: 7, phone: '250780111003', skills: ['Tax Filing', 'Financial Reporting', 'Payroll', 'Auditing'], boosted: true, online: false, reviewList: [{ name: 'Sophie K.', stars: 5, txt: 'Alice restructured our books perfectly. Very detailed and reliable.', date: '1 Apr 2025' }] },
  { id: 4, name: 'Pierre Nzeyimana', job: 'Software Developer', loc: 'Nyamirambo', avail: 'Available This Week', bio: 'Full-stack developer (React, Node.js, Python). Builds scalable apps and APIs for startups.', rating: 4.7, reviews: 22, trust: 88, verified: true, rate: 35000, exp: 6, phone: '250780111004', skills: ['React', 'Node.js', 'Python', 'REST APIs', 'PostgreSQL'], boosted: false, online: true, reviewList: [] },
  { id: 5, name: 'Grace Ingabire', job: 'Graphic Designer', loc: 'Gisozi', avail: 'Available Now', bio: 'Brand identity, UI/UX design and marketing materials. Adobe Creative Suite expert.', rating: 4.5, reviews: 17, trust: 80, verified: false, rate: 18000, exp: 4, phone: '250780111005', skills: ['Branding', 'UI/UX', 'Illustrator', 'Photoshop', 'Figma'], boosted: false, online: false, reviewList: [] },
  { id: 6, name: 'David Mugisha', job: 'Civil Engineer', loc: 'Gikondo', avail: 'Booked', bio: 'Structural and infrastructure engineer. Site supervision, project planning and technical drawings.', rating: 4.6, reviews: 25, trust: 86, verified: true, rate: 45000, exp: 9, phone: '250780111006', skills: ['Structural Design', 'AutoCAD', 'Project Management', 'Site Supervision'], boosted: false, online: true, reviewList: [] },
  { id: 7, name: 'Sophie Umubyeyi', job: 'Nurse', loc: 'Kibagabaga', avail: 'Available Now', bio: 'Registered nurse with 6 years in clinical care. Home nursing, wound care and patient monitoring.', rating: 4.9, reviews: 38, trust: 96, verified: true, rate: 15000, exp: 6, phone: '250780111007', skills: ['Patient Care', 'Wound Dressing', 'IV Therapy', 'Vital Monitoring'], boosted: true, online: true, reviewList: [{ name: 'Marie L.', stars: 5, txt: 'Sophie cared for my mother with great tenderness and skill.', date: '7 Apr 2025' }] },
  { id: 8, name: 'Paul Ndagijimana', job: 'Financial Advisor', loc: 'Muhima', avail: 'Available This Week', bio: 'Investment planning, savings strategies and retirement funds. ACCA qualified.', rating: 4.5, reviews: 14, trust: 82, verified: true, rate: 30000, exp: 5, phone: '250780111008', skills: ['Investment Planning', 'Risk Analysis', 'Retirement Funds', 'Tax Advisory'], boosted: false, online: false, reviewList: [] },
  { id: 9, name: 'Claudine Nizeyimana', job: 'Architect', loc: 'Kinyinya', avail: 'Available Now', bio: 'Residential and commercial architecture. Sustainable design and interior space planning.', rating: 4.8, reviews: 20, trust: 90, verified: true, rate: 50000, exp: 8, phone: '250780111009', skills: ['Residential Design', 'AutoCAD', 'SketchUp', 'Sustainability'], boosted: false, online: true, reviewList: [] },
  { id: 10, name: 'Eric Gasana', job: 'Teacher', loc: 'Masaka', avail: 'Available Now', bio: 'Private tutor specializing in Mathematics, Physics and Chemistry for O and A levels.', rating: 4.7, reviews: 33, trust: 88, verified: true, rate: 10000, exp: 5, phone: '250780111010', skills: ['Mathematics', 'Physics', 'Chemistry', 'A-Level Prep'], boosted: false, online: false, reviewList: [] },
  { id: 11, name: 'Yvonne Murekatete', job: 'Pharmacist', loc: 'Rwampara', avail: 'Available Now', bio: 'Licensed pharmacist. Medication counseling, prescription review and home delivery coordination.', rating: 4.6, reviews: 18, trust: 84, verified: true, rate: 12000, exp: 4, phone: '250780111011', skills: ['Prescription Review', 'Drug Counseling', 'Medication Safety'], boosted: false, online: true, reviewList: [] },
  { id: 12, name: 'Frank Nshimiyimana', job: 'Data Analyst', loc: 'Niboye', avail: 'Available This Week', bio: 'Business intelligence specialist. Power BI, Python and SQL for data-driven decisions.', rating: 4.6, reviews: 12, trust: 80, verified: false, rate: 28000, exp: 4, phone: '250780111012', skills: ['Power BI', 'Python', 'SQL', 'Excel', 'Statistical Analysis'], boosted: false, online: false, reviewList: [] },
  { id: 13, name: 'Immaculée Kayitesi', job: 'HR Manager', loc: 'Kimihurura', avail: 'Available Now', bio: 'HR consultant. Recruitment, policy drafting and employee relations for growing companies.', rating: 4.7, reviews: 16, trust: 86, verified: true, rate: 22000, exp: 6, phone: '250780111013', skills: ['Recruitment', 'HR Policy', 'Performance Management', 'Labor Law'], boosted: false, online: true, reviewList: [] },
  { id: 14, name: 'Christian Habinshuti', job: 'Marketing Specialist', loc: 'Kacyiru', avail: 'Available Now', bio: 'Digital marketing expert. SEO, social media campaigns, content strategy and Google Ads.', rating: 4.5, reviews: 21, trust: 81, verified: false, rate: 20000, exp: 5, phone: '250780111014', skills: ['SEO', 'Google Ads', 'Social Media', 'Content Strategy'], boosted: false, online: true, reviewList: [] },
  { id: 15, name: 'Dr. Aline Umutoni', job: 'Dentist', loc: 'Gisozi', avail: 'Available This Week', bio: 'General dentistry and orthodontics. Consultations, scaling, extractions and dental prosthetics.', rating: 4.8, reviews: 27, trust: 91, verified: true, rate: 30000, exp: 7, phone: '250780111015', skills: ['General Dentistry', 'Orthodontics', 'Dental Surgery', 'Prosthetics'], boosted: true, online: false, reviewList: [] },
  { id: 16, name: 'Robert Uwizeye', job: 'Project Manager', loc: 'Remera', avail: 'Available Now', bio: 'PMP-certified project manager. Agile and waterfall delivery for tech and construction projects.', rating: 4.9, reviews: 19, trust: 94, verified: true, rate: 38000, exp: 8, phone: '250780111016', skills: ['Agile', 'Scrum', 'Risk Management', 'Stakeholder Engagement'], boosted: false, online: true, reviewList: [] },
];
const CATS = [
  { emoji: '<i data-lucide="stethoscope"></i>', label: 'Doctor' },
  { emoji: '<i data-lucide="scale"></i>', label: 'Lawyer' },
  { emoji: '<i data-lucide="calculator"></i>', label: 'Accountant' },
  { emoji: '<i data-lucide="code-2"></i>', label: 'Software Developer' },
  { emoji: '<i data-lucide="pen-tool"></i>', label: 'Graphic Designer' },
  { emoji: '<i data-lucide="hard-hat"></i>', label: 'Civil Engineer' },
  { emoji: '<i data-lucide="heart-pulse"></i>', label: 'Nurse' },
  { emoji: '<i data-lucide="trending-up"></i>', label: 'Financial Advisor' },
  { emoji: '<i data-lucide="building-2"></i>', label: 'Architect' },
  { emoji: '<i data-lucide="book-open"></i>', label: 'Teacher' },
  { emoji: '<i data-lucide="pill"></i>', label: 'Pharmacist' },
  { emoji: '<i data-lucide="bar-chart-2"></i>', label: 'Data Analyst' },
  { emoji: '<i data-lucide="users"></i>', label: 'HR Manager' },
  { emoji: '<i data-lucide="megaphone"></i>', label: 'Marketing Specialist' },
  { emoji: '<i data-lucide="smile"></i>', label: 'Dentist' },
  { emoji: '<i data-lucide="clipboard-list"></i>', label: 'Project Manager' },
];
const DISTRICTS = ['Kimihurura', 'Kacyiru', 'Gikondo', 'Nyamirambo', 'Remera', 'Gisozi', 'Kinyinya', 'Kibagabaga', 'Masaka', 'Muhima', 'Rwampara', 'Niboye'];

// Extra workers from localStorage
const stored = JSON.parse(localStorage.getItem('mc_extra') || '[]');
stored.forEach(w => { if (!workers.find(x => x.id === w.id)) workers.push(w); });

// ═══════════════════════════════════════
// I18N — EN / RW / FR
// ═══════════════════════════════════════
const LANGS = ['EN', 'RW', 'FR'];
let lang = 0;
const T = {
  EN: {
    heroFlag: '🇷🇼 Kigali\'s #1 Professional Platform', heroTitle: 'Hire <em>trusted professionals.</em><br>Get results fast.', heroSub: 'Connect with verified doctors, lawyers, accountants, engineers and more in your neighborhood.',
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
    t1: 'Verified profiles', t2: 'Authentic reviews', t3: 'Direct WhatsApp contact', t4: 'Trust score system', t5: 'Fast hiring',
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
