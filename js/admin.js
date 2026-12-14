// Admin dos embaixadores. Tudo passa por funções do Supabase (adm_*) que exigem a sessão do admin;
// sem sessão válida elas não devolvem nada. A sessão fica só nesta aba (sessionStorage) e dura 12 horas.
{
const SB_URL = 'https://smytwdstipfzluwaroua.supabase.co';
const SB_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNteXR3ZHN0aXBmemx1d2Fyb3VhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzczODYwOTgsImV4cCI6MjA5Mjk2MjA5OH0.qNJmWUhH_Kcyr02T5qzGsHIEEJglTq9PpIam2LQ26og';
const TOKEN_KEY = 'anatomify_admin_token';
const APP_ID = '6783918139';

const $ = id => document.getElementById(id);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const money = (v, cur) => { try { return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: cur || 'BRL' }).format(+v || 0); } catch (e) { return `${cur} ${(+v || 0).toFixed(2)}`; } };
const dmy = iso => { if (!iso) return '—'; const [y, m, d] = String(iso).slice(0, 10).split('-'); return `${d}/${m}/${y}`; };
const MONTHS = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const ym = s => { const [y, m] = String(s).split('-').map(Number); return `${MONTHS[m - 1]} de ${y}`; };
const todayIso = () => { const d = new Date(); return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); };

// país → moeda (dá para trocar a moeda à mão no formulário)
const COUNTRIES = [
  ['BR', 'Brasil', 'BRL'], ['PT', 'Portugal', 'EUR'], ['US', 'Estados Unidos', 'USD'], ['FR', 'França', 'EUR'], ['ES', 'Espanha', 'EUR'],
  ['IT', 'Itália', 'EUR'], ['DE', 'Alemanha', 'EUR'], ['AT', 'Áustria', 'EUR'], ['BE', 'Bélgica', 'EUR'], ['NL', 'Países Baixos', 'EUR'],
  ['IE', 'Irlanda', 'EUR'], ['LU', 'Luxemburgo', 'EUR'], ['CH', 'Suíça', 'CHF'], ['GB', 'Reino Unido', 'GBP'], ['CA', 'Canadá', 'CAD'],
  ['AU', 'Austrália', 'AUD'], ['MX', 'México', 'MXN'], ['AR', 'Argentina', 'ARS'], ['CL', 'Chile', 'CLP'], ['CO', 'Colômbia', 'COP'],
  ['PE', 'Peru', 'PEN'], ['UY', 'Uruguai', 'UYU'], ['PY', 'Paraguai', 'PYG'], ['AO', 'Angola', 'AOA'], ['MZ', 'Moçambique', 'MZN'],
  ['CV', 'Cabo Verde', 'CVE'], ['JP', 'Japão', 'JPY'],
];
const countryName = cc => (COUNTRIES.find(c => c[0] === cc) || [cc, cc])[1];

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
    setTimeout(() => { rpc('adm_logout', { p_token: old }).catch(() => {}); }, 0);
  }
}
// Voltar pelo botão "Voltar" pode reabrir a página guardada na memória do navegador: pede login de novo.
window.addEventListener('pageshow', e => {
  if (!e.persisted || !token) return;
  const old = token; token = null; store(null);
  rpc('adm_logout', { p_token: old }).catch(() => {}).finally(() => location.reload());
});
let data = null;

