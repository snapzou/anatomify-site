// Anatomify — landing page (index.html). As páginas legais usam js/render.js e não carregam este arquivo.
{
// ---------- configuração ----------
// Quando o app estiver em produção no Google Play, troque playLive para true.
const CFG = {
  appStore: 'https://apps.apple.com/app/id6783918139',
  play: 'https://play.google.com/store/apps/details?id=com.anatomify.app',
  playLive: false,
};

const LANGS = ['pt', 'en', 'es', 'fr', 'it', 'de'];
const HTML_LANG = { pt: 'pt-BR', en: 'en', es: 'es', fr: 'fr', it: 'it', de: 'de' };
const NUM = { pt: 'pt-BR', en: 'en-US', es: 'es-ES', fr: 'fr-FR', it: 'it-IT', de: 'de-DE' };
const STORE = {
  pt: ['Baixar na', 'Disponível no', 'Em breve no'],
  en: ['Download on the', 'Get it on', 'Coming soon to'],
  es: ['Descárgalo en la', 'Disponible en', 'Pronto en'],
  fr: ['Télécharger dans l’', 'Disponible sur', 'Bientôt sur'],
  it: ['Scarica su', 'Disponibile su', 'Presto su'],
  de: ['Laden im', 'Jetzt bei', 'Bald bei'],
};

// Textos. O português fica no próprio HTML (é lido de lá ao carregar); aqui só o que não está no HTML.
const T = {
  pt: {
    title: 'Anatomify — aprenda anatomia jogando',
    desc: 'Flashcards de anatomia humana com XP, ofensiva e patentes. Mais de 2.500 estruturas em 8 sistemas do corpo. Grátis para começar no iPhone.',
    a3_live: 'Tem sim, no Google Play. No iPhone, o app está na App Store.',
  },
  en: {
    title: 'Anatomify — learn anatomy like a game',
    desc: 'Human anatomy flashcards with XP, streaks and ranks. More than 2,500 structures across 8 body systems. Free to start on iPhone.',
    rv_you_name: "You, after trying the app", rv_you: "“Simply the best anatomy app out there.”", rv_you_cta: "Try it free",
    rv_h: "Students love studying with Brainy", rv_sub: "What medical and health students say after swapping the textbook for Anatomify.",
    rv_augusto: "“The app makes anatomy way easier to understand and memorize, without that feeling of being lost in a mountain of content.”",
    rv_julia: "“The best way to study anatomy without depending only on textbooks and summaries, super efficient.”",
    rv_luiz: "“Anatomy was always tough for me, but this app turned my 5 into a 9.”",
    rv_arthur: "“Really well-made app, with great visuals and a smart way of turning anatomy into something easier to review.”",
    rv_raul: "“Perfect for health-field students. The gamification really helps keep consistency in studying.”",
    nav_how: 'How it works', nav_sys: 'Systems', nav_ranks: 'Ranks', nav_amb: 'Ambassadors', nav_faq: 'FAQ', nav_cta: 'Download', lang_label: 'Language',
    proof_rating: '4.7 on the App Store', proof_users: 'More than 1,800 students',
    hero_h1: 'Learn anatomy like a game.',
    hero_sub: 'Tap the structure, get the name right and earn XP. More than 2,500 structures across 8 body systems, from the skull to the nephron.',
    hero_free: 'Free to start, no card needed.', stk_streak: '7-day streak',
    manifesto: 'Made by medical students who have spent late nights memorizing anatomy plates. Anatomify turns the atlas into flashcards with XP, so the right name comes to mind during the exam.',
    how_h: 'How a session works',
    s1_t: 'Pick what to study', s1_d: 'Open the atlas and choose a system and a module. Or mix modules from different systems into one session.',
    s2_t: 'Point, pick or type', s2_d: 'Three flashcard modes on real anatomy plates: multiple choice, point to the structure on the image, or type its name.',
    s3_t: 'Earn XP for every right answer', s3_d: 'Every session turns into XP. With an active streak, your points get multiplied.',
    s4_t: 'Keep the flame alive', s4_d: 'Study every day to keep your streak. At 3, 7, 15 and 30 days in a row, the flame changes color.',
    s5_t: 'Go back to your mistakes', s5_d: 'The app saves every structure you got wrong. Review just those until the list is empty, and hit goals for extra XP.',
    sys_h: '8 body systems, one atlas',
    sys_sub: 'Start for free with general anatomy, the skull, the facial muscles and the nervous system. Anatomify+ unlocks everything else.',
    num1_l: 'structures to identify', num2_l: 'anatomy plates', num3_l: 'flashcard modes', num4_l: 'languages',
    tag_free: 'Free', tag_part: 'Skull free', tag_face: 'Face free', tag_ner: 'Overview free',
    sys_geral: 'General Anatomy', sys_geral_d: 'Anatomical foundations, terms, regions, and movements',
    sys_esq: 'Skeletal System', sys_esq_d: 'Bones and skeletal structures',
    sys_mus: 'Muscular System', sys_mus_d: 'Muscles, tendons and body movements',
    sys_ner: 'Nervous System', sys_ner_d: 'Brain, nerves and electrical impulses',
    sys_cir: 'Circulatory System', sys_cir_d: 'Heart, blood vessels and circulation',
    sys_res: 'Respiratory System', sys_res_d: 'Lungs and airways',
    sys_dig: 'Digestive System', sys_dig_d: 'Organs and structures of the digestive tract',
    sys_uri: 'Urinary System', sys_uri_d: 'Kidneys and urinary tract',
    rk_h: 'From Freshman to Anatomy Legend',
    rk_sub: 'Your XP raises your rank. There are 10 in total, and your group’s ranking shows who in your class is ahead.',
    rank_1: 'Freshman', rank_2: 'Monitor', rank_3: 'Clinical Academic', rank_4: 'Intern on Call', rank_5: 'General Physician', rank_6: 'Resident', rank_7: 'Specialist', rank_8: 'Doctor', rank_9: 'Chief Preceptor', rank_10: 'Anatomy Legend',
    str_h: 'Your streak changes color as the days add up',
    str_1: '1 day', str_1l: 'Beginner', str_3: '3 days', str_3l: 'On fire', str_7: '7 days', str_7l: 'Unstoppable', str_15: '15 days', str_15l: 'Legendary', str_30: '30 days', str_30l: 'Amazing',
    ft_h: 'Built for students with exams coming up',
    f1_t: 'A plan to exam day', f1_d: 'Tell Brainy when your exam is and get a study plan to get there.',
    f2_t: 'Groups with your class', f2_d: 'Create a group, invite classmates with a code and follow everyone’s XP in the ranking.',
    f3_t: 'Goals worth XP', f3_d: '10, 50 and 100 flashcards; 7- and 30-day streaks. Every goal you hit pays extra XP.',
    f4_t: 'Reminders from Brainy', f4_d: 'A nudge on your phone so you don’t lose today’s streak.',
    f5_t: 'In 6 languages', f5_d: 'Portuguese, English, Spanish, French, Italian and German, with every structure name translated.',
    f6_t: 'Your own mix', f6_d: 'Combine modules from different systems and review it all in one session the night before the exam.',
    faq_h: 'Frequently asked questions',
    q1: 'Is Anatomify free?', a1: 'Yes. You can download it and study general anatomy, the skull, the facial muscles and the nervous system for free, with XP, streaks, ranking and one group. Anatomify+ is the subscription that unlocks every system and unlimited groups.',
    q2: 'Who is the app for?', a2: 'Anyone studying human anatomy: medicine, nursing, physiotherapy, dentistry, biomedicine, physical education and other health courses.',
    q3: 'Is it on Android?', a3: 'The Android version is in its final round of testing and is coming soon to Google Play. On iPhone, the app is already on the App Store.', a3_live: 'Yes, on Google Play. On iPhone, it’s on the App Store.',
    q4: 'How do I cancel my subscription?', a4: 'Your subscription is managed by the store. On iPhone: Settings, tap your name, then Subscriptions. On Android: Google Play, Payments & subscriptions, Subscriptions. Deleting the app does not cancel the subscription.',
    q5: 'How do I delete my account?', a5: 'In the app, go to Profile and tap Delete account. Your data is deleted as described in the <a data-legal="privacy">Privacy Policy</a>.',
    q6: 'I forgot my password. Now what?', a6: 'On the sign-in screen, tap Forgot my password. You’ll get an email with a link to create a new one.',
    q7: 'Still need help?', a7: 'Write to <a href="mailto:hello@anatomify.app">hello@anatomify.app</a> or visit the <a data-legal="support">Support</a> page.',
    end_h: 'Start with the skull, for free.', end_d: 'Download Anatomify and finish your first session in a few minutes.',
    qr_l: 'Point your phone’s camera here to download',
    ft_privacy: 'Privacy', ft_terms: 'Terms', ft_support: 'Support', ft_copy: '© 2026 Anatomify. Made in Recife, Brazil.',
  },
  es: {
    title: 'Anatomify — aprende anatomía jugando',
    desc: 'Flashcards de anatomía humana con XP, rachas y rangos. Más de 2.500 estructuras en 8 sistemas del cuerpo. Gratis para empezar en iPhone.',
    rv_you_name: "Tú, después de probar la app", rv_you: "“Simplemente la mejor app de anatomía que existe.”", rv_you_cta: "Pruébala gratis",
    rv_h: "A quien estudia con Brainy le encanta", rv_sub: "Lo que dicen estudiantes de medicina y de la salud después de cambiar el libro por Anatomify.",
    rv_augusto: "“La app hace que la anatomía sea mucho más fácil de entender y memorizar, sin esa sensación de estar perdido en un montón de contenido.”",
    rv_julia: "“La mejor forma de estudiar anatomía sin depender solo de libros y resúmenes, muy eficiente.”",
    rv_luiz: "“La anatomía siempre fue difícil para mí, pero esta app logró transformar mi 5 en un 9.”",
    rv_arthur: "“App muy bien hecha, con un diseño bonito y una forma inteligente de convertir la anatomía en algo más fácil de repasar.”",
    rv_raul: "“Perfecto para estudiantes del área de la salud. La gamificación ayuda a mantener la constancia en los estudios.”",
    nav_how: 'Cómo funciona', nav_sys: 'Sistemas', nav_ranks: 'Rangos', nav_amb: 'Embajadores', nav_faq: 'Preguntas', nav_cta: 'Descargar', lang_label: 'Idioma',
    proof_rating: '4,7 en la App Store', proof_users: 'Más de 1.800 estudiantes',
    hero_h1: 'Aprende anatomía jugando.',
    hero_sub: 'Toca la estructura, acierta el nombre y gana XP. Más de 2.500 estructuras en 8 sistemas del cuerpo, del cráneo a la nefrona.',
    hero_free: 'Gratis para empezar, sin tarjeta.', stk_streak: 'Racha de 7 días',
    manifesto: 'Hecho por estudiantes de medicina que han pasado madrugadas memorizando láminas. Anatomify convierte el atlas en flashcards con XP, para que el nombre correcto aparezca a la hora del examen.',
    how_h: 'Cómo funciona una sesión',
    s1_t: 'Elige qué estudiar', s1_d: 'Abre el atlas y elige un sistema y un módulo. O mezcla módulos de sistemas distintos en una sola sesión.',
    s2_t: 'Señala, elige o escribe', s2_d: 'Tres modos de flashcard sobre láminas reales: opción múltiple, señalar la estructura en la imagen o escribir su nombre.',
    s3_t: 'Gana XP con cada acierto', s3_d: 'Cada sesión se convierte en XP. Con la racha activa, los puntos llegan multiplicados.',
    s4_t: 'No dejes que la llama se apague', s4_d: 'Estudia todos los días para mantener la racha. A los 3, 7, 15 y 30 días seguidos, la llama cambia de color.',
    s5_t: 'Vuelve a tus errores', s5_d: 'La app guarda cada estructura que fallaste. Repasa solo esas hasta vaciar la lista y cumple metas para ganar XP extra.',
    sys_h: '8 sistemas del cuerpo en un solo atlas',
    sys_sub: 'Empieza gratis con la anatomía general, el cráneo, los músculos de la cara y el sistema nervioso. Anatomify+ desbloquea todo lo demás.',
    num1_l: 'estructuras para identificar', num2_l: 'láminas anatómicas', num3_l: 'modos de flashcard', num4_l: 'idiomas',
    tag_free: 'Gratis', tag_part: 'Cráneo gratis', tag_face: 'Cara gratis', tag_ner: 'General gratis',
    sys_geral: 'Anatomía general', sys_geral_d: 'Fundamentos, términos, regiones y movimientos anatómicos',
    sys_esq: 'Sistema Esquelético', sys_esq_d: 'Huesos y estructuras del esqueleto',
    sys_mus: 'Sistema Muscular', sys_mus_d: 'Músculos, tendones y movimientos del cuerpo',
    sys_ner: 'Sistema Nervioso', sys_ner_d: 'Cerebro, nervios e impulsos eléctricos',
    sys_cir: 'Sistema Circulatorio', sys_cir_d: 'Corazón, vasos sanguíneos y circulación',
    sys_res: 'Sistema Respiratorio', sys_res_d: 'Pulmones y vías respiratorias',
    sys_dig: 'Sistema Digestivo', sys_dig_d: 'Órganos y estructuras del tracto digestivo',
    sys_uri: 'Sistema Urinario', sys_uri_d: 'Riñones y vías urinarias',
    rk_h: 'De Novato a Leyenda de Anatomía',
    rk_sub: 'Tu XP sube tu rango. Hay 10 en total, y en el ranking de tu grupo ves quién de la clase va adelante.',
    rank_1: 'Novato', rank_2: 'Monitor', rank_3: 'Académico Clínico', rank_4: 'Interno de Guardia', rank_5: 'Médico General', rank_6: 'Residente', rank_7: 'Especialista', rank_8: 'Doctor', rank_9: 'Preceptor Jefe', rank_10: 'Leyenda de Anatomía',
    str_h: 'La racha cambia de color con los días seguidos',
    str_1: '1 día', str_1l: 'Principiante', str_3: '3 días', str_3l: 'En llamas', str_7: '7 días', str_7l: 'Imparable', str_15: '15 días', str_15l: 'Legendario', str_30: '30 días', str_30l: 'Increíble',
    ft_h: 'Hecho para la rutina de quien tiene examen',
    f1_t: 'Un plan hasta el examen', f1_d: 'Dile a Brainy cuándo es tu examen y recibe un plan de estudio para llegar preparado.',
    f2_t: 'Grupos con tu clase', f2_d: 'Crea un grupo, invita a tus compañeros con un código y sigue el XP de cada uno en el ranking.',
    f3_t: 'Metas que valen XP', f3_d: '10, 50 y 100 flashcards; rachas de 7 y 30 días. Cada meta cumplida da XP extra.',
    f4_t: 'Recordatorios de Brainy', f4_d: 'Un aviso en el móvil para que no pierdas la racha del día.',
    f5_t: 'En 6 idiomas', f5_d: 'Portugués, inglés, español, francés, italiano y alemán, con el nombre de cada estructura traducido.',
    f6_t: 'Tu propia mezcla', f6_d: 'Junta módulos de distintos sistemas y repásalo todo en una sola sesión, la víspera del examen.',
    faq_h: 'Preguntas frecuentes',
    q1: '¿Anatomify es gratis?', a1: 'Sí. Puedes descargarlo y estudiar gratis la anatomía general, el cráneo, los músculos de la cara y el sistema nervioso, con XP, racha, ranking y un grupo. Anatomify+ es la suscripción que desbloquea todos los sistemas y grupos ilimitados.',
    q2: '¿Para quién es la app?', a2: 'Para quien estudia anatomía humana: medicina, enfermería, fisioterapia, odontología, biomedicina, educación física y otras carreras de la salud.',
    q3: '¿Está para Android?', a3: 'La versión para Android está en la recta final de pruebas y llega pronto a Google Play. En iPhone, la app ya está en la App Store.', a3_live: 'Sí, en Google Play. En iPhone, está en la App Store.',
    q4: '¿Cómo cancelo la suscripción?', a4: 'La suscripción la gestiona la tienda. En iPhone: Ajustes, toca tu nombre y luego Suscripciones. En Android: Google Play, Pagos y suscripciones, Suscripciones. Borrar la app no cancela la suscripción.',
    q5: '¿Cómo elimino mi cuenta?', a5: 'En la app, ve a Perfil y toca Eliminar cuenta. Tus datos se eliminan como explica la <a data-legal="privacy">Política de Privacidad</a>.',
    q6: 'Olvidé mi contraseña. ¿Y ahora?', a6: 'En la pantalla de inicio de sesión, toca Olvidé mi contraseña. Recibirás un correo con un enlace para crear una nueva.',
    q7: '¿Aún necesitas ayuda?', a7: 'Escribe a <a href="mailto:hello@anatomify.app">hello@anatomify.app</a> o visita la página de <a data-legal="support">Soporte</a>.',
    end_h: 'Empieza por el cráneo, gratis.', end_d: 'Descarga Anatomify y haz tu primera sesión en pocos minutos.',
    qr_l: 'Apunta la cámara del móvil para descargar',
    ft_privacy: 'Privacidad', ft_terms: 'Términos', ft_support: 'Soporte', ft_copy: '© 2026 Anatomify. Hecho en Recife, Brasil.',
  },
  fr: {
    title: 'Anatomify — apprends l’anatomie en jouant',
    desc: 'Flashcards d’anatomie humaine avec XP, séries et grades. Plus de 2 500 structures dans 8 systèmes du corps. Gratuit pour commencer sur iPhone.',
    rv_you_name: "Toi, après avoir testé l’app", rv_you: "“Tout simplement la meilleure app d’anatomie qui existe.”", rv_you_cta: "Essayer gratuitement",
    rv_h: "Ceux qui révisent avec Brainy adorent", rv_sub: "Ce que disent des étudiants en médecine et en santé après avoir troqué le manuel contre Anatomify.",
    rv_augusto: "“L'app rend l'anatomie beaucoup plus facile à comprendre et mémoriser, sans cette sensation d'être perdu dans une montagne de contenu.”",
    rv_julia: "“La meilleure façon d'étudier l'anatomie sans dépendre uniquement des livres et résumés, très efficace.”",
    rv_luiz: "“L'anatomie a toujours été difficile pour moi, mais cette app a transformé mon 5 en 9.”",
    rv_arthur: "“App vraiment bien faite, avec un beau visuel et une façon intelligente de transformer l'anatomie en quelque chose de plus facile à réviser.”",
    rv_raul: "“Parfait pour les étudiants du domaine de la santé. La gamification aide à maintenir la régularité dans les études.”",
    nav_how: 'Comment ça marche', nav_sys: 'Systèmes', nav_ranks: 'Grades', nav_amb: 'Ambassadeurs', nav_faq: 'FAQ', nav_cta: 'Télécharger', lang_label: 'Langue',
    proof_rating: '4,7 sur l’App Store', proof_users: 'Plus de 1 800 étudiants',
    hero_h1: 'Apprends l’anatomie en jouant.',
    hero_sub: 'Touche la structure, trouve le bon nom et gagne de l’XP. Plus de 2 500 structures dans 8 systèmes du corps, du crâne au néphron.',
    hero_free: 'Gratuit pour commencer, sans carte bancaire.', stk_streak: 'Série de 7 jours',
    manifesto: 'Créé par des étudiants en médecine qui ont passé des nuits à mémoriser des planches. Anatomify transforme l’atlas en flashcards avec XP, pour que le bon nom te revienne le jour de l’examen.',
    how_h: 'Comment se passe une session',
    s1_t: 'Choisis quoi réviser', s1_d: 'Ouvre l’atlas, choisis un système et un module. Ou mélange des modules de systèmes différents dans une seule session.',
    s2_t: 'Pointe, choisis ou écris', s2_d: 'Trois modes de flashcards sur de vraies planches : choix multiple, pointer la structure sur l’image ou écrire son nom.',
    s3_t: 'De l’XP à chaque bonne réponse', s3_d: 'Chaque session se transforme en XP. Avec une série active, tes points sont multipliés.',
    s4_t: 'Garde la flamme allumée', s4_d: 'Révise chaque jour pour garder ta série. À 3, 7, 15 et 30 jours d’affilée, la flamme change de couleur.',
    s5_t: 'Reviens sur tes erreurs', s5_d: 'L’app garde chaque structure ratée. Révise seulement celles-là jusqu’à vider la liste, et atteins des objectifs pour gagner de l’XP en plus.',
    sys_h: '8 systèmes du corps, un seul atlas',
    sys_sub: 'Commence gratuitement avec l’anatomie générale, le crâne, les muscles du visage et le système nerveux. Anatomify+ débloque tout le reste.',
    num1_l: 'structures à identifier', num2_l: 'planches anatomiques', num3_l: 'modes de flashcards', num4_l: 'langues',
    tag_free: 'Gratuit', tag_part: 'Crâne gratuit', tag_face: 'Visage gratuit', tag_ner: 'Général gratuit',
    sys_geral: 'Anatomie générale', sys_geral_d: 'Fondements, termes, régions et mouvements anatomiques',
    sys_esq: 'Système Squelettique', sys_esq_d: 'Os et structures du squelette',
    sys_mus: 'Système Musculaire', sys_mus_d: 'Muscles, tendons et mouvements du corps',
    sys_ner: 'Système Nerveux', sys_ner_d: 'Cerveau, nerfs et impulsions électriques',
    sys_cir: 'Système Circulatoire', sys_cir_d: 'Cœur, vaisseaux sanguins et circulation',
    sys_res: 'Système Respiratoire', sys_res_d: 'Poumons et voies respiratoires',
    sys_dig: 'Système Digestif', sys_dig_d: 'Organes et structures du tube digestif',
    sys_uri: 'Système Urinaire', sys_uri_d: 'Reins et voies urinaires',
    rk_h: 'De Débutant à Légende de l’Anatomie',
    rk_sub: 'Ton XP fait monter ton grade. Il y en a 10, et le classement de ton groupe montre qui mène dans ta promo.',
    rank_1: 'Débutant', rank_2: 'Moniteur', rank_3: 'Académicien Clinique', rank_4: 'Interne', rank_5: 'Médecin Généraliste', rank_6: 'Résident', rank_7: 'Spécialiste', rank_8: 'Docteur', rank_9: 'Précepteur en Chef', rank_10: 'Légende de l’Anatomie',
    str_h: 'Ta série change de couleur au fil des jours',
    str_1: '1 jour', str_1l: 'Débutant', str_3: '3 jours', str_3l: 'En feu', str_7: '7 jours', str_7l: 'Inarrêtable', str_15: '15 jours', str_15l: 'Légendaire', str_30: '30 jours', str_30l: 'Incroyable',
    ft_h: 'Pensé pour le quotidien de ceux qui ont un examen',
    f1_t: 'Un plan jusqu’à l’examen', f1_d: 'Dis à Brainy quand a lieu ton examen et reçois un plan de révision pour y arriver.',
    f2_t: 'Des groupes avec ta promo', f2_d: 'Crée un groupe, invite tes camarades avec un code et suis l’XP de chacun dans le classement.',
    f3_t: 'Des objectifs qui rapportent de l’XP', f3_d: '10, 50 et 100 flashcards ; séries de 7 et 30 jours. Chaque objectif atteint rapporte de l’XP en plus.',
    f4_t: 'Les rappels de Brainy', f4_d: 'Une notification pour ne pas perdre la série du jour.',
    f5_t: 'En 6 langues', f5_d: 'Portugais, anglais, espagnol, français, italien et allemand, avec le nom de chaque structure traduit.',
    f6_t: 'Ton propre mélange', f6_d: 'Combine des modules de systèmes différents et révise tout en une seule session, la veille de l’examen.',
    faq_h: 'Questions fréquentes',
    q1: 'Anatomify est-il gratuit ?', a1: 'Oui. Tu peux le télécharger et réviser gratuitement l’anatomie générale, le crâne, les muscles du visage et le système nerveux, avec XP, série, classement et un groupe. Anatomify+ est l’abonnement qui débloque tous les systèmes et des groupes illimités.',
    q2: 'À qui s’adresse l’app ?', a2: 'À tous ceux qui étudient l’anatomie humaine : médecine, soins infirmiers, kinésithérapie, dentaire, biomédecine, STAPS et autres formations de santé.',
    q3: 'Est-elle disponible sur Android ?', a3: 'La version Android est en dernière phase de test et arrive bientôt sur Google Play. Sur iPhone, l’app est déjà sur l’App Store.', a3_live: 'Oui, sur Google Play. Sur iPhone, sur l’App Store.',
    q4: 'Comment annuler mon abonnement ?', a4: 'L’abonnement est géré par la boutique. Sur iPhone : Réglages, touche ton nom, puis Abonnements. Sur Android : Google Play, Paiements et abonnements, Abonnements. Supprimer l’app n’annule pas l’abonnement.',
    q5: 'Comment supprimer mon compte ?', a5: 'Dans l’app, va dans Profil et touche Supprimer le compte. Tes données sont supprimées comme l’explique la <a data-legal="privacy">Politique de confidentialité</a>.',
    q6: 'J’ai oublié mon mot de passe. Que faire ?', a6: 'Sur l’écran de connexion, touche Mot de passe oublié. Tu recevras un e-mail avec un lien pour en créer un nouveau.',
    q7: 'Besoin d’aide ?', a7: 'Écris à <a href="mailto:hello@anatomify.app">hello@anatomify.app</a> ou consulte la page <a data-legal="support">Assistance</a>.',
    end_h: 'Commence par le crâne, gratuitement.', end_d: 'Télécharge Anatomify et fais ta première session en quelques minutes.',
    qr_l: 'Scanne avec l’appareil photo de ton téléphone pour télécharger',
    ft_privacy: 'Confidentialité', ft_terms: 'Conditions', ft_support: 'Assistance', ft_copy: '© 2026 Anatomify. Fait à Recife, au Brésil.',
  },
  it: {
    title: 'Anatomify — impara l’anatomia giocando',
    desc: 'Flashcard di anatomia umana con XP, serie e gradi. Oltre 2.500 strutture in 8 sistemi del corpo. Gratis per iniziare su iPhone.',
    rv_you_name: "Tu, dopo aver provato l’app", rv_you: "“Semplicemente la migliore app di anatomia che esista.”", rv_you_cta: "Provala gratis",
    rv_h: "Chi studia con Brainy lo adora", rv_sub: "Cosa dicono studenti di medicina e dell’area sanitaria dopo aver cambiato il libro con Anatomify.",
    rv_augusto: "“L'app rende l'anatomia molto più facile da capire e memorizzare, senza quella sensazione di essere perso in una montagna di contenuti.”",
    rv_julia: "“Il modo migliore per studiare anatomia senza dipendere solo da libri e riassunti, molto efficiente.”",
    rv_luiz: "“L'anatomia è sempre stata difficile per me, ma questa app ha trasformato il mio 5 in un 9.”",
    rv_arthur: "“App fatta molto bene, con un bel design e un modo intelligente di trasformare l'anatomia in qualcosa più facile da rivedere.”",
    rv_raul: "“Perfetto per studenti dell'area sanitaria. La gamification aiuta a mantenere la costanza negli studi.”",
    nav_how: 'Come funziona', nav_sys: 'Sistemi', nav_ranks: 'Gradi', nav_amb: 'Ambasciatori', nav_faq: 'FAQ', nav_cta: 'Scarica', lang_label: 'Lingua',
    proof_rating: '4,7 sull’App Store', proof_users: 'Più di 1.800 studenti',
    hero_h1: 'Impara l’anatomia giocando.',
    hero_sub: 'Tocca la struttura, indovina il nome e guadagna XP. Oltre 2.500 strutture in 8 sistemi del corpo, dal cranio al nefrone.',
    hero_free: 'Gratis per iniziare, senza carta.', stk_streak: 'Serie di 7 giorni',
    manifesto: 'Creato da studenti di medicina che hanno passato nottate a memorizzare tavole. Anatomify trasforma l’atlante in flashcard con XP, perché il nome giusto ti venga in mente all’esame.',
    how_h: 'Come funziona una sessione',
    s1_t: 'Scegli cosa studiare', s1_d: 'Apri l’atlante, scegli un sistema e un modulo. Oppure mescola moduli di sistemi diversi in un’unica sessione.',
    s2_t: 'Indica, scegli o scrivi', s2_d: 'Tre modalità di flashcard su tavole vere: scelta multipla, indica la struttura sull’immagine o scrivi il suo nome.',
    s3_t: 'XP a ogni risposta giusta', s3_d: 'Ogni sessione diventa XP. Con la serie attiva, i punti arrivano moltiplicati.',
    s4_t: 'Non lasciare spegnere la fiamma', s4_d: 'Studia ogni giorno per mantenere la serie. A 3, 7, 15 e 30 giorni di fila, la fiamma cambia colore.',
    s5_t: 'Torna sui tuoi errori', s5_d: 'L’app salva ogni struttura sbagliata. Ripassa solo quelle fino a svuotare la lista e raggiungi obiettivi per XP extra.',
    sys_h: '8 sistemi del corpo, un solo atlante',
    sys_sub: 'Inizia gratis con l’anatomia generale, il cranio, i muscoli del viso e il sistema nervoso. Anatomify+ sblocca tutto il resto.',
    num1_l: 'strutture da riconoscere', num2_l: 'tavole anatomiche', num3_l: 'modalità di flashcard', num4_l: 'lingue',
    tag_free: 'Gratis', tag_part: 'Cranio gratis', tag_face: 'Viso gratis', tag_ner: 'Generale gratis',
    sys_geral: 'Anatomia generale', sys_geral_d: 'Fondamenti, termini, regioni e movimenti anatomici',
    sys_esq: 'Sistema Scheletrico', sys_esq_d: 'Ossa e strutture dello scheletro',
    sys_mus: 'Sistema Muscolare', sys_mus_d: 'Muscoli, tendini e movimenti del corpo',
    sys_ner: 'Sistema Nervoso', sys_ner_d: 'Cervello, nervi e impulsi elettrici',
    sys_cir: 'Sistema Circolatorio', sys_cir_d: 'Cuore, vasi sanguigni e circolazione',
    sys_res: 'Sistema Respiratorio', sys_res_d: 'Polmoni e vie respiratorie',
    sys_dig: 'Sistema Digerente', sys_dig_d: 'Organi e strutture del tratto digerente',
    sys_uri: 'Sistema Urinario', sys_uri_d: 'Reni e vie urinarie',
    rk_h: 'Da Matricola a Leggenda dell’Anatomia',
    rk_sub: 'Il tuo XP fa salire il tuo grado. Sono 10 in tutto, e nella classifica del tuo gruppo vedi chi del corso è in testa.',
    rank_1: 'Matricola', rank_2: 'Monitor', rank_3: 'Accademico Clinico', rank_4: 'Interno', rank_5: 'Medico Generalista', rank_6: 'Specializzando', rank_7: 'Specialista', rank_8: 'Dottore', rank_9: 'Precettore Capo', rank_10: 'Leggenda dell’Anatomia',
    str_h: 'La serie cambia colore con i giorni consecutivi',
    str_1: '1 giorno', str_1l: 'Principiante', str_3: '3 giorni', str_3l: 'In fiamme', str_7: '7 giorni', str_7l: 'Inarrestabile', str_15: '15 giorni', str_15l: 'Leggendario', str_30: '30 giorni', str_30l: 'Incredibile',
    ft_h: 'Pensato per la routine di chi ha un esame',
    f1_t: 'Un piano fino all’esame', f1_d: 'Di’ a Brainy quando hai l’esame e ricevi un piano di studio per arrivarci.',
    f2_t: 'Gruppi con il tuo corso', f2_d: 'Crea un gruppo, invita i compagni con un codice e segui l’XP di ognuno in classifica.',
    f3_t: 'Obiettivi che valgono XP', f3_d: '10, 50 e 100 flashcard; serie di 7 e 30 giorni. Ogni obiettivo raggiunto vale XP extra.',
    f4_t: 'I promemoria di Brainy', f4_d: 'Un avviso sul telefono per non perdere la serie del giorno.',
    f5_t: 'In 6 lingue', f5_d: 'Portoghese, inglese, spagnolo, francese, italiano e tedesco, con il nome di ogni struttura tradotto.',
    f6_t: 'Il tuo mix', f6_d: 'Unisci moduli di sistemi diversi e ripassa tutto in un’unica sessione, la sera prima dell’esame.',
    faq_h: 'Domande frequenti',
    q1: 'Anatomify è gratis?', a1: 'Sì. Puoi scaricarlo e studiare gratis l’anatomia generale, il cranio, i muscoli del viso e il sistema nervoso, con XP, serie, classifica e un gruppo. Anatomify+ è l’abbonamento che sblocca tutti i sistemi e gruppi illimitati.',
    q2: 'A chi è rivolta l’app?', a2: 'A chi studia anatomia umana: medicina, infermieristica, fisioterapia, odontoiatria, biotecnologie mediche, scienze motorie e altri corsi dell’area sanitaria.',
    q3: 'È disponibile su Android?', a3: 'La versione Android è nella fase finale di test e arriva presto su Google Play. Su iPhone, l’app è già sull’App Store.', a3_live: 'Sì, su Google Play. Su iPhone, sull’App Store.',
    q4: 'Come annullo l’abbonamento?', a4: 'L’abbonamento è gestito dallo store. Su iPhone: Impostazioni, tocca il tuo nome e poi Abbonamenti. Su Android: Google Play, Pagamenti e abbonamenti, Abbonamenti. Eliminare l’app non annulla l’abbonamento.',
    q5: 'Come elimino il mio account?', a5: 'Nell’app, vai su Profilo e tocca Elimina account. I tuoi dati vengono eliminati come spiega l’<a data-legal="privacy">Informativa sulla privacy</a>.',
    q6: 'Ho dimenticato la password. E ora?', a6: 'Nella schermata di accesso, tocca Ho dimenticato la password. Riceverai un’email con un link per crearne una nuova.',
    q7: 'Serve ancora aiuto?', a7: 'Scrivi a <a href="mailto:hello@anatomify.app">hello@anatomify.app</a> o visita la pagina <a data-legal="support">Assistenza</a>.',
    end_h: 'Inizia dal cranio, gratis.', end_d: 'Scarica Anatomify e completa la tua prima sessione in pochi minuti.',
    qr_l: 'Inquadra con la fotocamera del telefono per scaricare',
    ft_privacy: 'Privacy', ft_terms: 'Termini', ft_support: 'Assistenza', ft_copy: '© 2026 Anatomify. Fatto a Recife, in Brasile.',
  },
  de: {
    title: 'Anatomify — Anatomie spielerisch lernen',
    desc: 'Anatomie-Karteikarten mit XP, Serien und Rängen. Über 2.500 Strukturen in 8 Körpersystemen. Kostenlos starten auf dem iPhone.',
    rv_you_name: "Du, nachdem du die App getestet hast", rv_you: "“Einfach die beste Anatomie-App, die es gibt.”", rv_you_cta: "Kostenlos testen",
    rv_h: "Wer mit Brainy lernt, ist begeistert", rv_sub: "Was Medizin- und Gesundheitsstudierende sagen, seit sie das Lehrbuch gegen Anatomify getauscht haben.",
    rv_augusto: "“Die App macht Anatomie viel einfacher zu verstehen und zu merken, ohne dieses Gefühl, in einem Berg von Inhalten verloren zu sein.”",
    rv_julia: "“Der beste Weg, Anatomie zu lernen ohne nur auf Bücher und Zusammenfassungen angewiesen zu sein, sehr effizient.”",
    rv_luiz: "“Anatomie war immer schwer für mich, aber diese App hat meine 5 in eine 9 verwandelt.”",
    rv_arthur: "“Sehr gut gemachte App, mit schönem Design und einer cleveren Art, Anatomie in etwas einfacher Wiederholbares zu verwandeln.”",
    rv_raul: "“Perfekt für Studenten im Gesundheitsbereich. Die Gamification hilft, die Konstanz im Lernen zu halten.”",
    nav_how: 'So funktioniert’s', nav_sys: 'Systeme', nav_ranks: 'Ränge', nav_amb: 'Botschafter', nav_faq: 'FAQ', nav_cta: 'Laden', lang_label: 'Sprache',
    proof_rating: '4,7 im App Store', proof_users: 'Mehr als 1.800 Studierende',
    hero_h1: 'Lerne Anatomie spielerisch.',
    hero_sub: 'Tippe auf die Struktur, nenne den richtigen Namen und sammle XP. Über 2.500 Strukturen in 8 Körpersystemen, vom Schädel bis zum Nephron.',
    hero_free: 'Kostenlos starten, ohne Kreditkarte.', stk_streak: '7-Tage-Serie',
    manifesto: 'Entwickelt von Medizinstudierenden, die nächtelang Anatomietafeln auswendig gelernt haben. Anatomify macht aus dem Atlas Karteikarten mit XP, damit dir in der Prüfung der richtige Name einfällt.',
    how_h: 'So läuft eine Lerneinheit',
    s1_t: 'Wähle, was du lernst', s1_d: 'Öffne den Atlas und wähle ein System und ein Modul. Oder kombiniere Module aus verschiedenen Systemen in einer Einheit.',
    s2_t: 'Zeigen, wählen oder tippen', s2_d: 'Drei Karteikarten-Modi auf echten Anatomietafeln: Multiple Choice, die Struktur im Bild zeigen oder ihren Namen eintippen.',
    s3_t: 'XP für jede richtige Antwort', s3_d: 'Jede Einheit wird zu XP. Mit aktiver Serie werden deine Punkte multipliziert.',
    s4_t: 'Lass die Flamme nicht ausgehen', s4_d: 'Lerne jeden Tag, um deine Serie zu halten. Nach 3, 7, 15 und 30 Tagen am Stück wechselt die Flamme die Farbe.',
    s5_t: 'Wiederhole deine Fehler', s5_d: 'Die App merkt sich jede Struktur, die du falsch hattest. Wiederhole nur diese, bis die Liste leer ist, und erreiche Ziele für Extra-XP.',
    sys_h: '8 Körpersysteme in einem Atlas',
    sys_sub: 'Starte kostenlos mit allgemeiner Anatomie, dem Schädel, der Gesichtsmuskulatur und dem Nervensystem. Anatomify+ schaltet alles andere frei.',
    num1_l: 'Strukturen zum Erkennen', num2_l: 'Anatomietafeln', num3_l: 'Karteikarten-Modi', num4_l: 'Sprachen',
    tag_free: 'Kostenlos', tag_part: 'Schädel gratis', tag_face: 'Gesicht gratis', tag_ner: 'Übersicht gratis',
    sys_geral: 'Allgemeine Anatomie', sys_geral_d: 'Anatomische Grundlagen, Begriffe, Regionen und Bewegungen',
    sys_esq: 'Skelettsystem', sys_esq_d: 'Knochen und Skelettstrukturen',
    sys_mus: 'Muskelsystem', sys_mus_d: 'Muskeln, Sehnen und Körperbewegungen',
    sys_ner: 'Nervensystem', sys_ner_d: 'Gehirn, Nerven und elektrische Impulse',
    sys_cir: 'Kreislaufsystem', sys_cir_d: 'Herz, Blutgefäße und Kreislauf',
    sys_res: 'Atmungssystem', sys_res_d: 'Lunge und Atemwege',
    sys_dig: 'Verdauungssystem', sys_dig_d: 'Organe und Strukturen des Verdauungstrakts',
    sys_uri: 'Harnsystem', sys_uri_d: 'Nieren und Harnwege',
    rk_h: 'Vom Anfänger zur Anatomie-Legende',
    rk_sub: 'Dein XP bringt dich im Rang nach oben. Es gibt 10 Ränge, und im Ranking deiner Gruppe siehst du, wer aus deinem Kurs vorne liegt.',
    rank_1: 'Anfänger', rank_2: 'Monitor', rank_3: 'Klinischer Akademiker', rank_4: 'Innerer Dienst', rank_5: 'Allgemeinmediziner', rank_6: 'Assistenzarzt', rank_7: 'Facharzt', rank_8: 'Doktor', rank_9: 'Oberarzt', rank_10: 'Anatomie-Legende',
    str_h: 'Die Serie wechselt die Farbe, je länger du dranbleibst',
    str_1: '1 Tag', str_1l: 'Anfänger', str_3: '3 Tage', str_3l: 'In Flammen', str_7: '7 Tage', str_7l: 'Unaufhaltbar', str_15: '15 Tage', str_15l: 'Legendär', str_30: '30 Tage', str_30l: 'Unglaublich',
    ft_h: 'Gemacht für alle, die bald Prüfung haben',
    f1_t: 'Ein Plan bis zur Prüfung', f1_d: 'Sag Brainy, wann deine Prüfung ist, und bekomme einen Lernplan bis dahin.',
    f2_t: 'Gruppen mit deinem Kurs', f2_d: 'Erstelle eine Gruppe, lade Kommilitonen per Code ein und verfolge das XP aller im Ranking.',
    f3_t: 'Ziele, die XP bringen', f3_d: '10, 50 und 100 Karteikarten; 7 und 30 Tage Serie. Jedes erreichte Ziel bringt Extra-XP.',
    f4_t: 'Erinnerungen von Brainy', f4_d: 'Eine Benachrichtigung, damit deine Serie heute nicht reißt.',
    f5_t: 'In 6 Sprachen', f5_d: 'Portugiesisch, Englisch, Spanisch, Französisch, Italienisch und Deutsch, mit übersetztem Namen jeder Struktur.',
    f6_t: 'Dein eigener Mix', f6_d: 'Kombiniere Module aus verschiedenen Systemen und wiederhole alles in einer Einheit, am Abend vor der Prüfung.',
    faq_h: 'Häufige Fragen',
    q1: 'Ist Anatomify kostenlos?', a1: 'Ja. Du kannst die App herunterladen und allgemeine Anatomie, den Schädel, die Gesichtsmuskulatur und das Nervensystem kostenlos lernen, mit XP, Serie, Ranking und einer Gruppe. Anatomify+ ist das Abo, das alle Systeme und unbegrenzte Gruppen freischaltet.',
    q2: 'Für wen ist die App?', a2: 'Für alle, die menschliche Anatomie lernen: Medizin, Pflege, Physiotherapie, Zahnmedizin, Biomedizin, Sport und andere Gesundheitsstudiengänge.',
    q3: 'Gibt es die App für Android?', a3: 'Die Android-Version ist in der letzten Testphase und kommt bald zu Google Play. Für das iPhone ist die App bereits im App Store.', a3_live: 'Ja, bei Google Play. Für das iPhone im App Store.',
    q4: 'Wie kündige ich mein Abo?', a4: 'Das Abo wird über den Store verwaltet. Auf dem iPhone: Einstellungen, tippe auf deinen Namen und dann auf Abonnements. Auf Android: Google Play, Zahlungen und Abos, Abos. Das Löschen der App kündigt das Abo nicht.',
    q5: 'Wie lösche ich mein Konto?', a5: 'Gehe in der App zu Profil und tippe auf Konto löschen. Deine Daten werden gelöscht, wie in der <a data-legal="privacy">Datenschutzerklärung</a> beschrieben.',
    q6: 'Passwort vergessen. Was nun?', a6: 'Tippe auf dem Anmeldebildschirm auf Passwort vergessen. Du bekommst eine E-Mail mit einem Link, um ein neues zu erstellen.',
    q7: 'Brauchst du noch Hilfe?', a7: 'Schreib an <a href="mailto:hello@anatomify.app">hello@anatomify.app</a> oder besuche die <a data-legal="support">Support</a>-Seite.',
    end_h: 'Fang mit dem Schädel an, kostenlos.', end_d: 'Lade Anatomify herunter und schließe deine erste Lerneinheit in wenigen Minuten ab.',
    qr_l: 'Scanne mit der Handykamera, um die App zu laden',
    ft_privacy: 'Datenschutz', ft_terms: 'Bedingungen', ft_support: 'Support', ft_copy: '© 2026 Anatomify. Gemacht in Recife, Brasilien.',
  },
};

// Seção de embaixadores e formulário de inscrição (o português está no HTML).
const AMB = {
  en: {
    foot_amb: 'Ambassador area', amb_h: 'Make health content? Become an Anatomify ambassador.',
    amb_sub: 'For health students and creators who want to recommend the app to their audience.',
    amb_p1: 'Anatomify+ free during the program', amb_p2: 'A code of your own, with 10% off the annual plan for your audience',
    amb_p3: 'A payment for every annual subscription activated with your code', amb_p4: 'No minimum posts and no exclusivity',
    amb_p5: 'A dashboard to follow your referrals month by month', amb_cta: 'Become an ambassador', amb_login: "I'm already an ambassador",
    amb_note: 'Questions? Send us a message on Instagram', close: 'Close',
    f_lead: "Tell us a bit about yourself. We read every application and reply by the email or Instagram you leave here.",
    f_name: 'Full name', f_email: 'Email', f_course: 'Course', f_uni: 'University <small>(optional)</small>',
    f_sem: 'Semester <small>(optional)</small>', f_fol: 'Instagram followers <small>(optional)</small>',
    f_phone: 'Phone number <small>(optional)</small>', f_tt: 'TikTok <small>(optional)</small>',
    f_msg: 'Why do you want to be an ambassador? <small>(optional)</small>',
    f_priv: 'We only use this data to review your application and contact you. See our', f_priv_link: 'Privacy Policy',
    f_send: 'Send application', f_done_h: 'Application sent!',
    f_done: "Thank you! We'll read it carefully and reply by the email or Instagram you gave us.",
    f_pick: 'Select', f_grad: 'Already graduated', fo1: 'Up to 1k', fo2: '1k to 5k', fo3: '5k to 10k', fo4: '10k to 50k', fo5: '50k to 100k', fo6: 'More than 100k',
    f_ig_ph: 'yourprofile', f_course_ph: 'Medicine', f_uni_ph: 'Your university', f_phone_ph: '+1 555 123 4567',
    courses: ['Medicine', 'Nursing', 'Physiotherapy', 'Dentistry', 'Biomedicine', 'Physical Education', 'Nutrition', 'Pharmacy'],
    e_fill: 'Please fill in: ', e_name: 'name', e_email: 'a valid email', e_course: 'course', sending: 'Sending…',
    e_rate: 'We received several applications from here in a short time. Try again in a moment or <a href="%M">send it by email</a>.',
    e_fail: 'We couldn’t send it right now. Try again or <a href="%M">send it by email</a> to hello@anatomify.app.',
    e_net: 'No connection to the server. Try again or <a href="%M">send it by email</a> to hello@anatomify.app.',
  },
  es: {
    foot_amb: 'Área de embajadores', amb_h: '¿Creas contenido de salud? Sé embajador de Anatomify.',
    amb_sub: 'Para estudiantes y creadores del área de la salud que quieren recomendar la app a quienes los siguen.',
    amb_p1: 'Anatomify+ gratis durante el programa', amb_p2: 'Un código solo tuyo, con 10% de descuento en el plan anual para tu público',
    amb_p3: 'Un pago por cada suscripción anual activada con tu código', amb_p4: 'Sin mínimo de publicaciones y sin exclusividad',
    amb_p5: 'Un panel para seguir tus recomendaciones mes a mes', amb_cta: 'Quiero ser embajador', amb_login: 'Ya soy embajador',
    amb_note: '¿Dudas? Escríbenos por Instagram', close: 'Cerrar',
    f_lead: 'Cuéntanos un poco sobre ti. Leemos cada solicitud y respondemos por el correo o Instagram que dejes aquí.',
    f_name: 'Nombre completo', f_email: 'Correo electrónico', f_course: 'Carrera', f_uni: 'Universidad <small>(opcional)</small>',
    f_sem: 'Semestre <small>(opcional)</small>', f_fol: 'Seguidores en Instagram <small>(opcional)</small>',
    f_phone: 'Número de teléfono <small>(opcional)</small>', f_tt: 'TikTok <small>(opcional)</small>',
    f_msg: '¿Por qué quieres ser embajador? <small>(opcional)</small>',
    f_priv: 'Usamos estos datos solo para evaluar tu solicitud y contactarte. Consulta la', f_priv_link: 'Política de Privacidad',
    f_send: 'Enviar solicitud', f_done_h: '¡Solicitud enviada!',
    f_done: '¡Gracias! La leeremos con atención y te responderemos por el correo o Instagram que indicaste.',
    f_pick: 'Selecciona', f_grad: 'Ya me gradué', fo1: 'Hasta 1 mil', fo2: '1 a 5 mil', fo3: '5 a 10 mil', fo4: '10 a 50 mil', fo5: '50 a 100 mil', fo6: 'Más de 100 mil',
    f_ig_ph: 'tuperfil', f_course_ph: 'Medicina', f_uni_ph: 'Tu universidad', f_phone_ph: '+34 600 000 000',
    courses: ['Medicina', 'Enfermería', 'Fisioterapia', 'Odontología', 'Biomedicina', 'Educación Física', 'Nutrición', 'Farmacia'],
    e_fill: 'Completa: ', e_name: 'nombre', e_email: 'un correo válido', e_course: 'carrera', sending: 'Enviando…',
    e_rate: 'Recibimos varias solicitudes desde aquí en poco tiempo. Inténtalo de nuevo en un momento o <a href="%M">envíala por correo</a>.',
    e_fail: 'No pudimos enviarla ahora. Inténtalo de nuevo o <a href="%M">envíala por correo</a> a hello@anatomify.app.',
    e_net: 'Sin conexión con el servidor. Inténtalo de nuevo o <a href="%M">envíala por correo</a> a hello@anatomify.app.',
  },
  fr: {
    foot_amb: 'Espace ambassadeur', amb_h: 'Vous créez du contenu santé ? Devenez ambassadeur Anatomify.',
    amb_sub: 'Pour les étudiants et créateurs du domaine de la santé qui veulent recommander l’app à leur communauté.',
    amb_p1: 'Anatomify+ gratuit pendant le programme', amb_p2: 'Un code rien qu’à vous, avec 10 % de réduction sur l’abonnement annuel pour votre public',
    amb_p3: 'Un paiement pour chaque abonnement annuel activé avec votre code', amb_p4: 'Pas de minimum de publications ni d’exclusivité',
    amb_p5: 'Un tableau de bord pour suivre vos parrainages mois par mois', amb_cta: 'Devenir ambassadeur', amb_login: 'Je suis déjà ambassadeur',
    amb_note: 'Des questions ? Écrivez-nous sur Instagram', close: 'Fermer',
    f_lead: 'Parlez-nous un peu de vous. Nous lisons chaque candidature et répondons par l’e-mail ou l’Instagram indiqué ici.',
    f_name: 'Nom complet', f_email: 'E-mail', f_course: 'Filière', f_uni: 'Université <small>(facultatif)</small>',
    f_sem: 'Année d’études <small>(facultatif)</small>', f_fol: 'Abonnés Instagram <small>(facultatif)</small>',
    f_phone: 'Numéro de téléphone <small>(facultatif)</small>', f_tt: 'TikTok <small>(facultatif)</small>',
    f_msg: 'Pourquoi voulez-vous devenir ambassadeur ? <small>(facultatif)</small>',
    f_priv: 'Nous utilisons ces données uniquement pour étudier votre candidature et vous contacter. Voir la', f_priv_link: 'Politique de confidentialité',
    f_send: 'Envoyer ma candidature', f_done_h: 'Candidature envoyée !',
    f_done: 'Merci ! Nous la lirons avec attention et vous répondrons par l’e-mail ou l’Instagram indiqué.',
    f_pick: 'Choisir', f_grad: 'Déjà diplômé', fo1: 'Jusqu’à 1 k', fo2: '1 k à 5 k', fo3: '5 k à 10 k', fo4: '10 k à 50 k', fo5: '50 k à 100 k', fo6: 'Plus de 100 k',
    f_ig_ph: 'votreprofil', f_course_ph: 'Médecine', f_uni_ph: 'Votre université', f_phone_ph: '+33 6 00 00 00 00',
    courses: ['Médecine', 'Soins infirmiers', 'Kinésithérapie', 'Odontologie', 'Biologie médicale', 'STAPS', 'Nutrition', 'Pharmacie'],
    e_fill: 'Veuillez remplir : ', e_name: 'nom', e_email: 'un e-mail valide', e_course: 'filière', sending: 'Envoi…',
    e_rate: 'Nous avons reçu plusieurs candidatures d’ici en peu de temps. Réessayez dans un instant ou <a href="%M">envoyez-la par e-mail</a>.',
    e_fail: 'Impossible d’envoyer pour le moment. Réessayez ou <a href="%M">envoyez-la par e-mail</a> à hello@anatomify.app.',
    e_net: 'Pas de connexion au serveur. Réessayez ou <a href="%M">envoyez-la par e-mail</a> à hello@anatomify.app.',
  },
  it: {
    foot_amb: 'Area ambasciatori', amb_h: 'Crei contenuti sulla salute? Diventa ambasciatore di Anatomify.',
    amb_sub: 'Per studenti e creator dell’area sanitaria che vogliono consigliare l’app a chi li segue.',
    amb_p1: 'Anatomify+ gratis durante il programma', amb_p2: 'Un codice tutto tuo, con il 10% di sconto sul piano annuale per il tuo pubblico',
    amb_p3: 'Un pagamento per ogni abbonamento annuale attivato con il tuo codice', amb_p4: 'Nessun minimo di post e nessuna esclusiva',
    amb_p5: 'Una dashboard per seguire le tue segnalazioni mese per mese', amb_cta: 'Voglio diventare ambasciatore', amb_login: 'Sono già ambasciatore',
    amb_note: 'Domande? Scrivici su Instagram', close: 'Chiudi',
    f_lead: 'Raccontaci qualcosa di te. Leggiamo ogni candidatura e rispondiamo all’e-mail o all’Instagram che lasci qui.',
    f_name: 'Nome e cognome', f_email: 'E-mail', f_course: 'Corso di laurea', f_uni: 'Università <small>(facoltativo)</small>',
    f_sem: 'Anno di corso <small>(facoltativo)</small>', f_fol: 'Follower su Instagram <small>(facoltativo)</small>',
    f_phone: 'Numero di telefono <small>(facoltativo)</small>', f_tt: 'TikTok <small>(facoltativo)</small>',
    f_msg: 'Perché vuoi diventare ambasciatore? <small>(facoltativo)</small>',
    f_priv: 'Usiamo questi dati solo per valutare la tua candidatura e contattarti. Leggi l’', f_priv_link: 'Informativa sulla privacy',
    f_send: 'Invia candidatura', f_done_h: 'Candidatura inviata!',
    f_done: 'Grazie! La leggeremo con attenzione e ti risponderemo all’e-mail o all’Instagram che hai indicato.',
    f_pick: 'Seleziona', f_grad: 'Già laureato', fo1: 'Fino a 1.000', fo2: 'Da 1.000 a 5.000', fo3: 'Da 5.000 a 10.000', fo4: 'Da 10.000 a 50.000', fo5: 'Da 50.000 a 100.000', fo6: 'Oltre 100.000',
    f_ig_ph: 'tuoprofilo', f_course_ph: 'Medicina', f_uni_ph: 'La tua università', f_phone_ph: '+39 300 000 0000',
    courses: ['Medicina', 'Infermieristica', 'Fisioterapia', 'Odontoiatria', 'Biotecnologie mediche', 'Scienze motorie', 'Dietistica', 'Farmacia'],
    e_fill: 'Compila: ', e_name: 'nome', e_email: 'un’e-mail valida', e_course: 'corso', sending: 'Invio…',
    e_rate: 'Abbiamo ricevuto diverse candidature da qui in poco tempo. Riprova tra poco o <a href="%M">inviala per e-mail</a>.',
    e_fail: 'Non siamo riusciti a inviarla ora. Riprova o <a href="%M">inviala per e-mail</a> a hello@anatomify.app.',
    e_net: 'Nessuna connessione al server. Riprova o <a href="%M">inviala per e-mail</a> a hello@anatomify.app.',
  },
  de: {
    foot_amb: 'Botschafterbereich', amb_h: 'Du machst Gesundheits-Content? Werde Anatomify-Botschafter.',
    amb_sub: 'Für Studierende und Creator aus dem Gesundheitsbereich, die die App ihrer Community empfehlen möchten.',
    amb_p1: 'Anatomify+ kostenlos während des Programms', amb_p2: 'Ein eigener Code mit 10 % Rabatt auf das Jahresabo für deine Community',
    amb_p3: 'Eine Zahlung für jedes Jahresabo, das mit deinem Code abgeschlossen wird', amb_p4: 'Keine Mindestanzahl an Posts, keine Exklusivität',
    amb_p5: 'Ein Dashboard, um deine Empfehlungen Monat für Monat zu verfolgen', amb_cta: 'Botschafter werden', amb_login: 'Ich bin schon Botschafter',
    amb_note: 'Fragen? Schreib uns auf Instagram', close: 'Schließen',
    f_lead: 'Erzähl uns ein bisschen von dir. Wir lesen jede Bewerbung und antworten per E-Mail oder Instagram.',
    f_name: 'Vollständiger Name', f_email: 'E-Mail', f_course: 'Studiengang', f_uni: 'Hochschule <small>(optional)</small>',
    f_sem: 'Semester <small>(optional)</small>', f_fol: 'Instagram-Follower <small>(optional)</small>',
    f_phone: 'Telefonnummer <small>(optional)</small>', f_tt: 'TikTok <small>(optional)</small>',
    f_msg: 'Warum möchtest du Botschafter werden? <small>(optional)</small>',
    f_priv: 'Wir nutzen diese Daten nur, um deine Bewerbung zu prüfen und dich zu kontaktieren. Siehe', f_priv_link: 'Datenschutzerklärung',
    f_send: 'Bewerbung senden', f_done_h: 'Bewerbung gesendet!',
    f_done: 'Danke! Wir lesen sie aufmerksam und antworten dir per E-Mail oder Instagram.',
    f_pick: 'Auswählen', f_grad: 'Schon abgeschlossen', fo1: 'Bis 1.000', fo2: '1.000 bis 5.000', fo3: '5.000 bis 10.000', fo4: '10.000 bis 50.000', fo5: '50.000 bis 100.000', fo6: 'Über 100.000',
    f_ig_ph: 'deinprofil', f_course_ph: 'Medizin', f_uni_ph: 'Deine Hochschule', f_phone_ph: '+49 151 00000000',
    courses: ['Medizin', 'Pflege', 'Physiotherapie', 'Zahnmedizin', 'Biomedizin', 'Sportwissenschaft', 'Ernährungswissenschaft', 'Pharmazie'],
    e_fill: 'Bitte ausfüllen: ', e_name: 'Name', e_email: 'gültige E-Mail', e_course: 'Studiengang', sending: 'Wird gesendet…',
    e_rate: 'Wir haben in kurzer Zeit mehrere Bewerbungen von hier erhalten. Versuch es gleich noch einmal oder <a href="%M">sende sie per E-Mail</a>.',
    e_fail: 'Senden hat gerade nicht geklappt. Versuch es noch einmal oder <a href="%M">sende sie per E-Mail</a> an hello@anatomify.app.',
    e_net: 'Keine Verbindung zum Server. Versuch es noch einmal oder <a href="%M">sende sie per E-Mail</a> an hello@anatomify.app.',
  },
};
AMB.pt = {
  courses: ['Medicina', 'Enfermagem', 'Fisioterapia', 'Odontologia', 'Biomedicina', 'Educação Física', 'Nutrição', 'Farmácia'],
  e_fill: 'Preencha: ', e_name: 'nome', e_email: 'e-mail válido', e_course: 'curso', sending: 'Enviando…',
  e_rate: 'Recebemos várias inscrições daqui em pouco tempo. Tente de novo daqui a pouco ou <a href="%M">envie por e-mail</a>.',
  e_fail: 'Não conseguimos enviar agora. Tente de novo ou <a href="%M">envie por e-mail</a> para hello@anatomify.app.',
  e_net: 'Sem conexão com o servidor. Tente de novo ou <a href="%M">envie por e-mail</a> para hello@anatomify.app.',
};
Object.keys(AMB).forEach(l => { if (T[l]) Object.assign(T[l], AMB[l]); });
const ORD = { pt: n => n + 'º', es: n => n + 'º', it: n => n + 'º', en: n => n + ({ 1: 'st', 2: 'nd', 3: 'rd' }[n] || 'th'), fr: n => n === 1 ? '1re' : n + 'e', de: n => n + '.' };

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

// ---------- idioma: ?lang= > escolha salva > país de onde a pessoa acessa > idioma do aparelho > inglês ----------
const LANG_KEY = 'anatomify_lang', CC_KEY = 'anatomify_cc';
const COUNTRY_LANGS = {
  pt: ['BR', 'PT', 'AO', 'MZ', 'CV', 'GW', 'ST', 'TL'],
  es: ['ES', 'MX', 'AR', 'CO', 'CL', 'PE', 'VE', 'EC', 'GT', 'CU', 'BO', 'DO', 'HN', 'PY', 'SV', 'NI', 'CR', 'PA', 'UY', 'PR', 'GQ'],
  fr: ['FR', 'MC', 'SN', 'CI', 'CM', 'ML', 'BF', 'NE', 'TG', 'BJ', 'GA', 'CG', 'CD', 'MG', 'HT', 'RE', 'GP', 'MQ', 'GF', 'NC', 'PF'],
  it: ['IT', 'SM', 'VA'],
  de: ['DE', 'AT', 'LI'],
};
const MULTI = { CH: ['de', 'fr', 'it'], BE: ['fr'], LU: ['fr', 'de'], CA: ['en', 'fr'] };
const ls = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* sem armazenamento */ } },
};
function browserLangs() {
  const list = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ''];
  return list.map(x => String(x).slice(0, 2).toLowerCase()).filter(l => LANGS.includes(l));
}
function langForCountry(cc) {
  let cand = MULTI[cc];
  if (!cand) cand = [Object.keys(COUNTRY_LANGS).find(l => COUNTRY_LANGS[l].includes(cc)) || 'en'];
  return browserLangs().find(l => cand.includes(l)) || cand[0];
}
function urlLang() {
  const q = new URLSearchParams(location.search).get('lang');
  return q && LANGS.includes(q) ? q : null;
}
function detectLang() {
  const q = urlLang();
  if (q) return q;
  const saved = ls.get(LANG_KEY);
  if (saved && LANGS.includes(saved)) return saved;
  const cc = ls.get(CC_KEY);
  if (cc) return langForCountry(cc);
  return browserLangs()[0] || 'en';
}
// Descobre o país pela rede da Cloudflare (sem pedir permissão) e corrige o idioma se precisar.
async function refineByCountry() {
  if (urlLang() || ls.get(LANG_KEY)) return;
  try {
    const ctl = new AbortController();
    const t = setTimeout(() => ctl.abort(), 2500);
    const txt = await fetch('/cdn-cgi/trace', { signal: ctl.signal, cache: 'no-store' }).then(r => r.ok ? r.text() : '');
    clearTimeout(t);
    const m = txt.match(/^loc=([A-Z]{2})$/m);
    if (!m || m[1] === 'XX' || m[1] === 'T1') return;
    ls.set(CC_KEY, m[1]);
    const best = langForCountry(m[1]);
    if (best !== lang) { lang = best; apply(lang); }
  } catch (e) { /* sem rede ou bloqueado: fica o idioma do aparelho */ }
}

