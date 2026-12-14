// Área do embaixador: login (usuário/senha criados pela equipe) e painel com as
// assinaturas anuais feitas com o código. Os dados vêm de funções do Supabase
// (amb_login, amb_dashboard, amb_change_password, amb_logout), que só devolvem
// os números do próprio embaixador logado.
{
const SB_URL = 'https://smytwdstipfzluwaroua.supabase.co';
const SB_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNteXR3ZHN0aXBmemx1d2Fyb3VhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzczODYwOTgsImV4cCI6MjA5Mjk2MjA5OH0.qNJmWUhH_Kcyr02T5qzGsHIEEJglTq9PpIam2LQ26og';
const APP_ID = '6783918139';
const TOKEN_KEY = 'anatomify_amb_token';

const $ = id => document.getElementById(id);
// ---------- idiomas ----------
// O português estático está no HTML. Aqui: os textos estáticos dos outros idiomas (S)
// e as frases montadas pelo script em todos os idiomas (D).
const LANGS = ['pt', 'en', 'es', 'fr', 'it', 'de'];
const HTML_LANG = { pt: 'pt-BR', en: 'en', es: 'es', fr: 'fr', it: 'it', de: 'de' };
const LOCALE = { pt: 'pt-BR', en: 'en-GB', es: 'es-ES', fr: 'fr-FR', it: 'it-IT', de: 'de-DE' };
const COUNTRY = { pt: ['BR', 'PT', 'AO', 'MZ', 'CV', 'GW', 'ST', 'TL'], es: ['ES', 'MX', 'AR', 'CO', 'CL', 'PE', 'VE', 'EC', 'GT', 'CU', 'BO', 'DO', 'HN', 'PY', 'SV', 'NI', 'CR', 'PA', 'UY', 'PR'], fr: ['FR', 'BE', 'MC', 'SN', 'CI', 'CM', 'LU'], it: ['IT', 'SM', 'VA'], de: ['DE', 'AT', 'CH', 'LI'] };
const S = {
  en: { lang_label: 'Language', area: 'Ambassador area', logout: 'Log out', back: 'Back to site', login_lead: 'Log in with the username and password the Anatomify team sent you.', user: 'Username', pass: 'Password', enter: 'Log in', forgot: 'Forgot your password? Write to', notyet: 'Not an ambassador yet?', signup: 'Apply', d_sub: 'Here you can follow the subscriptions made with your code.', your_code: 'Your code', copy_code: 'Copy code', copy_link: 'Copy your link', k_subs: 'annual subscriptions with your code', k_due: 'to receive', k_paid: 'already received', per_month: 'Subscriptions per month', empty: 'As soon as someone subscribes to the annual plan with your code, it shows up here.', how_pay: 'How payment works', r2: 'Day 15: we close the previous month’s subscriptions. Day 20: payment by bank transfer or PIX.', r3: 'Apple pays out with a delay, so an October subscription goes into the December payment.', r4: 'Refunds and invalid transactions are deducted in the day 15 review.', by_month: 'Month by month', th_m: 'Month', th_s: 'Subscriptions', th_v: 'Amount', th_p: 'Payment', recent: 'Latest subscriptions', recent_empty: 'No subscriptions with your code yet.', link_h: 'Your share link', link_d: 'Anyone who opens this link on an iPhone lands straight on the App Store code redemption screen.', copy: 'Copy', pw_h: 'Change my password', pw_old: 'Current password', pw_new: 'New password <small>(at least 8 characters)</small>', pw_save: 'Save new password', f_priv: 'Privacy', f_terms: 'Terms', f_sup: 'Support', made: '© 2026 Anatomify. Made in Recife.' },
  es: { lang_label: 'Idioma', area: 'Área de embajadores', logout: 'Salir', back: 'Volver al sitio', login_lead: 'Entra con el usuario y la contraseña que te envió el equipo de Anatomify.', user: 'Usuario', pass: 'Contraseña', enter: 'Entrar', forgot: '¿Olvidaste tu contraseña? Escribe a', notyet: '¿Aún no eres embajador?', signup: 'Inscríbete', d_sub: 'Aquí sigues las suscripciones hechas con tu código.', your_code: 'Tu código', copy_code: 'Copiar código', copy_link: 'Copiar tu enlace', k_subs: 'suscripciones anuales con tu código', k_due: 'por cobrar', k_paid: 'ya cobrado', per_month: 'Suscripciones por mes', empty: 'En cuanto alguien se suscriba al plan anual con tu código, aparecerá aquí.', how_pay: 'Cómo funciona el pago', r2: 'Día 15: cerramos las suscripciones del mes anterior. Día 20: pago por transferencia o PIX.', r3: 'Apple transfiere los importes con retraso, así que una suscripción de octubre entra en el pago de diciembre.', r4: 'Los reembolsos y transacciones inválidas se descuentan en la revisión del día 15.', by_month: 'Mes a mes', th_m: 'Mes', th_s: 'Suscripciones', th_v: 'Importe', th_p: 'Pago', recent: 'Últimas suscripciones', recent_empty: 'Todavía no hay suscripciones con tu código.', link_h: 'Tu enlace para compartir', link_d: 'Quien abra este enlace en un iPhone llega directo a la pantalla de canje del código en la App Store.', copy: 'Copiar', pw_h: 'Cambiar mi contraseña', pw_old: 'Contraseña actual', pw_new: 'Nueva contraseña <small>(mínimo 8 caracteres)</small>', pw_save: 'Guardar nueva contraseña', f_priv: 'Privacidad', f_terms: 'Términos', f_sup: 'Soporte', made: '© 2026 Anatomify. Hecho en Recife.' },
  fr: { lang_label: 'Langue', area: 'Espace ambassadeur', logout: 'Se déconnecter', back: 'Retour au site', login_lead: 'Connectez-vous avec l’identifiant et le mot de passe envoyés par l’équipe Anatomify.', user: 'Identifiant', pass: 'Mot de passe', enter: 'Se connecter', forgot: 'Mot de passe oublié ? Écrivez à', notyet: 'Pas encore ambassadeur ?', signup: 'Postuler', d_sub: 'Suivez ici les abonnements souscrits avec votre code.', your_code: 'Votre code', copy_code: 'Copier le code', copy_link: 'Copier votre lien', k_subs: 'abonnements annuels avec votre code', k_due: 'à recevoir', k_paid: 'déjà reçu', per_month: 'Abonnements par mois', empty: 'Dès qu’une personne souscrit l’abonnement annuel avec votre code, il apparaît ici.', how_pay: 'Comment fonctionne le paiement', r2: 'Le 15 : nous clôturons les abonnements du mois précédent. Le 20 : paiement par virement ou PIX.', r3: 'Apple reverse les montants avec du retard : un abonnement d’octobre est payé en décembre.', r4: 'Les remboursements et transactions invalides sont déduits lors du contrôle du 15.', by_month: 'Mois par mois', th_m: 'Mois', th_s: 'Abonnements', th_v: 'Montant', th_p: 'Paiement', recent: 'Derniers abonnements', recent_empty: 'Aucun abonnement avec votre code pour l’instant.', link_h: 'Votre lien à partager', link_d: 'Sur iPhone, ce lien ouvre directement l’écran d’utilisation du code dans l’App Store.', copy: 'Copier', pw_h: 'Changer mon mot de passe', pw_old: 'Mot de passe actuel', pw_new: 'Nouveau mot de passe <small>(8 caractères minimum)</small>', pw_save: 'Enregistrer', f_priv: 'Confidentialité', f_terms: 'Conditions', f_sup: 'Assistance', made: '© 2026 Anatomify. Fait à Recife.' },
  it: { lang_label: 'Lingua', area: 'Area ambasciatori', logout: 'Esci', back: 'Torna al sito', login_lead: 'Accedi con il nome utente e la password che ti ha inviato il team di Anatomify.', user: 'Nome utente', pass: 'Password', enter: 'Accedi', forgot: 'Password dimenticata? Scrivi a', notyet: 'Non sei ancora ambasciatore?', signup: 'Candidati', d_sub: 'Qui segui gli abbonamenti fatti con il tuo codice.', your_code: 'Il tuo codice', copy_code: 'Copia codice', copy_link: 'Copia il tuo link', k_subs: 'abbonamenti annuali con il tuo codice', k_due: 'da ricevere', k_paid: 'già ricevuto', per_month: 'Abbonamenti al mese', empty: 'Appena qualcuno si abbona al piano annuale con il tuo codice, compare qui.', how_pay: 'Come funziona il pagamento', r2: 'Giorno 15: chiudiamo gli abbonamenti del mese precedente. Giorno 20: pagamento con bonifico o PIX.', r3: 'Apple versa gli importi in ritardo, quindi un abbonamento di ottobre rientra nel pagamento di dicembre.', r4: 'Rimborsi e transazioni non valide vengono detratti nel controllo del giorno 15.', by_month: 'Mese per mese', th_m: 'Mese', th_s: 'Abbonamenti', th_v: 'Importo', th_p: 'Pagamento', recent: 'Ultimi abbonamenti', recent_empty: 'Ancora nessun abbonamento con il tuo codice.', link_h: 'Il tuo link da condividere', link_d: 'Chi apre questo link su iPhone arriva direttamente alla schermata di riscatto del codice nell’App Store.', copy: 'Copia', pw_h: 'Cambia la mia password', pw_old: 'Password attuale', pw_new: 'Nuova password <small>(almeno 8 caratteri)</small>', pw_save: 'Salva nuova password', f_priv: 'Privacy', f_terms: 'Termini', f_sup: 'Supporto', made: '© 2026 Anatomify. Fatto a Recife.' },
  de: { lang_label: 'Sprache', area: 'Botschafterbereich', logout: 'Abmelden', back: 'Zur Website', login_lead: 'Melde dich mit dem Benutzernamen und Passwort an, die dir das Anatomify-Team geschickt hat.', user: 'Benutzername', pass: 'Passwort', enter: 'Anmelden', forgot: 'Passwort vergessen? Schreib an', notyet: 'Noch kein Botschafter?', signup: 'Bewerben', d_sub: 'Hier verfolgst du die Abos, die mit deinem Code abgeschlossen wurden.', your_code: 'Dein Code', copy_code: 'Code kopieren', copy_link: 'Link kopieren', k_subs: 'Jahresabos mit deinem Code', k_due: 'ausstehend', k_paid: 'bereits erhalten', per_month: 'Abos pro Monat', empty: 'Sobald jemand mit deinem Code das Jahresabo abschließt, erscheint es hier.', how_pay: 'So funktioniert die Auszahlung', r2: 'Am 15.: Abschluss der Abos des Vormonats. Am 20.: Zahlung per Überweisung oder PIX.', r3: 'Apple zahlt verzögert aus, daher wird ein Abo aus Oktober im Dezember ausgezahlt.', r4: 'Erstattungen und ungültige Transaktionen werden bei der Prüfung am 15. abgezogen.', by_month: 'Monat für Monat', th_m: 'Monat', th_s: 'Abos', th_v: 'Betrag', th_p: 'Zahlung', recent: 'Neueste Abos', recent_empty: 'Noch keine Abos mit deinem Code.', link_h: 'Dein Teilen-Link', link_d: 'Wer diesen Link auf dem iPhone öffnet, landet direkt beim Einlösen des Codes im App Store.', copy: 'Kopieren', pw_h: 'Passwort ändern', pw_old: 'Aktuelles Passwort', pw_new: 'Neues Passwort <small>(mindestens 8 Zeichen)</small>', pw_save: 'Neues Passwort speichern', f_priv: 'Datenschutz', f_terms: 'AGB', f_sup: 'Support', made: '© 2026 Anatomify. Gemacht in Recife.' },
};
const D = {
  pt: { r2_intl: 'Dia 15: fechamos as assinaturas do mês anterior. Dia 20: pagamento por transferência bancária.', show: 'Mostrar senha', hide: 'Ocultar senha', copy_prompt: 'Copie:', fill: 'Preencha usuário e senha.', entering: 'Entrando…', locked: 'Muitas tentativas erradas. Espere 15 minutos e tente de novo.', wrong: 'Usuário ou senha incorretos.', net: 'Não conseguimos conectar agora. Confira sua internet e tente de novo.', load_fail: 'Não conseguimos carregar seu painel agora. Tente de novo em instantes.', hello: 'Olá, {n}', hello0: 'Olá!', code_ok: 'Código copiado', link_ok: 'Link copiado', fee: 'Cada assinatura anual paga com o seu código vale {v}, pago uma única vez por assinante.', term: 'Vigência do programa:', from: 'de {d}', until: 'até {d}', next: 'próximo pagamento', next_v: 'próximo pagamento: {v}', per_month_aria: 'Assinaturas por mês', paid_on: 'Pago em {d}', due_on: 'Previsto para {d}', refund: ['{n} reembolso', '{n} reembolsos'], subs: ['assinatura', 'assinaturas'], synced: 'Dados do App Store Connect até {d}. Atualizamos todo dia de manhã; a Apple libera os resgates com cerca de 1 dia de atraso.', syncing: 'A sincronização com o App Store Connect está sendo ativada. Os números aparecem aqui assim que o primeiro relatório chegar.', pw_short: 'A nova senha precisa ter pelo menos 8 caracteres.', pw_ok: 'Senha alterada.', pw_wrong: 'A senha atual está errada.', pw_fail: 'Não conseguimos salvar agora. Tente de novo.' },
  en: { r2_intl: 'Day 15: we close the previous month’s subscriptions. Day 20: payment by bank transfer.', show: 'Show password', hide: 'Hide password', copy_prompt: 'Copy:', fill: 'Enter your username and password.', entering: 'Logging in…', locked: 'Too many wrong attempts. Wait 15 minutes and try again.', wrong: 'Wrong username or password.', net: 'We couldn’t connect right now. Check your internet and try again.', load_fail: 'We couldn’t load your dashboard right now. Try again in a moment.', hello: 'Hi, {n}', hello0: 'Hi!', code_ok: 'Code copied', link_ok: 'Link copied', fee: 'Each annual subscription paid with your code is worth {v}, paid once per subscriber.', term: 'Program period:', from: 'from {d}', until: 'until {d}', next: 'next payment', next_v: 'next payment: {v}', per_month_aria: 'Subscriptions per month', paid_on: 'Paid on {d}', due_on: 'Expected on {d}', refund: ['{n} refund', '{n} refunds'], subs: ['subscription', 'subscriptions'], synced: 'App Store Connect data up to {d}. We update every morning; Apple releases redemptions with about a 1-day delay.', syncing: 'The App Store Connect sync is being set up. Numbers will appear here as soon as the first report arrives.', pw_short: 'The new password needs at least 8 characters.', pw_ok: 'Password changed.', pw_wrong: 'The current password is wrong.', pw_fail: 'We couldn’t save it right now. Try again.' },
  es: { r2_intl: 'Día 15: cerramos las suscripciones del mes anterior. Día 20: pago por transferencia bancaria.', show: 'Mostrar contraseña', hide: 'Ocultar contraseña', copy_prompt: 'Copia:', fill: 'Completa usuario y contraseña.', entering: 'Entrando…', locked: 'Demasiados intentos fallidos. Espera 15 minutos y vuelve a intentarlo.', wrong: 'Usuario o contraseña incorrectos.', net: 'No pudimos conectar ahora. Revisa tu internet y vuelve a intentarlo.', load_fail: 'No pudimos cargar tu panel ahora. Inténtalo de nuevo en un momento.', hello: 'Hola, {n}', hello0: '¡Hola!', code_ok: 'Código copiado', link_ok: 'Enlace copiado', fee: 'Cada suscripción anual pagada con tu código vale {v}, pagado una sola vez por suscriptor.', term: 'Vigencia del programa:', from: 'desde el {d}', until: 'hasta el {d}', next: 'próximo pago', next_v: 'próximo pago: {v}', per_month_aria: 'Suscripciones por mes', paid_on: 'Pagado el {d}', due_on: 'Previsto para el {d}', refund: ['{n} reembolso', '{n} reembolsos'], subs: ['suscripción', 'suscripciones'], synced: 'Datos de App Store Connect hasta el {d}. Actualizamos cada mañana; Apple publica los canjes con cerca de 1 día de retraso.', syncing: 'Estamos activando la sincronización con App Store Connect. Los números aparecerán aquí en cuanto llegue el primer informe.', pw_short: 'La nueva contraseña necesita al menos 8 caracteres.', pw_ok: 'Contraseña cambiada.', pw_wrong: 'La contraseña actual es incorrecta.', pw_fail: 'No pudimos guardarla ahora. Inténtalo de nuevo.' },
  fr: { r2_intl: 'Le 15 : nous clôturons les abonnements du mois précédent. Le 20 : paiement par virement bancaire.', show: 'Afficher le mot de passe', hide: 'Masquer le mot de passe', copy_prompt: 'Copiez :', fill: 'Saisissez l’identifiant et le mot de passe.', entering: 'Connexion…', locked: 'Trop de tentatives erronées. Attendez 15 minutes et réessayez.', wrong: 'Identifiant ou mot de passe incorrect.', net: 'Connexion impossible pour le moment. Vérifiez votre internet et réessayez.', load_fail: 'Impossible de charger votre tableau de bord pour le moment. Réessayez dans un instant.', hello: 'Bonjour {n}', hello0: 'Bonjour !', code_ok: 'Code copié', link_ok: 'Lien copié', fee: 'Chaque abonnement annuel payé avec votre code vaut {v}, versé une seule fois par abonné.', term: 'Durée du programme :', from: 'du {d}', until: 'au {d}', next: 'prochain paiement', next_v: 'prochain paiement : {v}', per_month_aria: 'Abonnements par mois', paid_on: 'Payé le {d}', due_on: 'Prévu le {d}', refund: ['{n} remboursement', '{n} remboursements'], subs: ['abonnement', 'abonnements'], synced: 'Données App Store Connect jusqu’au {d}. Mise à jour chaque matin ; Apple publie les utilisations de codes avec environ 1 jour de retard.', syncing: 'La synchronisation avec App Store Connect est en cours d’activation. Les chiffres apparaîtront ici dès le premier rapport.', pw_short: 'Le nouveau mot de passe doit contenir au moins 8 caractères.', pw_ok: 'Mot de passe modifié.', pw_wrong: 'Le mot de passe actuel est incorrect.', pw_fail: 'Impossible d’enregistrer pour le moment. Réessayez.' },
  it: { r2_intl: 'Giorno 15: chiudiamo gli abbonamenti del mese precedente. Giorno 20: pagamento con bonifico bancario.', show: 'Mostra password', hide: 'Nascondi password', copy_prompt: 'Copia:', fill: 'Inserisci nome utente e password.', entering: 'Accesso…', locked: 'Troppi tentativi errati. Aspetta 15 minuti e riprova.', wrong: 'Nome utente o password errati.', net: 'Non riusciamo a connetterci ora. Controlla la connessione e riprova.', load_fail: 'Non riusciamo a caricare la tua dashboard ora. Riprova tra poco.', hello: 'Ciao, {n}', hello0: 'Ciao!', code_ok: 'Codice copiato', link_ok: 'Link copiato', fee: 'Ogni abbonamento annuale pagato con il tuo codice vale {v}, pagato una sola volta per abbonato.', term: 'Durata del programma:', from: 'dal {d}', until: 'al {d}', next: 'prossimo pagamento', next_v: 'prossimo pagamento: {v}', per_month_aria: 'Abbonamenti al mese', paid_on: 'Pagato il {d}', due_on: 'Previsto il {d}', refund: ['{n} rimborso', '{n} rimborsi'], subs: ['abbonamento', 'abbonamenti'], synced: 'Dati di App Store Connect fino al {d}. Aggiorniamo ogni mattina; Apple pubblica i riscatti con circa 1 giorno di ritardo.', syncing: 'Stiamo attivando la sincronizzazione con App Store Connect. I numeri compariranno qui appena arriva il primo report.', pw_short: 'La nuova password deve avere almeno 8 caratteri.', pw_ok: 'Password cambiata.', pw_wrong: 'La password attuale è errata.', pw_fail: 'Non riusciamo a salvarla ora. Riprova.' },
  de: { r2_intl: 'Am 15.: Abschluss der Abos des Vormonats. Am 20.: Zahlung per Banküberweisung.', show: 'Passwort anzeigen', hide: 'Passwort verbergen', copy_prompt: 'Kopieren:', fill: 'Gib Benutzername und Passwort ein.', entering: 'Anmeldung…', locked: 'Zu viele Fehlversuche. Warte 15 Minuten und versuch es erneut.', wrong: 'Benutzername oder Passwort falsch.', net: 'Gerade keine Verbindung. Prüf dein Internet und versuch es erneut.', load_fail: 'Dein Dashboard konnte gerade nicht geladen werden. Versuch es gleich noch einmal.', hello: 'Hallo {n}', hello0: 'Hallo!', code_ok: 'Code kopiert', link_ok: 'Link kopiert', fee: 'Jedes mit deinem Code bezahlte Jahresabo ist {v} wert, einmalig pro Abonnent.', term: 'Programmlaufzeit:', from: 'ab {d}', until: 'bis {d}', next: 'nächste Zahlung', next_v: 'nächste Zahlung: {v}', per_month_aria: 'Abos pro Monat', paid_on: 'Bezahlt am {d}', due_on: 'Geplant am {d}', refund: ['{n} Erstattung', '{n} Erstattungen'], subs: ['Abo', 'Abos'], synced: 'App-Store-Connect-Daten bis {d}. Wir aktualisieren jeden Morgen; Apple veröffentlicht Einlösungen mit etwa 1 Tag Verzögerung.', syncing: 'Die Synchronisierung mit App Store Connect wird gerade eingerichtet. Die Zahlen erscheinen hier, sobald der erste Bericht da ist.', pw_short: 'Das neue Passwort braucht mindestens 8 Zeichen.', pw_ok: 'Passwort geändert.', pw_wrong: 'Das aktuelle Passwort ist falsch.', pw_fail: 'Speichern hat gerade nicht geklappt. Versuch es erneut.' },
};
const lsGet = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
const lsSet = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* sem armazenamento */ } };
function detectLang() {
  const q = new URLSearchParams(location.search).get('lang');
  if (q && LANGS.includes(q)) return q;
  const saved = lsGet('anatomify_lang');
  if (saved && LANGS.includes(saved)) return saved;
  const cc = lsGet('anatomify_cc');
  if (cc) return Object.keys(COUNTRY).find(l => COUNTRY[l].includes(cc)) || 'en';
  const nav = (navigator.languages || [navigator.language || '']).map(x => String(x).slice(0, 2).toLowerCase());
  return nav.find(l => LANGS.includes(l)) || 'en';
}
let lang = detectLang();
const t = (k, v = {}) => String((D[lang] || D.pt)[k] ?? D.pt[k]).replace(/\{(\w+)\}/g, (_, x) => v[x] ?? '');
const plural = (k, n) => { const f = (D[lang] || D.pt)[k]; return (n === 1 ? f[0] : f[1]).replace('{n}', n); };
const PT = {};
document.querySelectorAll('[data-t]').forEach(el => { PT[el.dataset.t] = el.textContent; });
document.querySelectorAll('[data-th]').forEach(el => { PT[el.dataset.th] = el.innerHTML; });
document.querySelectorAll('[data-tt]').forEach(el => { PT[el.dataset.tt] = el.title; });
function applyLang() {
  const s = S[lang] || {};
  const get = k => (k in s ? s[k] : PT[k]);
  document.documentElement.lang = HTML_LANG[lang];
  document.querySelectorAll('[data-t]').forEach(el => { el.textContent = get(el.dataset.t); });
  document.querySelectorAll('[data-th]').forEach(el => { el.innerHTML = get(el.dataset.th); });
  document.querySelectorAll('[data-tt]').forEach(el => { el.title = get(el.dataset.tt); });
  document.querySelectorAll('[data-legal]').forEach(a => { a.href = `/${a.dataset.legal}?lang=${lang}`; });
  const su = document.getElementById('signup');
  if (su) su.href = (lang === 'pt' ? '/' : `/?lang=${lang}`) + '#quero-ser-embaixador';
  document.querySelectorAll('[data-toggle-pw]').forEach(b => {
    const shown = b.parentElement.querySelector('input').type === 'text';
    b.setAttribute('aria-label', t(shown ? 'hide' : 'show'));
  });
  document.title = `${get('area')} — Anatomify`;
  const sel = document.getElementById('lang');
  if (sel) sel.value = lang;
  if (typeof data !== 'undefined' && data) render(data);
}

