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
const brl = n => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(+n || 0);
const MONTHS = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
const MONTHS_LONG = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const ymLabel = (ym, long) => { const [y, m] = ym.split('-').map(Number); return long ? `${MONTHS_LONG[m - 1]} de ${y}` : `${MONTHS[m - 1]}/${String(y).slice(2)}`; };
const dmy = iso => { if (!iso) return ''; const [y, m, d] = String(iso).slice(0, 10).split('-'); return `${d}/${m}/${y}`; };
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// A sessão fica só nesta aba (sessionStorage): fechou a aba ou abriu outra, pede login de novo.
try { localStorage.removeItem(TOKEN_KEY); } catch (e) { /* versões antigas guardavam aqui */ }
function store(v) { try { if (v) sessionStorage.setItem(TOKEN_KEY, v); else sessionStorage.removeItem(TOKEN_KEY); } catch (e) { /* sem armazenamento */ } }
function stored() { try { return sessionStorage.getItem(TOKEN_KEY); } catch (e) { return null; } }
let token = stored();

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
  catch (e) { window.prompt('Copie:', text); }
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
  b.setAttribute('aria-label', show ? 'Ocultar senha' : 'Mostrar senha');
}));
lf.addEventListener('submit', async e => {
  e.preventDefault();
  const err = $('login-err'); err.hidden = true;
  const u = lf.username.value.trim(), p = lf.password.value;
  if (!u || !p) { err.textContent = 'Preencha usuário e senha.'; err.hidden = false; return; }
  const btn = lf.querySelector('button[type="submit"]'); btn.disabled = true; btn.textContent = 'Entrando…';
  try {
    const r = await rpc('amb_login', { p_username: u, p_password: p });
    if (r && r.ok) { token = r.token; store(token); lf.reset(); await load(); return; }
    err.textContent = r && r.error === 'locked'
      ? 'Muitas tentativas erradas. Espere 15 minutos e tente de novo.'
      : 'Usuário ou senha incorretos.';
    err.hidden = false;
  } catch (x) {
    err.textContent = 'Não conseguimos conectar agora. Confira sua internet e tente de novo.';
    err.hidden = false;
  } finally { btn.disabled = false; btn.textContent = 'Entrar'; }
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
    const err = $('login-err'); err.textContent = 'Não conseguimos carregar seu painel agora. Tente de novo em instantes.'; err.hidden = false;
  } finally { document.body.classList.remove('loading'); }
}

function render(d) {
  const first = String(d.name || '').split(' ')[0];
  $('d-hello').textContent = first ? `Olá, ${first}` : 'Olá!';
  $('d-code').textContent = d.code;
  const link = `https://apps.apple.com/redeem?ctx=offercodes&id=${APP_ID}&code=${encodeURIComponent(d.code)}`;
  $('d-link').textContent = link;
  $('d-code').onclick = () => copy(d.code, 'Código copiado');
  $('d-copylink').onclick = $('d-copylink2').onclick = () => copy(link, 'Link copiado');
  $('r-fee').textContent = `Cada assinatura anual paga com o seu código vale ${brl(d.fee)}, pago uma única vez por assinante.`;
  if (d.starts_on || d.ends_on) {
    $('r-term').hidden = false;
    $('r-term').textContent = 'Vigência do programa: ' + [d.starts_on && 'de ' + dmy(d.starts_on), d.ends_on && 'até ' + dmy(d.ends_on)].filter(Boolean).join(' ') + '.';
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
    $('k-next').textContent = dmy(nextM.payout_date).slice(0, 5);
    $('k-next-l').textContent = `próximo pagamento: ${brl(sameDate)}`;
  } else {
    $('k-next').textContent = '—';
    $('k-next-l').textContent = 'próximo pagamento';
  }

  // gráfico: últimos 12 meses
  const last = months.slice(-12);
  const max = Math.max(1, ...last.map(m => m.subs));
  const cur = last.length ? last[last.length - 1].month : '';
  $('bars').innerHTML = last.map(m => {
    const h = m.subs ? Math.max(6, Math.round(m.subs / max * 100)) : 2;
    return `<div class="bar${m.month === cur ? ' cur' : ''}${m.subs ? '' : ' zero'}" title="${esc(ymLabel(m.month, true))}: ${m.subs}"><b>${m.subs}</b><i style="height:${h}%"></i><span>${esc(ymLabel(m.month))}</span></div>`;
  }).join('');
  $('bars').setAttribute('aria-label', 'Assinaturas por mês: ' + last.map(m => `${ymLabel(m.month, true)}, ${m.subs}`).join('; '));
  $('empty').hidden = total > 0;

  // tabela
  $('t-months').innerHTML = months.slice().reverse().map(m => {
    let st;
    if (m.paid_at) st = `<span class="st paid">Pago em ${dmy(m.paid_at)}</span>`;
    else if (m.subs > 0) st = `<span class="st due">Previsto para ${dmy(m.payout_date)}</span>`;
    else st = '<span class="st none">—</span>';
    const ref = m.refunded ? ` <small class="small">(${m.refunded} reembolso${m.refunded > 1 ? 's' : ''})</small>` : '';
    return `<tr><td>${esc(ymLabel(m.month, true))}</td><td>${m.subs}<span class="m"> assinatura${m.subs === 1 ? '' : 's'}</span>${ref}</td><td>${brl(m.paid_at ? (m.paid_amount ?? m.amount) : m.amount)}</td><td>${st}</td></tr>`;
  }).join('');

  // últimas assinaturas (por dia, a partir do relatório de resgates do App Store Connect)
  const rec = d.recent || [];
  $('recent').innerHTML = rec.map(x => `<li><span>${dmy(x.date)}</span><span class="st ok">${x.count} assinatura${x.count === 1 ? '' : 's'}</span></li>`).join('');
  $('recent-empty').hidden = rec.length > 0;

  $('d-updated').textContent = d.synced_through
    ? `Dados do App Store Connect até ${dmy(d.synced_through)}. Atualizamos todo dia de manhã; a Apple libera os resgates com cerca de 1 dia de atraso.`
    : 'A sincronização com o App Store Connect está sendo ativada. Os números aparecem aqui assim que o primeiro relatório chegar.';
}

// ---------- trocar senha ----------
const pf = $('pw-form');
pf.addEventListener('submit', async e => {
  e.preventDefault();
  const msg = $('pw-msg'); msg.hidden = true; msg.className = 'msg';
  if (pf.new.value.length < 8) { msg.textContent = 'A nova senha precisa ter pelo menos 8 caracteres.'; msg.className = 'msg err'; msg.hidden = false; return; }
  const btn = pf.querySelector('button'); btn.disabled = true;
  try {
    const r = await rpc('amb_change_password', { p_token: token, p_old: pf.old.value, p_new: pf.new.value });
    if (r.ok) { msg.textContent = 'Senha alterada.'; pf.reset(); }
    else if (r.error === 'session') { token = null; store(null); view('login'); return; }
    else { msg.textContent = r.error === 'wrong_password' ? 'A senha atual está errada.' : 'A nova senha precisa ter pelo menos 8 caracteres.'; msg.className = 'msg err'; }
  } catch (x) { msg.textContent = 'Não conseguimos salvar agora. Tente de novo.'; msg.className = 'msg err'; }
  finally { msg.hidden = false; btn.disabled = false; }
});

load();
}