// Guarda o português que está no HTML para poder voltar a ele.
const PT = {};
$$('[data-t]').forEach(el => { PT[el.dataset.t] = el.textContent; });
$$('[data-th]').forEach(el => { PT[el.dataset.th] = el.innerHTML; });
$$('[data-tp]').forEach(el => { PT[el.dataset.tp] = el.placeholder; });
$$('[data-ta]').forEach(el => { PT[el.dataset.ta] = el.getAttribute('aria-label'); });

const APPLE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16.37 1.43c0 1.14-.49 2.27-1.18 3.08-.74.9-1.99 1.57-2.99 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.57-2.27 1.21-2.98.8-.94 2.14-1.64 3.25-1.68.03.13.05.28.05.43zm4.56 15.71c-.03.07-.46 1.58-1.52 3.12-.94 1.34-1.94 2.71-3.43 2.71-1.52 0-1.9-.88-3.63-.88-1.7 0-2.3.91-3.67.91-1.38 0-2.33-1.26-3.43-2.8C3.96 18.38 2.92 15.57 2.92 12.92c0-4.28 2.8-6.55 5.55-6.55 1.45 0 2.68.95 3.6.95.87 0 2.22-1.01 3.9-1.01.61 0 2.89.06 4.37 2.19-.13.09-2.38 1.37-2.38 4.19 0 3.26 2.85 4.42 2.96 4.45z"/></svg>';
const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#00C3FF" d="M3.6 1.8 13.4 12l-9.8 10.2c-.4-.2-.6-.6-.6-1.1V2.9c0-.5.2-.9.6-1.1z"/><path fill="#FFC400" d="M16.8 8.6 13.4 12l3.4 3.4 3.9-2.2c.8-.5.8-1.7 0-2.2z"/><path fill="#00E07A" d="M3.6 1.8c.4-.2.9-.2 1.3.1l11.9 6.7L13.4 12z"/><path fill="#FF3A44" d="M13.4 12l3.4 3.4-11.9 6.7c-.4.3-.9.3-1.3.1z"/></svg>';