// Moeda do embaixador (vem do cadastro: BRL, EUR, USD…). Real por padrão.
let CUR = 'BRL';
const brl = n => { try { return new Intl.NumberFormat(LOCALE[lang], { style: 'currency', currency: CUR }).format(+n || 0); } catch (e) { return `${CUR} ${(+n || 0).toFixed(2)}`; } };
const ymLabel = (ym, long) => {
  const [y, m] = ym.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, 15));
  if (long) return new Intl.DateTimeFormat(LOCALE[lang], { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(dt);
  return new Intl.DateTimeFormat(LOCALE[lang], { month: 'short', timeZone: 'UTC' }).format(dt).replace('.', '') + '/' + String(y).slice(2);
};
const dmy = iso => { if (!iso) return ''; const [y, m, d] = String(iso).slice(0, 10).split('-').map(Number); return new Intl.DateTimeFormat(LOCALE[lang], { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'UTC' }).format(new Date(Date.UTC(y, m - 1, d))); };
const dm = iso => { if (!iso) return ''; const [y, m, d] = String(iso).slice(0, 10).split('-').map(Number); return new Intl.DateTimeFormat(LOCALE[lang], { day: '2-digit', month: '2-digit', timeZone: 'UTC' }).format(new Date(Date.UTC(y, m - 1, d))); };
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// A sessão fica só nesta aba (sessionStorage): fechou a aba ou abriu outra, pede login de novo.
try { localStorage.removeItem(TOKEN_KEY); } catch (e) { /* versões antigas guardavam aqui */ }
function store(v) { try { if (v) sessionStorage.setItem(TOKEN_KEY, v); else sessionStorage.removeItem(TOKEN_KEY); } catch (e) { /* sem armazenamento */ } }
function stored() { try { return sessionStorage.getItem(TOKEN_KEY); } catch (e) { return null; } }
let token = stored();
// O login só vale enquanto a página fica aberta: recarregar (F5) mantém, mas fechar a aba
// e voltar (inclusive reabrir a aba fechada ou o navegador restaurar abas) pede login de novo.
// A sessão antiga também é encerrada no servidor.
{
  const nav = (performance.getEntriesByType && performance.getEntriesByType('navigation')[0]) || {};
  if (token && nav.type !== 'reload') {
    const old = token; token = null; store(null);
    setTimeout(() => { rpc('amb_logout', { p_token: old }).catch(() => {}); }, 0);
  }
}
// Voltar pelo botão "Voltar" pode reabrir a página guardada na memória do navegador: pede login de novo.
window.addEventListener('pageshow', e => {
  if (!e.persisted || !token) return;
  const old = token; token = null; store(null);
  rpc('amb_logout', { p_token: old }).catch(() => {}).finally(() => location.reload());
});
// Aberto pelo admin ("Ver como ele"): sessão só de leitura, válida por 30 minutos.
const viewTok = (location.hash.match(/^#view=([a-f0-9]{64})$/) || [])[1];
if (viewTok) { token = viewTok; store(token); history.replaceState(null, '', location.pathname + location.search); }

async function rpc(fn, args) {
  const r = await fetch(`${SB_URL}/rest/v1/rpc/${fn}`, {
    method: 'POST',
    headers: { apikey: SB_KEY, Authorization: `Bearer ${SB_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(args),
  });
  if (!r.ok) throw new Error('http ' + r.status);
  return r.json();
}

let toastTimer;
function toast(msg) {
  const t = $('toast'); t.textContent = msg; t.hidden = false;
  clearTimeout(toastTimer); toastTimer = setTimeout(() => { t.hidden = true; }, 2200);
}
async function copy(text, okMsg) {
  try { await navigator.clipboard.writeText(text); toast(okMsg); }
  catch (e) { window.prompt(t('copy_prompt'), text); }
}

function view(name) {
  $('v-login').hidden = name !== 'login';
  $('v-dash').hidden = name !== 'dash';
  $('logout').hidden = name !== 'dash';
  $('back').hidden = name === 'dash';
}

// ---------- login ----------
const lf = $('login-form');
document.querySelectorAll('[data-toggle-pw]').forEach(b => b.addEventListener('click', () => {
  const i = b.parentElement.querySelector('input');
  const show = i.type === 'password';
  i.type = show ? 'text' : 'password';
  b.querySelector('img').src = show ? '../assets/hide.webp' : '../assets/show.webp';
  b.setAttribute('aria-label', t(show ? 'hide' : 'show'));
}));
lf.addEventListener('submit', async e => {
  e.preventDefault();
  const err = $('login-err'); err.hidden = true;
  const u = lf.username.value.trim(), p = lf.password.value;
  if (!u || !p) { err.textContent = t('fill'); err.hidden = false; return; }
  const btn = lf.querySelector('button[type="submit"]'); btn.disabled = true; btn.textContent = t('entering');
  try {
    const r = await rpc('amb_login', { p_username: u, p_password: p });
    if (r && r.ok) { token = r.token; store(token); lf.reset(); await load(); return; }
    err.textContent = r && r.error === 'locked'
      ? t('locked')
      : t('wrong');
    err.hidden = false;
  } catch (x) {
    err.textContent = t('net');
    err.hidden = false;
  } finally { btn.disabled = false; btn.textContent = (S[lang] || {}).enter || PT.enter; }
});

$('logout').addEventListener('click', async () => {
  const t = token; token = null; store(null); view('login');
  try { await rpc('amb_logout', { p_token: t }); } catch (e) { /* já saiu localmente */ }
});

// ---------- painel ----------
let data = null;
async function load() {
  if (!token) { view('login'); return; }
  document.body.classList.add('loading');
  try {
    const r = await rpc('amb_dashboard', { p_token: token });
    if (!r || !r.ok) { token = null; store(null); view('login'); return; }
    data = r; render(r); view('dash');
  } catch (e) {
    view('login');
    const err = $('login-err'); err.textContent = t('load_fail'); err.hidden = false;
  } finally { document.body.classList.remove('loading'); }
}

function render(d) {
  let ro = document.getElementById('ro-banner');
  if (d.readonly && !ro) {
    ro = document.createElement('p'); ro.id = 'ro-banner'; ro.className = 'msg';
    ro.textContent = 'Visualização do admin: você está vendo o painel exatamente como este embaixador vê. Só leitura, expira em 30 minutos.';
    document.querySelector('#v-dash .wrap').prepend(ro);
  }
  const pwc = document.querySelector('.pwchange');
  if (pwc) pwc.hidden = !!d.readonly;
  CUR = /^[A-Z]{3}$/.test(d.currency || '') ? d.currency : 'BRL';
  const r2 = document.querySelector('[data-t="r2"]');
  if (r2 && d.country && d.country !== 'BR') r2.textContent = t('r2_intl');
  const first = String(d.name || '').split(' ')[0];
  $('d-hello').textContent = first ? t('hello', { n: first }) : t('hello0');
  $('d-code').textContent = d.code;
  const link = `https://apps.apple.com/redeem?ctx=offercodes&id=${APP_ID}&code=${encodeURIComponent(d.code)}`;
  $('d-link').textContent = link;
  $('d-code').onclick = () => copy(d.code, t('code_ok'));
  $('d-copylink').onclick = $('d-copylink2').onclick = () => copy(link, t('link_ok'));
  $('r-fee').textContent = t('fee', { v: brl(d.fee) });
  if (d.starts_on || d.ends_on) {
    $('r-term').hidden = false;
    $('r-term').textContent = t('term') + ' ' + [d.starts_on && t('from', { d: dmy(d.starts_on) }), d.ends_on && t('until', { d: dmy(d.ends_on) })].filter(Boolean).join(' ') + '.';
  }

  const months = d.months || [];
  const total = months.reduce((s, m) => s + m.subs, 0);
  const paid = months.reduce((s, m) => s + (m.paid_at ? +(m.paid_amount ?? m.amount) : 0), 0);
  const due = months.reduce((s, m) => s + (m.paid_at ? 0 : +m.amount), 0);
  const nextM = months.filter(m => !m.paid_at && m.subs > 0).sort((a, b) => a.payout_date.localeCompare(b.payout_date))[0];
  $('k-subs').textContent = total;
  $('k-due').textContent = brl(due);
  $('k-paid').textContent = brl(paid);
  if (nextM) {
    const sameDate = months.filter(m => !m.paid_at && m.payout_date === nextM.payout_date).reduce((s, m) => s + +m.amount, 0);
    $('k-next').textContent = dm(nextM.payout_date);
    $('k-next-l').textContent = t('next_v', { v: brl(sameDate) });
  } else {
    $('k-next').textContent = '—';
    $('k-next-l').textContent = t('next');
  }

  // gráfico: últimos 12 meses
  const last = months.slice(-12);
  const max = Math.max(1, ...last.map(m => m.subs));
  const cur = last.length ? last[last.length - 1].month : '';
  $('bars').innerHTML = last.map(m => {
    const h = m.subs ? Math.max(6, Math.round(m.subs / max * 100)) : 2;
    return `<div class="bar${m.month === cur ? ' cur' : ''}${m.subs ? '' : ' zero'}" title="${esc(ymLabel(m.month, true))}: ${m.subs}"><b>${m.subs}</b><i style="height:${h}%"></i><span>${esc(ymLabel(m.month))}</span></div>`;
  }).join('');
  $('bars').setAttribute('aria-label', t('per_month_aria') + ': ' + last.map(m => `${ymLabel(m.month, true)}, ${m.subs}`).join('; '));
  $('empty').hidden = total > 0;

  // tabela
  $('t-months').innerHTML = months.slice().reverse().map(m => {
    let st;
    if (m.paid_at) st = `<span class="st paid">${esc(t('paid_on', { d: dmy(m.paid_at) }))}</span>`;
    else if (m.subs > 0) st = `<span class="st due">${esc(t('due_on', { d: dmy(m.payout_date) }))}</span>`;
    else st = '<span class="st none">—</span>';
    const ref = m.refunded ? ` <small class="small">(${esc(plural('refund', m.refunded))})</small>` : '';
    return `<tr><td>${esc(ymLabel(m.month, true))}</td><td>${m.subs}<span class="m"> ${esc((D[lang] || D.pt).subs[m.subs === 1 ? 0 : 1])}</span>${ref}</td><td>${brl(m.paid_at ? (m.paid_amount ?? m.amount) : m.amount)}</td><td>${st}</td></tr>`;
  }).join('');

  // últimas assinaturas (por dia, a partir do relatório de resgates do App Store Connect)
  const rec = d.recent || [];
  $('recent').innerHTML = rec.map(x => `<li><span>${dmy(x.date)}</span><span class="st ok">${x.count} ${esc((D[lang] || D.pt).subs[x.count === 1 ? 0 : 1])}</span></li>`).join('');
  $('recent-empty').hidden = rec.length > 0;

  $('d-updated').textContent = d.synced_through
    ? t('synced', { d: dmy(d.synced_through) })
    : t('syncing');
}

// ---------- trocar senha ----------
const pf = $('pw-form');
pf.addEventListener('submit', async e => {
  e.preventDefault();
  const msg = $('pw-msg'); msg.hidden = true; msg.className = 'msg';
  if (pf.new.value.length < 8) { msg.textContent = t('pw_short'); msg.className = 'msg err'; msg.hidden = false; return; }
  const btn = pf.querySelector('button[type="submit"]'); btn.disabled = true;
  try {
    const r = await rpc('amb_change_password', { p_token: token, p_old: pf.old.value, p_new: pf.new.value });
    if (r.ok) { msg.textContent = t('pw_ok'); pf.reset(); }
    else if (r.error === 'session') { token = null; store(null); view('login'); return; }
    else { msg.textContent = r.error === 'wrong_password' ? t('pw_wrong') : t('pw_short'); msg.className = 'msg err'; }
  } catch (x) { msg.textContent = t('pw_fail'); msg.className = 'msg err'; }
  finally { msg.hidden = false; btn.disabled = false; }
});

const langSel = $('lang');
if (langSel) langSel.addEventListener('change', () => { lang = langSel.value; lsSet('anatomify_lang', lang); applyLang(); });
applyLang();
load();
}