async function rpc(fn, args) {
  const r = await fetch(`${SB_URL}/rest/v1/rpc/${fn}`, {
    method: 'POST',
    headers: { apikey: SB_KEY, Authorization: `Bearer ${SB_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(args),
  });
  if (!r.ok) throw new Error('http ' + r.status);
  return r.json();
}
// chamada autenticada: se a sessão caiu, volta para o login
async function call(fn, args = {}) {
  const r = await rpc(fn, { p_token: token, ...args });
  if (r && r.error === 'session') { token = null; store(null); view('login'); throw new Error('session'); }
  return r;
}

let toastTimer;
function toast(msg) { const t = $('toast'); t.textContent = msg; t.hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(() => { t.hidden = true; }, 2400); }
async function copy(text, ok) { try { await navigator.clipboard.writeText(text); toast(ok); } catch (e) { window.prompt('Copie:', text); } }

function view(name) {
  ['setup', 'login', 'dash'].forEach(v => { $('v-' + v).hidden = v !== name; });
  $('logout').hidden = name !== 'dash';
  $('refresh').hidden = name !== 'dash';
}

$$('[data-toggle-pw]').forEach(b => b.addEventListener('click', () => {
  const i = b.parentElement.querySelector('input');
  const show = i.type === 'password';
  i.type = show ? 'text' : 'password';
  b.querySelector('img').src = show ? '/assets/hide.webp' : '/assets/show.webp';
  b.setAttribute('aria-label', show ? 'Ocultar senha' : 'Mostrar senha');
}));
function err(el, msg) { el.textContent = msg; el.hidden = !msg; }

// ---------- primeiro acesso ----------
const setupTok = (location.hash.match(/^#setup=([a-f0-9]{20,})$/) || [])[1];
if (setupTok) history.replaceState(null, '', location.pathname);
$('setup-form').addEventListener('submit', async e => {
  e.preventDefault();
  const f = e.target, box = $('setup-err');
  err(box, '');
  if (f.p1.value.length < 10) return err(box, 'A senha precisa ter pelo menos 10 caracteres.');
  if (f.p1.value !== f.p2.value) return err(box, 'As duas senhas não são iguais.');
  const btn = f.querySelector('button[type="submit"]'); btn.disabled = true;
  try {
    const r = await rpc('adm_setup', { p_setup: setupTok, p_password: f.p1.value });
    if (r.ok) { token = r.token; store(token); f.reset(); toast('Senha criada'); await load(); return; }
    err(box, r.error === 'too_short' ? 'A senha precisa ter pelo menos 10 caracteres.' : 'Este link já foi usado ou expirou. Peça um novo.');
  } catch (x) { err(box, 'Não conseguimos conectar agora. Tente de novo.'); }
  finally { btn.disabled = false; }
});

// ---------- login ----------
$('login-form').addEventListener('submit', async e => {
  e.preventDefault();
  const f = e.target, box = $('login-err');
  err(box, '');
  if (!f.email.value.trim() || !f.password.value) return err(box, 'Preencha e-mail e senha.');
  const btn = f.querySelector('button[type="submit"]'); btn.disabled = true; btn.textContent = 'Entrando…';
  try {
    const r = await rpc('adm_login', { p_email: f.email.value.trim(), p_password: f.password.value });
    if (r.ok) { token = r.token; store(token); f.reset(); await load(); return; }
    err(box, r.error === 'locked' ? 'Muitas tentativas erradas. Espere 15 minutos.' : 'E-mail ou senha incorretos.');
  } catch (x) { err(box, 'Não conseguimos conectar agora. Tente de novo.'); }
  finally { btn.disabled = false; btn.textContent = 'Entrar'; }
});
$('logout').addEventListener('click', async () => {
  const t = token; token = null; store(null); view('login');
  try { await rpc('adm_logout', { p_token: t }); } catch (e) { /* já saiu aqui */ }
});
$('refresh').addEventListener('click', () => load().then(() => toast('Atualizado')));

// ---------- painel ----------
async function load() {
  if (!token) { view(setupTok ? 'setup' : 'login'); return; }
  document.body.classList.add('loading');
  try {
    const r = await call('adm_overview');
    if (!r.ok) { view('login'); return; }
    data = r; render(r); view('dash');
  } catch (e) {
    if (e.message !== 'session') { view('login'); err($('login-err'), 'Não conseguimos carregar o painel agora. Tente de novo.'); }
  } finally { document.body.classList.remove('loading'); }
}

const sumBy = (rows, key) => rows.reduce((acc, r) => { acc[r.currency] = (acc[r.currency] || 0) + +r[key]; return acc; }, {});
const moneyMix = obj => Object.keys(obj).length ? Object.entries(obj).map(([c, v]) => money(v, c)).join(' + ') : money(0, 'BRL');

function render(d) {
  const ambs = d.ambassadors || [], pays = d.payables || [];
  $('sync-line').textContent = d.synced_through
    ? `Dados da Apple até ${dmy(d.synced_through)}. A sincronização roda todo dia às 10h10.`
    : 'A sincronização com a Apple ainda não trouxe dados.';
  const se = d.sync_errors || [];
  err($('sync-err'), se.length ? `A Apple respondeu com erro em ${se.length} dia(s) recentes (${se.map(x => dmy(x.date)).join(', ')}). Normalmente se resolve sozinho no dia seguinte.` : '');

  $('k-month').textContent = ambs.reduce((s, a) => s + +a.month_subs, 0);
  $('k-total').textContent = ambs.reduce((s, a) => s + +a.total_subs, 0);
  $('k-active').textContent = ambs.filter(a => a.active).length;
  const owed = sumBy(pays, 'amount');
  $('k-owed').textContent = Object.keys(owed).length ? moneyMix(owed) : money(0, 'BRL');
  const late = pays.filter(p => p.overdue);
  $('k-owed-l').textContent = late.length ? `a pagar, ${late.length} atrasado(s)` : 'a pagar';

  // a pagar
  $('t-pay').querySelector('tbody').innerHTML = pays.map((p, i) => `<tr>
      <td class="who"><b>${esc(p.name)}</b><small>${esc(p.code)}</small></td>
      <td>${esc(ym(p.month))}</td>
      <td class="num">${p.subs}</td>
      <td class="num"><b>${esc(money(p.amount, p.currency))}</b></td>
      <td class="${p.overdue ? 'late' : ''}">${p.overdue ? 'Atrasado: ' : 'Até '}${dmy(p.payout_date)}</td>
      <td class="acts"><button class="btn mini" type="button" data-pay="${i}">Marcar como pago</button></td></tr>`).join('');
  $('pay-empty').hidden = pays.length > 0;
  $$('[data-pay]').forEach(b => b.addEventListener('click', () => {
    const p = pays[+b.dataset.pay];
    const a = ambs.find(x => x.id === p.id);
    openPay(a || p, p.month, p.amount, p.currency, p.subs);
  }));

  // embaixadores
  $('t-amb').querySelector('tbody').innerHTML = ambs.map((a, i) => `<tr class="${a.active ? '' : 'off'}">
      <td class="who"><b>${esc(a.name)}</b><small>${esc(a.username)}${a.active ? '' : ' · inativo'}</small></td>
      <td><span class="codetag">${esc(a.code)}</span></td>
      <td>${esc(countryName(a.country))} <small class="small">${esc(a.currency)}</small></td>
      <td class="num">${a.month_subs}</td>
      <td class="num">${a.total_subs}</td>
      <td class="num">${esc(money(a.owed, a.currency))}</td>
      <td class="num">${esc(money(a.paid, a.currency))}</td>
      <td>${a.last_sub ? dmy(a.last_sub) : '—'}</td>
      <td class="acts">
        <button class="btn mini ghost" type="button" data-hist="${i}" aria-expanded="false">Meses</button>
        <button class="btn mini ghost" type="button" data-view="${i}">Ver como ele</button>
        <button class="btn mini ghost" type="button" data-edit="${i}">Editar</button>
        <button class="btn mini ghost" type="button" data-reset="${i}">Nova senha</button>
      </td></tr>
      <tr class="hist" id="hist-${i}" hidden><td colspan="9">${histTable(a)}</td></tr>`).join('');
  $('amb-empty').hidden = ambs.length > 0;
  $$('[data-hist]').forEach(b => b.addEventListener('click', () => {
    const row = $('hist-' + b.dataset.hist); row.hidden = !row.hidden; b.setAttribute('aria-expanded', String(!row.hidden));
  }));
  $$('[data-view]').forEach(b => b.addEventListener('click', () => viewAs(ambs[+b.dataset.view])));
  $$('[data-edit]').forEach(b => b.addEventListener('click', () => openAmb(ambs[+b.dataset.edit])));
  $$('[data-reset]').forEach(b => b.addEventListener('click', () => resetPw(ambs[+b.dataset.reset])));
  $$('[data-hpay]').forEach(b => b.addEventListener('click', () => {
    const a = ambs.find(x => x.id === b.dataset.amb); const m = a.months.find(x => x.month === b.dataset.hpay);
    openPay(a, m.month, m.amount, a.currency, m.subs);
  }));
  $$('[data-unpay]').forEach(b => b.addEventListener('click', () => unpay(ambs.find(x => x.id === b.dataset.amb), b.dataset.unpay)));

  const un = d.unassigned || [];
  $('unassigned').hidden = !un.length;
  $('unassigned-list').innerHTML = un.map(u => `<li>${esc(u.code)}: ${u.n} assinatura${u.n === 1 ? '' : 's'} (última em ${dmy(u.last)})</li>`).join('');

  // últimas assinaturas
  const rec = d.recent || [];
  $('recent').innerHTML = rec.map(r => `<li><span class="who"><b>${dmy(r.date)}</b><small>${esc(r.name || 'sem embaixador')} · ${esc(r.code)} · ${esc(r.territory)}</small></span><span class="st ok">${r.n} assinatura${r.n === 1 ? '' : 's'}</span></li>`).join('');
  $('recent-empty').hidden = rec.length > 0;

  // inscrições
  const apps = d.applications || [];
  const F = [['E-mail', 'email'], ['Instagram', 'instagram', '@'], ['TikTok', 'tiktok', '@'], ['Número', 'whatsapp'], ['Curso', 'course'], ['Faculdade', 'university'], ['Período', 'semester'], ['Seguidores', 'followers'], ['Idioma', 'lang'], ['Mensagem', 'message']];
  $('apps').innerHTML = apps.map(a => `<details class="app"><summary><b>${esc(a.name)}</b><small>${dmy(a.created_at)}</small></summary>
      <dl>${F.filter(([, k]) => a[k]).map(([l, k, p]) => `<dt>${l}</dt><dd>${k === 'email' ? `<a href="mailto:${esc(a.email)}">${esc(a.email)}</a>` : k === 'instagram' ? `<a href="https://instagram.com/${encodeURIComponent(a.instagram)}" target="_blank" rel="noopener">@${esc(a.instagram)}</a>` : esc((p || '') + a[k])}</dd>`).join('')}</dl></details>`).join('');
  $('apps-empty').hidden = apps.length > 0;
}

function histTable(a) {
  const ms = a.months || [];
  if (!ms.length) return '<p class="small">Nenhuma assinatura com este código ainda.</p>';
  return `<table><thead><tr><th>Mês</th><th>Assinaturas</th><th>Valor</th><th>Pagamento</th><th></th></tr></thead><tbody>${ms.map(m => `<tr>
    <td>${esc(ym(m.month))}</td><td>${m.subs}</td><td>${esc(money(m.paid_at ? (m.paid_amount ?? m.amount) : m.amount, a.currency))}</td>
    <td>${m.paid_at ? `<span class="st paid">Pago em ${dmy(m.paid_at)}</span>` : m.subs ? `<span class="st due">Prazo ${dmy(m.payout_date)}</span>` : '—'}</td>
    <td class="acts">${m.paid_at
      ? `<button class="btn mini danger" type="button" data-unpay="${esc(m.month)}" data-amb="${esc(a.id)}">Desfazer pagamento</button>`
      : m.subs ? `<button class="btn mini" type="button" data-hpay="${esc(m.month)}" data-amb="${esc(a.id)}">Marcar como pago</button>` : ''}</td></tr>`).join('')}</tbody></table>`;
}

// ---------- marcar como pago ----------
const dPay = $('dlg-pay'), pf = $('pay-form');
let payCtx = null;
function openDlg(d) { if (typeof d.showModal === 'function') d.showModal(); else d.setAttribute('open', ''); }
function closeDlg(d) { if (typeof d.close === 'function') d.close(); else d.removeAttribute('open'); }
$$('dialog').forEach(d => {
  $$('[data-close]', d).forEach(b => b.addEventListener('click', () => closeDlg(d)));
  d.addEventListener('click', e => { if (e.target === d) closeDlg(d); });
});
function openPay(a, month, amount, cur, subs) {
  payCtx = { id: a.id, month };
  $('pay-what').textContent = `${a.name} (${a.code}): ${subs} assinatura${subs === 1 ? '' : 's'} de ${ym(month)}.`;
  $('pay-cur').textContent = `(${cur})`;
  pf.amount.value = (+amount).toFixed(2);
  pf.paid_at.value = todayIso();
  pf.note.value = '';
  err($('pay-err'), '');
  openDlg(dPay);
}
pf.addEventListener('submit', async e => {
  e.preventDefault();
  const amount = parseFloat(pf.amount.value);
  if (!(amount >= 0) || !pf.paid_at.value) return err($('pay-err'), 'Confira o valor e a data.');
  const btn = pf.querySelector('button[type="submit"]'); btn.disabled = true;
  try {
    const r = await call('adm_mark_paid', { p_amb: payCtx.id, p_month: payCtx.month, p_amount: amount, p_paid_at: pf.paid_at.value, p_note: pf.note.value });
    if (!r.ok) return err($('pay-err'), 'Não deu para salvar. Confira os dados.');
    closeDlg(dPay); toast('Pagamento registrado'); await load();
  } catch (x) { if (x.message !== 'session') err($('pay-err'), 'Sem conexão. Tente de novo.'); }
  finally { btn.disabled = false; }
});
async function unpay(a, month) {
  if (!window.confirm(`Desfazer o pagamento de ${a.name} referente a ${ym(month)}? Ele volta a aparecer como "a pagar".`)) return;
  try { const r = await call('adm_unmark_paid', { p_amb: a.id, p_month: month }); if (r.ok) { toast('Pagamento desfeito'); await load(); } }
  catch (x) { if (x.message !== 'session') toast('Sem conexão. Tente de novo.'); }
}

// ---------- ver como o embaixador ----------
async function viewAs(a) {
  const w = window.open('about:blank', '_blank'); // abre já, para o navegador não bloquear
  try {
    const r = await call('adm_view_as', { p_amb: a.id });
    if (!r.ok) throw new Error(r.error);
    const url = `/embaixador/?lang=pt#view=${r.token}`;
    if (w) { w.opener = null; w.location.href = url; } else location.href = url;
  } catch (x) { if (w) w.close(); if (x.message !== 'session') toast('Não deu para abrir o painel dele.'); }
}

// ---------- cadastrar / editar ----------
const dAmb = $('dlg-amb'), af = $('amb-form');
let editId = null;
$('f-country').innerHTML = COUNTRIES.map(([cc, n]) => `<option value="${cc}">${esc(n)}</option>`).join('');
af.country.addEventListener('change', () => { const c = COUNTRIES.find(x => x[0] === af.country.value); if (c) af.currency.value = c[2]; });
af.name.addEventListener('input', () => {
  if (editId || af.username.dataset.touched) return;
  af.username.value = af.name.value.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim().replace(/\s+/g, '.').replace(/[^a-z0-9._-]/g, '').slice(0, 40);
});
af.username.addEventListener('input', () => { af.username.dataset.touched = '1'; });
af.code.addEventListener('input', () => { af.code.value = af.code.value.toUpperCase().replace(/[^A-Z0-9]/g, ''); });
af.currency.addEventListener('input', () => { af.currency.value = af.currency.value.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 3); });
function stepAmb(name) { $$('[data-step]', dAmb).forEach(el => { el.hidden = el.dataset.step !== name; }); }
$('new-amb').addEventListener('click', () => openAmb(null));
function openAmb(a) {
  editId = a ? a.id : null;
  af.reset(); delete af.username.dataset.touched;
  $('amb-h').textContent = a ? `Editar ${a.name}` : 'Novo embaixador';
  af.country.value = a ? a.country : 'BR';
  af.currency.value = a ? a.currency : 'BRL';
  if (a) {
    af.name.value = a.name; af.username.value = a.username; af.code.value = a.code; af.fee.value = (+a.fee).toFixed(2);
    af.lag.value = a.lag; af.starts_on.value = a.starts_on || ''; af.ends_on.value = a.ends_on || ''; af.active.checked = !!a.active;
  } else { af.fee.value = '10.00'; af.lag.value = 2; af.starts_on.value = todayIso(); }
  err($('amb-err'), '');
  stepAmb('form'); openDlg(dAmb);
  setTimeout(() => af.name.focus(), 50);
}
const AMB_ERR = { username_taken: 'Este usuário já existe. Escolha outro.', code_taken: 'Este código já é de outro embaixador.', invalid: 'Confira os campos: usuário (letras, números, ponto), código (só letras e números), moeda com 3 letras.' };
af.addEventListener('submit', async e => {
  e.preventDefault();
  const btn = af.querySelector('button[type="submit"]'); btn.disabled = true;
  try {
    const r = await call('adm_save_ambassador', {
      p_id: editId, p_name: af.name.value.trim(), p_username: af.username.value.trim(), p_code: af.code.value.trim(),
      p_country: af.country.value, p_currency: af.currency.value.trim(), p_fee: parseFloat(af.fee.value),
      p_lag: parseInt(af.lag.value, 10), p_starts_on: af.starts_on.value || null, p_ends_on: af.ends_on.value || null, p_active: af.active.checked,
    });
    if (!r.ok) return err($('amb-err'), AMB_ERR[r.error] || 'Não deu para salvar.');
    if (r.temp_password) showCred('Conta criada', af.name.value.trim(), af.username.value.trim(), r.temp_password, af.code.value.trim());
    else { closeDlg(dAmb); toast('Salvo'); }
    await load();
  } catch (x) { if (x.message !== 'session') err($('amb-err'), 'Sem conexão. Tente de novo.'); }
  finally { btn.disabled = false; }
});
function showCred(title, name, username, pw, code) {
  $('cred-h').textContent = title;
  const first = name.split(' ')[0];
  const msg = `Oi, ${first}! Aqui está o seu acesso à área do embaixador do Anatomify:\n\nhttps://anatomify.app/embaixador/\nUsuário: ${username}\nSenha: ${pw}\n\nSeu código: ${code}\nLink para divulgar: https://apps.apple.com/redeem?ctx=offercodes&id=${APP_ID}&code=${code}\n\nDá para trocar a senha lá dentro, em "Trocar minha senha".`;
  $('cred-text').textContent = msg;
  $('cred-copy').onclick = () => copy(msg, 'Mensagem copiada');
  stepAmb('cred'); openDlg(dAmb);
}
async function resetPw(a) {
  if (!window.confirm(`Gerar uma senha nova para ${a.name}? A senha atual dele para de funcionar na hora.`)) return;
  try {
    const r = await call('adm_reset_password', { p_amb: a.id });
    if (r.ok) showCred('Senha nova gerada', a.name, a.username, r.temp_password, a.code);
  } catch (x) { if (x.message !== 'session') toast('Sem conexão. Tente de novo.'); }
}

// ---------- senha do admin ----------
const pwf = $('pw-form');
pwf.addEventListener('submit', async e => {
  e.preventDefault();
  const msg = $('pw-msg'); msg.className = 'msg';
  const show = (t, bad) => { msg.textContent = t; msg.className = bad ? 'msg err' : 'msg'; msg.hidden = false; };
  if (pwf.new.value.length < 10) return show('A nova senha precisa ter pelo menos 10 caracteres.', true);
  const btn = pwf.querySelector('button[type="submit"]'); btn.disabled = true;
  try {
    const r = await call('adm_change_password', { p_old: pwf.old.value, p_new: pwf.new.value });
    if (r.ok) { show('Senha alterada.'); pwf.reset(); }
    else show(r.error === 'wrong_password' ? 'A senha atual está errada.' : 'A nova senha precisa ter pelo menos 10 caracteres.', true);
  } catch (x) { if (x.message !== 'session') show('Sem conexão. Tente de novo.', true); }
  finally { btn.disabled = false; }
});

if (setupTok && !token) view('setup'); else load();
}