function renderStores(lang) {
  const s = STORE[lang];
  const ios = `<a class="store" href="${CFG.appStore}" rel="noopener">${APPLE}<span><small>${s[0]}</small><b>App Store</b></span></a>`;
  const play = CFG.playLive
    ? `<a class="store" href="${CFG.play}" rel="noopener">${PLAY}<span><small>${s[1]}</small><b>Google Play</b></span></a>`
    : `<span class="store soon" aria-disabled="true">${PLAY}<span><small>${s[2]}</small><b>Google Play</b></span></span>`;
  $$('[data-stores]').forEach(el => { el.innerHTML = ios + play; });
}

function apply(lang) {
  const d = T[lang] || {};
  const get = k => (k in d ? d[k] : (k in PT ? PT[k] : T.pt[k]));
  document.documentElement.lang = HTML_LANG[lang];
  document.body.className = document.body.className.replace(/\blang-\w+\b/g, '').trim() + ' lang-' + lang;
  $$('[data-t]').forEach(el => {
    let k = el.dataset.t;
    if (k === 'a3' && CFG.playLive) k = 'a3_live';
    el.textContent = get(k);
  });
  $$('[data-th]').forEach(el => { el.innerHTML = get(el.dataset.th); });
  $$('[data-tp]').forEach(el => { el.placeholder = get(el.dataset.tp); });
  $$('[data-ta]').forEach(el => { el.setAttribute('aria-label', get(el.dataset.ta)); });
  $$('option[data-sem]').forEach(o => { o.textContent = (ORD[lang] || ORD.pt)(+o.dataset.sem); });
  const dl = document.getElementById('courses');
  if (dl) dl.innerHTML = (AMB[lang] || AMB.pt).courses.map(c => `<option value="${c}">`).join('');
  $$('[data-amb-link]').forEach(a => { a.href = lang === 'pt' ? '/embaixador/' : `/embaixador/?lang=${lang}`; });
  $$('[data-legal]').forEach(a => { a.href = `/${a.dataset.legal}?lang=${lang}`; });
  $$('img[data-screen]').forEach(img => { img.src = `assets/screens/${lang}/${img.dataset.screen}.webp`; });
  const nf = new Intl.NumberFormat(NUM[lang]);
  $$('[data-xp]').forEach(el => { el.textContent = nf.format(+el.dataset.xp) + ' XP'; });
  document.title = get('title');
  const md = document.querySelector('meta[name="description"]');
  if (md) md.content = get('desc');
  renderStores(lang);
  $$('[data-count]').forEach(el => { if (!el._raf) fmtCount(el, +el.dataset.count); });
  const sel = document.getElementById('lang');
  if (sel) sel.value = lang;
  splitManifesto();
}

// ---------- Brainy animado (mesmas camadas e tempos do app) ----------
function buildBrainy(el) {
  const p = n => `assets/brainy/anim/${n}.webp`;
  const img = (n, c = '') => `<img src="${p(n)}" alt="" class="${c}" draggable="false">`;
  const eyes = side => ['open', 'half', 'almost', 'closed'].map((f, i) => img(`eye_${side}_${f}`, 'eye e' + side + (i === 0 ? ' on' : ''))).join('');
  el.innerHTML = img('shadow') + img('pants') +
    `<div class="bd">${img('torso')}${img('arm_left')}${img('arm_right', 'arm')}${img('stetho')}` +
    `<div class="hd">${img('brain')}${img('cheeks')}${eyes('l')}${eyes('r')}${img('nose')}${img('mouth_open')}${img('sparkle')}</div></div>`;
  if (reduce) return;
  const L = $$('.el', el), R = $$('.er', el);
  const set = i => { L.forEach((e, j) => e.classList.toggle('on', j === i)); R.forEach((e, j) => e.classList.toggle('on', j === i)); };
  const SEQ = [1, 2, 3, 3, 2, 1, 0];
  const blink = () => {
    let i = 0;
    const step = () => {
      set(SEQ[i]); i += 1;
      if (i < SEQ.length) setTimeout(step, 40);
      else setTimeout(blink, 2400 + Math.random() * 2200);
    };
    step();
  };
  setTimeout(blink, 1200);
}
$$('[data-brainy]').forEach(buildBrainy);

// ---------- manifesto: as palavras acendem conforme a rolagem ----------
const mani = document.getElementById('mani');
const maniSec = mani && mani.closest('section');
let words = [];
function splitManifesto() {
  if (!mani || reduce) return;
  const txt = mani.textContent.trim().split(/\s+/);
  mani.innerHTML = txt.map(w => `<span class="w">${w.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))}</span>`).join(' ');
  words = $$('.w', mani);
  maniSec.classList.add('lit');
  litWords();
}
function litWords() {
  if (!words.length) return;
  const r = mani.getBoundingClientRect(), vh = window.innerHeight;
  const prog = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.3)));
  const n = Math.round(prog * words.length);
  words.forEach((w, i) => w.classList.toggle('on', i < n));
}
let ticking = false;
window.addEventListener('scroll', () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => { litWords(); ticking = false; });
}, { passive: true });

// ---------- como funciona: o celular troca de tela conforme o passo ----------
const steps = $$('.steps li');
const shots = $$('.how-phone .phone img');
function activate(i) {
  steps.forEach((s, j) => s.classList.toggle('on', j === i));
  shots.forEach((s, j) => s.classList.toggle('on', j === i));
}
activate(0);
if ('IntersectionObserver' in window) {
  const stepObs = new IntersectionObserver(es => {
    es.forEach(e => { if (e.isIntersecting) activate(+e.target.dataset.step); });
  }, { rootMargin: '-45% 0px -45% 0px' });
  steps.forEach(s => stepObs.observe(s));
}

// ---------- botão "Baixar" do topo: no iPhone vai direto para a App Store ----------
const navCta = document.querySelector('.nav .btn');
if (navCta && /iPhone|iPad|iPod/.test(navigator.userAgent)) navCta.href = CFG.appStore;
if (navCta && CFG.playLive && /Android/.test(navigator.userAgent)) navCta.href = CFG.play;

// ---------- pop-up "Quero ser embaixador" ----------
const APPLY_URL = 'https://smytwdstipfzluwaroua.supabase.co/functions/v1/ambassador-apply';
const dlg = document.getElementById('apply');
const form = document.getElementById('apply-form');
const errBox = document.getElementById('apply-err');
function showStep(name) {
  $$('[data-step]', dlg).forEach(el => { el.hidden = el.dataset.step !== name; });
}
function openApply() {
  if (!dlg) return;
  showStep('form');
  errBox.hidden = true;
  if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
  const first = form.querySelector('input[name="name"]');
  if (first) setTimeout(() => first.focus(), 50);
}
function closeApply() {
  if (!dlg) return;
  if (typeof dlg.close === 'function') dlg.close(); else dlg.removeAttribute('open');
}
$$('[data-open-apply]').forEach(b => b.addEventListener('click', openApply));
if (dlg) {
  $$('[data-close]', dlg).forEach(b => b.addEventListener('click', closeApply));
  dlg.addEventListener('click', e => { if (e.target === dlg) closeApply(); });
}
if (location.hash === '#quero-ser-embaixador') setTimeout(openApply, 300);

function mailtoFallback(d) {
  const lines = [
    ['Nome', d.name], ['Instagram', d.instagram && '@' + d.instagram], ['E-mail', d.email], ['Número', d.whatsapp],
    ['TikTok', d.tiktok && '@' + d.tiktok], ['Curso', d.course], ['Faculdade', d.university], ['Período', d.semester],
    ['Seguidores', d.followers], ['Mensagem', d.message],
  ].filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join('\n');
  return 'mailto:hello@anatomify.app?subject=' + encodeURIComponent('Quero ser embaixador do Anatomify') + '&body=' + encodeURIComponent(lines);
}
function showErr(html) { errBox.innerHTML = html; errBox.hidden = false; errBox.scrollIntoView({ block: 'nearest' }); }

if (form) form.addEventListener('submit', async e => {
  e.preventDefault();
  errBox.hidden = true;
  const d = Object.fromEntries(new FormData(form).entries());
  Object.keys(d).forEach(k => { d[k] = String(d[k] || '').trim(); });
  d.instagram = d.instagram.replace(/^@+/, '');
  d.tiktok = d.tiktok.replace(/^@+/, '');
  const A = AMB[lang] || AMB.pt;
  const missing = [];
  if (d.name.length < 2) missing.push(A.e_name);
  if (d.instagram.length < 2) missing.push('Instagram');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email)) missing.push(A.e_email);
  if (d.course.length < 2) missing.push(A.e_course);
  if (missing.length) { showErr(A.e_fill + missing.join(', ') + '.'); return; }
  const btn = form.querySelector('button[type="submit"]');
  const label = btn.textContent;
  btn.disabled = true; btn.textContent = A.sending;
  try {
    const r = await fetch(APPLY_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...d, lang }) });
    const j = await r.json().catch(() => ({}));
    if (r.ok && j.ok) { form.reset(); showStep('done'); return; }
    showErr((r.status === 429 ? A.e_rate : A.e_fail).replace('%M', mailtoFallback(d)));
  } catch (err) {
    showErr(A.e_net.replace('%M', mailtoFallback(d)));
  } finally {
    btn.disabled = false; btn.textContent = label;
  }
});

// ---------- cartões que surgem um a um sempre que aparecem na tela (avaliações e sistemas) ----------
function popIn(list, cols, step = 0.1) {
  if (!list || reduce || !('IntersectionObserver' in window)) return;
  list.classList.add('pop-list');
  const items = $$('li', list);
  const obs = new IntersectionObserver(es => {
    es.forEach(e => {
      if (e.isIntersecting && e.intersectionRatio >= 0.2) {
        const i = items.indexOf(e.target);
        e.target.style.setProperty('--d', ((i % cols) * step + Math.floor(i / cols) * 0.08) + 's');
        e.target.classList.add('pop');
      } else if (!e.isIntersecting) {
        e.target.classList.remove('pop'); // saiu da tela: anima de novo na próxima vez
      }
    });
  }, { threshold: [0, 0.2] });
  items.forEach(li => obs.observe(li));
}
popIn(document.querySelector('.reviews'), 3);
popIn(document.querySelector('.sys-grid'), 4);
// patentes: uma depois da outra, da esquerda para a direita, como uma subida de nível.
// No celular a fileira rola para o lado: sem animação, todas já aparecem carregadas.
if (window.matchMedia('(max-width: 860px)').matches) {
  // e as imagens das patentes escondidas à direita já baixam junto, sem esperar a rolagem
  $$('.rk-row img').forEach(img => { img.loading = 'eager'; });
} else {
  popIn(document.querySelector('.rk-row'), 10, 0.07);
}

// ---------- números subindo (igual ao contador de XP do app: 1,8 s) ----------
const counters = $$('[data-count]');
function fmtCount(el, v) {
  el.textContent = new Intl.NumberFormat(NUM[lang] || 'pt-BR').format(v) + (el.dataset.suffix || '');
}
function runCount(el) {
  cancelAnimationFrame(el._raf);
  const target = +el.dataset.count, t0 = performance.now(), dur = 1800;
  const step = now => {
    const p = Math.min(1, (now - t0) / dur);
    const eased = 1 - Math.pow(1 - p, 3);
    fmtCount(el, Math.round(target * eased));
    el._raf = p < 1 ? requestAnimationFrame(step) : 0;
  };
  el._raf = requestAnimationFrame(step);
}
if (counters.length && !reduce && 'IntersectionObserver' in window) {
  const cObs = new IntersectionObserver(es => {
    es.forEach(e => {
      if (e.isIntersecting) runCount(e.target);
      else { cancelAnimationFrame(e.target._raf); fmtCount(e.target, 0); }
    });
  }, { threshold: 0.6 });
  counters.forEach(el => cObs.observe(el));
}

// ---------- seletor de idioma ----------
let lang = detectLang();
const sel = document.getElementById('lang');
if (sel) sel.addEventListener('change', () => {
  lang = sel.value;
  ls.set(LANG_KEY, lang);
  try {
    const url = new URL(location.href);
    url.searchParams.set('lang', lang);
    history.replaceState(null, '', url);
  } catch (e) { /* prévia em iframe: segue sem mudar a URL */ }
  apply(lang);
});
apply(lang);
refineByCountry();
}
