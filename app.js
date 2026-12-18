{
/* ================= utilidades ================= */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch (e) { return d } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)) } catch (e) {} } };
const D = Object.assign({ profile: null, level: 'int', theme: 'pop', lang: 'pt', name: '', interests: [], instr: false, seen: {}, quiz: {}, golpes: {}, contrast: false, fs: 100, diag: { a: {}, meta: {} }, diagDone: false, tr: {}, medals: [], labFix: false, qround: {}, qdraw: {}, qpass: {}, consent: null }, store.get('lab2', {}));
const save = () => store.set('lab2', D);
if (D.qv !== 2) { D.quiz = {}; D.qround = {}; D.qdraw = {}; D.qv = 2; save() } /* banco de questões refeito em casos: respostas antigas não valem mais */
let L = I18N[D.lang], T = THEMES[D.theme];
const MOD = Object.fromEntries(MODULES.map(m => [m.id, m]));
const main = $('#conteudo');
function seeded(str) { let h = 1779033703; for (const ch of str) h = Math.imul(h ^ ch.charCodeAt(0), 3432918353); return () => { h = Math.imul(h ^ h >>> 16, 2246822507); h = Math.imul(h ^ h >>> 13, 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296 } }
let R = Math.random;
const pick = a => a[Math.floor(R() * a.length)], rnd = (a, b) => a + Math.floor(R() * (b - a + 1));
const en = () => D.lang === 'en';
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove('on'), 2600) }
async function copy(txt) { try { await navigator.clipboard.writeText(txt); toast(L.copied) } catch (e) { toast(en() ? 'Could not copy; select the text manually.' : 'Não consegui copiar; selecione o texto manualmente.') } }

/* ================= capacidades (IA e downloads) ================= */
let AI = null, DL = null;
(async () => { await null; try { if (typeof window.claude?.use === 'function') { AI = await window.claude.use('sample'); DL = await window.claude.use('downloads') } } catch (e) {} aiBadge(); if (/^(m-|laboratorio)/.test(location.hash.slice(1))) render() })();
function aiBadge() { const b = $('#aiBadge'); b.hidden = false; b.textContent = AI ? L.aiOn : (en() ? 'Scripted guide' : 'Guia roteirizado'); b.title = AI ? '' : L.aiOff }
async function saveFile(name, data) { if (!DL) { try { const b = data instanceof Blob ? data : new Blob([data], { type: name.endsWith('.csv') ? 'text/csv' : name.endsWith('.png') ? 'image/png' : 'text/markdown' }); const u = URL.createObjectURL(b), a = document.createElement('a'); a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000); toast(L.saved) } catch (e) { toast(L.unavailable) } return } try { await DL.save({ filename: name, data }); toast(L.saved) } catch (e) { toast(e?.code === 'declined' ? L.declined : L.unavailable) } }
function sys() {
  return `Você é ${T.guide.name}, ${T.guide.role}, guia do laboratório educativo "Como NÃO fazer" sobre LGPD, GDPR, segurança da informação (ISO/IEC 27001/27701, OWASP) e engenharia social. O universo do aluno é "${T.label.pt}" (país fictício ${T.country}); use humor leve e o vocabulário desse universo, sem citar personagens, marcas ou obras protegidas. Perfil do aluno: ${L.profiles[D.profile] || 'não informado'}. Nível: ${I18N.pt.levels[D.level]}. ${D.level === 'adv' ? 'Cite artigos, resoluções e controles com precisão.' : D.level === 'ini' ? 'Use linguagem simples, sem jargão; um exemplo do cotidiano.' : 'Cite os artigos principais.'} Responda em ${en() ? 'inglês' : 'português do Brasil'}, em no máximo 140 palavras. Use apenas exemplos fictícios. Não dê parecer jurídico sobre casos reais; recomende um profissional quando for o caso. Se não souber, diga. Contexto normativo útil: comunicação de incidente à ANPD em 3 dias úteis (Res. CD/ANPD 15/2024); cláusulas-padrão de transferência internacional (Res. CD/ANPD 19/2024); ECA Digital (Lei 15.211/2025) em vigor desde 17/03/2026; PL 2338/2023 (IA) aprovado no Senado e em análise na Câmara.`
}
async function ask(question, ctx, out) {
  if (!AI) { out.textContent = kb(question); return }
  out.textContent = L.thinking;
  try {
    const r = await AI(`${sys()}\n\nContexto atual: ${ctx}\n\nPergunta do aluno: ${question}`, { cache: false, onText: ({ text }) => { out.textContent = text } });
    out.textContent = r.text;
  } catch (e) {
    if (e?.code === 'not_granted') { AI = null; aiBadge() }
    out.textContent = (e?.code === 'rate_limited' ? (en() ? 'Too many questions; wait a moment. ' : 'Muitas perguntas seguidas; aguarde um instante. ') : '') + kb(question);
  }
}
const KB = [
  [['sensível', 'sensivel', 'sensitive'], 'Dado sensível (LGPD art. 5º, II): origem racial ou étnica, religião, opinião política, filiação sindical, saúde, vida sexual, dado genético ou biométrico. Regras mais rígidas no art. 11.'],
  [['base legal', 'bases legais', 'legal basis'], 'A LGPD tem 10 bases legais (art. 7º) e o GDPR, 6 (art. 6). Consentimento é só uma delas; no setor público, execução de políticas públicas é comum.'],
  [['consent', 'cookie'], 'Consentimento: livre, informado, inequívoco, para finalidade determinada e revogável com facilidade (LGPD arts. 5º XII e 8º). Caixa pré-marcada não vale.'],
  [['mascar', 'anonimiz', 'pseudonim', 'mask'], 'Mascarar esconde parte do dado na tela; pseudonimizar troca o identificador por um código reversível com informação guardada à parte; anonimizar impede a reidentificação por meios razoáveis (dado anonimizado sai da LGPD, art. 12).'],
  [['incidente', 'vazamento', 'breach'], 'Incidente com risco relevante: comunicar ANPD e titulares em 3 dias úteis (Res. CD/ANPD 15/2024; LGPD art. 48). GDPR: 72 horas à autoridade.'],
  [['encarregado', 'dpo'], 'O encarregado é o canal entre controlador, titulares e ANPD (art. 41; Res. CD/ANPD 18/2024). O contato deve ser público.'],
  [['gdpr', 'diferen'], 'LGPD e GDPR compartilham princípios e direitos. Diferenças: bases legais (10 × 6), multas (até 2% do faturamento no Brasil, limitado a R$ 50 milhões por infração; até €20 mi ou 4% global na UE) e prazos de incidente.'],
  [['golpe', 'phishing', 'scam', 'engenharia'], 'Engenharia social explora urgência, autoridade, medo e ganho fácil. Nunca passe códigos; procure o canal oficial por conta própria.'],
  [['criança', 'crianca', 'child'], 'Dados de crianças: melhor interesse (art. 14), Enunciado CD/ANPD 1/2023 e ECA Digital (Lei 15.211/2025), que veda perfilamento para publicidade.'],
  [['transfer', 'exterior', 'nuvem'], 'Transferência internacional exige mecanismo do art. 33, como as cláusulas-padrão da Res. CD/ANPD 19/2024.'],
  [['ia', 'inteligência', 'algoritmo', 'ai '], 'Decisões automatizadas: direito a revisão e a critérios (LGPD art. 20; GDPR art. 22). PL 2338/2023 segue na Câmara.'],
  [['ripd', 'impacto', 'dpia'], 'RIPD (art. 38): avaliação antes de tratamentos de alto risco, com o encarregado. No GDPR, DPIA do art. 35.']
];
function kb(q) { const s = q.toLowerCase(); const h = KB.find(([k]) => k.some(x => s.includes(x))); return h ? h[1] : (en() ? 'The scripted guide only knows key topics: sensitive data, legal bases, consent, masking, incidents, DPO, GDPR, scams, children, transfers, AI, DPIA.' : 'O guia roteirizado conhece temas-chave: dado sensível, bases legais, consentimento, mascaramento, incidente, encarregado, GDPR, golpes, crianças, transferência, IA, RIPD.') }

/* ================= tema, idioma, tokens ================= */
let CIT = [], DOCN = '';
function tok(s) {
  const m = { org: T.org, country: T.country, city: T.city[0], prov: T.prov[0], dom: T.dom, cur: T.cur, doc: T.doc, bank: T.bank, pay: T.pay, school: T.school, app: T.app, portal: T.portal, street: T.street[0], docnum: DOCN, p0: T.people[0], p1: T.people[1], p2: T.people[2], p3: T.people[3] };
  const F = { da: 'do', na: 'no', pela: 'pelo', a: 'o', 'à': 'ao' }, M = Object.fromEntries(Object.entries(F).map(([f, m]) => [m, f])); /* artigo antes de {org}/{portal} segue o gênero definido no tema */
  for (const [k, g] of [['org', T.orgG || 'f'], ['portal', T.portalG || 'm']]) { const G = g === 'm' ? F : M;
    s = s.replace(new RegExp(`(^|[^\\p{L}])(da|na|pela|a|à|do|no|pelo|o|ao|Da|Na|Pela|A|À|Do|No|Pelo|O|Ao)(\\s+)(?=\\{${k}\\})`, 'gu'), (x, pre, art, sp) => { const l = art.toLowerCase(), r = G[l] || l; return pre + (art[0] !== l[0] ? r[0].toUpperCase() + r.slice(1) : r) + sp }) }
  return s.replace(/\{(\w+)\}/g, (x, k) => m[k] ?? x);
}
function dv(d) { let s = 0; for (let i = 0; i < d.length; i++) s += d[i] * (d.length + 1 - i); const r = (s * 10) % 11; return r === 10 ? 0 : r }
function docNum(fmt) { let d; do { d = Array.from({ length: 9 }, () => rnd(0, 9)) } while (d.every(x => x === d[0])); d.push(dv(d)); d.push(dv(d)); const s = d.join(''); const core = `${s.slice(0, 3)}.${s.slice(3, 6)}.${s.slice(6, 9)}`; return fmt === 'cpf' ? `${core}-${s.slice(9)}` : `${T.docPre}${core}/${s.slice(9)}` }
function person(fmt) { const g = pick(T.given), f = pick(T.sur), ci = rnd(0, T.city.length - 1); return { nome: `${g} ${f}`, doc: docNum(fmt), nasc: `${String(rnd(1, 28)).padStart(2, '0')}/${String(rnd(1, 12)).padStart(2, '0')}/${rnd(1955, 2004)}`, endereco: `${pick(T.street)}, ${rnd(1, 999)}`, cidade: `${T.city[ci]} — ${pick(T.prov)}`, tel: `${T.phone} ${rnd(11, 89)} 9${rnd(1000, 9999)}-${rnd(1000, 9999)}`, email: `${g.toLowerCase()}.${f.toLowerCase().normalize('NFD').replace(/[^a-z-]/g, '')}@correio.example`, profissao: pick(T.job), renda: `${T.cur} ${(rnd(18, 250) * 100).toLocaleString('pt-BR')}`, religiao: pick(T.rel), saude: pick(T.health) } }
function applyTheme() {
  T = THEMES[D.theme]; L = I18N[D.lang];
  const r = document.documentElement, c = T.c;
  const set = (k, v) => r.style.setProperty(k, v);
  set('--a', c.a); set('--b', c.b); set('--c', c.c); set('--bg', `light-dark(${c.bg},${c.bgd})`); set('--ink', `light-dark(${c.ink},${c.inkd})`); set('--card', `light-dark(${c.card},${c.cardd})`); set('--hero', c.hero); set('--hf', T.font);
  r.lang = en() ? 'en' : 'pt-BR'; r.dataset.contrast = D.contrast ? 'on' : 'off'; r.style.setProperty('--fs', D.fs + '%');
  R = seeded(D.theme); CIT = Array.from({ length: 8 }, () => person('doc')); DOCN = docNum('doc'); R = Math.random;
  $('#fabM').innerHTML = MASCOTS[D.theme]; $('#fabL').textContent = T.guide.name; $('#chatT').textContent = T.guide.name; $('#gm').innerHTML = MASCOTS[D.theme];
  $('#skMain').firstChild.textContent = L.skipMain + ' '; $('#skNav').firstChild.textContent = L.skipNav + ' '; $('#skFoot').firstChild.textContent = L.skipFoot + ' ';
  $('#a11yLink').firstChild.textContent = L.a11y + ' '; $('#btnContrast').firstChild.textContent = L.contrast + ' '; $('#btnContrast').setAttribute('aria-pressed', D.contrast);
  $('#btnFontUp').setAttribute('aria-label', L.fontUp); $('#btnFontDown').setAttribute('aria-label', L.fontDown); $('#btnLang').textContent = en() ? 'PT' : 'EN'; $('#btnLang').setAttribute('aria-label', en() ? 'Mudar para português' : 'Switch to English');
  $('#fict').textContent = `${en() ? 'Beta' : 'Beta'} · ${en() ? 'content without external legal review' : 'conteúdo sem revisão jurídica externa'} · ${en() ? 'standards checked in' : 'normas conferidas em'} ${CONFIG.normsUpdated} · ${L.fict}`;
  $('#cIn').placeholder = L.askPh; $('#cSend').textContent = L.send; $('#chatX').setAttribute('aria-label', L.close);
  $('#menu').innerHTML = Object.entries(L.nav).map(([k, v]) => `<a href="#${k}">${v}</a>`).join('');
  $('#setSum').textContent = `${L.settings} · ${T.label[D.lang]}`;
  settingsPanel(); footer(); aiBadge(); chips();
}
function settingsPanel() {
  const opt = (o, v) => Object.entries(o).map(([k, x]) => `<option value="${k}" ${k === v ? 'selected' : ''}>${esc(x)}</option>`).join('');
  $('#setPanel').innerHTML = `
  <div class="fld"><label for="sTheme">${L.theme}</label><select id="sTheme">${opt(Object.fromEntries(Object.entries(THEMES).map(([k, t]) => [k, t.label[D.lang]])), D.theme)}</select></div>
  <div class="fld"><label for="sLevel">${L.level}</label><select id="sLevel">${opt(L.levels, D.level)}</select></div>
  <div class="fld"><label for="sProf">${L.profile}</label><select id="sProf">${opt(L.profiles, D.profile)}</select></div>
  <label class="tog"><input type="checkbox" id="sInstr" ${D.instr ? 'checked' : ''}> ${L.instructor}</label>
  <button class="btn ghost" type="button" data-act="onb">${L.changeProfile}</button>`;
  $('#sTheme').onchange = e => { D.theme = e.target.value; save(); applyTheme(); render() };
  $('#sLevel').onchange = e => { D.level = e.target.value; save(); render() };
  $('#sProf').onchange = e => { D.profile = e.target.value; save(); render() };
  $('#sInstr').onchange = e => { D.instr = e.target.checked; save(); render() };
}
function footer() {
  $('#footIn').innerHTML = `<div><b>Como NÃO fazer</b> <span class="tag">beta</span><p class="small mut">${en() ? 'An educational project by' : 'Um projeto educativo da'} ${CONFIG.authorUrl ? `<a href="${esc(CONFIG.authorUrl)}">${esc(CONFIG.author)}</a>` : esc(CONFIG.author)}. ${en() ? 'Fictional data. Not legal advice.' : 'Dados fictícios. Não é parecer jurídico.'}</p></div>
  <div><a href="#sobre">${L.nav.sobre}</a><br><a href="#privacidade">${en() ? 'Privacy notice' : 'Aviso de privacidade'}</a><br><button class="linkb" data-act="prefs">${en() ? 'Privacy preferences' : 'Preferências de privacidade'}</button><br><a href="#acessibilidade">${L.a11y}</a></div>
  <div class="small mut">${en() ? 'Suggested licence: code MIT, content CC BY 4.0.' : 'Licença sugerida: código MIT, conteúdo CC BY 4.0.'}<br>${en() ? 'Universe' : 'Universo'}: ${esc(T.country)}</div>`;
}

const quip = () => T.quips[Math.floor(Math.random() * T.quips.length)];
/* ================= perfil e trilha ================= */
const ORDER = {
  ini: ['consent', 'social', 'direitos', 'saude', 'acesso', 'incidente', 'criancas', 'rh', 'publico', 'ia', 'retencao', 'transferencia', 'ripd', 'devseguro'],
  dev: ['acesso', 'devseguro', 'consent', 'incidente', 'retencao', 'ia', 'transferencia', 'ripd', 'saude', 'social', 'direitos', 'criancas', 'rh', 'publico'],
  gestor: ['publico', 'incidente', 'ripd', 'retencao', 'direitos', 'rh', 'acesso', 'social', 'saude', 'transferencia', 'ia', 'consent', 'criancas', 'devseguro'],
  dpo: ['ripd', 'incidente', 'transferencia', 'direitos', 'retencao', 'saude', 'rh', 'ia', 'criancas', 'publico', 'consent', 'acesso', 'devseguro', 'social'],
  usuario: ['social', 'direitos', 'consent', 'saude', 'criancas', 'incidente', 'ia', 'rh', 'acesso', 'publico', 'retencao', 'transferencia', 'ripd', 'devseguro'],
  estudante: ['consent', 'acesso', 'direitos', 'incidente', 'social', 'retencao', 'saude', 'rh', 'ripd', 'ia', 'devseguro', 'transferencia', 'criancas', 'publico']
};
function order() { const base = ORDER[D.profile] || ORDER.estudante; const i = D.interests.filter(x => MOD[x]); return [...i, ...base.filter(x => !i.includes(x))].map(id => MOD[id]) }
const QN = 5, QPASS = 3;
function draw(m, fresh) { let d = D.qdraw[m.id]; if (d && d.length === QN && d.every(i => i < m.quiz.length) && !fresh) return d; const all = m.quiz.map((x, i) => i), seenQ = Object.keys(D.quiz[m.id] || {}).map(Number); const unseen = all.filter(i => !seenQ.includes(i)), rest = all.filter(i => seenQ.includes(i)); const sh = a => a.map(v => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(x => x[1]); d = [...sh(unseen), ...sh(rest)].slice(0, QN); D.qdraw[m.id] = d; D.qround[m.id] = {}; save(); return d }
function mstat(m) { const seen = m.errs.filter(e => D.seen[m.id + ':' + e.id]).length; const d = draw(m), r = D.qround[m.id] || {}; const ans = d.filter(i => r[i] !== undefined).length; const ok = d.filter(i => r[i] === m.quiz[i].a).length; const done = seen === m.errs.length && !!D.qpass[m.id]; const pct = done ? 100 : Math.round(((seen + ans) / (m.errs.length + QN)) * 100); return { seen, ans, ok, done, pct } }
const GOLPES = () => [
  { ch: en() ? 'E-mail' : 'E-mail', from: `${T.bank} <seguranca@${T.dom.split('.')[0]}-verificacao.example>`, sub: 'URGENTE: sua conta será bloqueada em 2 horas', body: `Prezada ${T.people[0]},\n\nDetectamos acesso suspeito. [[Sua conta será bloqueada em 2 horas]] se você não confirmar seus dados.\n\nClique aqui: [[bit.example/confirma]]\nInforme [[senha do cartão e código do token]] para validar.`, scam: true, why: 'Urgência artificial, domínio parecido com o oficial, link encurtado e pedido de senha. Banco nenhum pede senha ou token.' },
  { ch: 'SMS', from: `${T.phone} 21 4002-8922`, sub: 'Restituição', body: `${T.org}: [[você tem restituição de ${T.cur} 1.240]]. [[Confirme seus dados em restitui-agora.example]] até hoje.`, scam: true, why: 'Ganho inesperado, prazo curto e link por SMS. Órgão público não envia link para “confirmar dados”.' },
  { ch: en() ? 'Messenger' : 'Mensageiro', from: en() ? 'Unknown number' : 'Número desconhecido', sub: 'Oi mãe!', body: `Oi mãe, [[troquei de número]], salva esse. Tô numa enrascada, [[preciso que você pague um boleto agora]] pelo ${T.pay}, [[depois te explico]]. [[Não liga que tô sem áudio]].`, scam: true, why: 'Falso parente: número novo, pressão emocional, pagamento a terceiro e fuga da confirmação por voz.' },
  { ch: en() ? 'Phone call' : 'Ligação', from: `“Suporte de TI — ${T.org}”`, sub: 'Roteiro da ligação', body: `“Bom dia, aqui é o [[${T.people[1]}, do suporte de TI]]. [[Detectamos uma invasão na sua conta]] do ${T.portal}. Vou mandar um código para o seu celular, [[me fala o número que chegou]].”`, scam: true, why: 'Vishing com pretexto de autoridade. Quem pede o código de verificação quer entrar na sua conta.' },
  { ch: en() ? 'Windshield note' : 'Papel no carro', from: en() ? 'Sticker' : 'Adesivo no para-brisa', sub: 'Notificação de multa', body: `MULTA — ${T.org}\n[[Pague em 24h com 80% de desconto]]\n[[Escaneie o QR code]] para quitar.`, scam: true, why: 'Golpe do QR code: leva a página falsa. Consulte multas só no canal oficial, digitando o endereço.' },
  { ch: 'SMS', from: T.org, sub: 'Agendamento confirmado', body: `${T.org}: seu agendamento foi confirmado para 12/03 às 14h. Não enviamos links. Para cancelar, use o app oficial.`, scam: false, why: 'Informativo, sem link, sem pedido de dado ou pagamento, e coerente com algo que você fez.' }
];
const MEDALS = () => [
  { id: 'first', n: en() ? 'First flaw found' : 'Primeiro vacilo achado', ok: () => Object.keys(D.seen).length > 0 },
  { id: 'lab', n: en() ? 'Portal inspector' : 'Vistoriador do portal', ok: () => LAB.every(v => D.seen['lab:' + v.id]) },
  { id: 'scam', n: en() ? 'Scam-proof' : 'Imune a golpes', ok: () => GOLPES().every((g, i) => D.golpes[i] === g.scam) },
  { id: 'diag', n: en() ? 'Pocket auditor' : 'Auditor de bolso', ok: () => D.diagDone },
  ...MODULES.map(m => ({ id: 'm-' + m.id, n: en() ? m.en : m.t, ok: () => mstat(m).done })),
  { id: 'all', n: en() ? 'Master of bad examples' : 'Mestre do mau exemplo', ok: () => MODULES.every(m => mstat(m).done) }
];
function points() { let p = 0; for (const k in D.seen) p += k.startsWith('lab:') ? 10 : 5; for (const m of MODULES) { const q = D.quiz[m.id] || {}; p += m.quiz.filter((x, i) => q[i] === x.a).length * 20 } p += GOLPES().filter((g, i) => D.golpes[i] === g.scam).length * 10; if (D.diagDone) p += 50; return p }
function checkMedals() { for (const md of MEDALS()) if (md.ok() && !D.medals.includes(md.id)) { D.medals.push(md.id); save(); toast(`${T.medal}: ${md.n}. ${T.puns.medal}`) } }

/* ================= onboarding ================= */
function onboarding() {
  const f = $('#onbF');
  const radio = (name, obj, cur, extra = () => '') => Object.entries(obj).map(([k, v]) => `<label class="ch"><input type="radio" name="${name}" value="${k}" ${k === cur ? 'checked' : ''} required><span>${extra(k)}${esc(v)}</span></label>`).join('');
  f.innerHTML = `<h2 id="onbT">${L.onbTitle}</h2><p class="mut" style="margin:0">${L.onbLead}</p>
  <fieldset><legend>${L.onbWho}</legend><div class="chs">${radio('p', L.profiles, D.profile || 'ini')}</div></fieldset>
  <fieldset><legend>${L.onbLevel}</legend><div class="chs">${radio('l', L.levels, D.level)}</div></fieldset>
  <fieldset><legend>${L.onbTheme}</legend><div class="chs themes">${radio('t', Object.fromEntries(Object.entries(THEMES).map(([k, t]) => [k, t.label[D.lang]])), D.theme, k => `<i class="sw" style="background:${THEMES[k].c.hero}" aria-hidden="true"></i>`)}</div></fieldset>
  <fieldset><legend>${L.onbInterests}</legend><div class="chs">${MODULES.map(m => `<label class="ch"><input type="checkbox" name="i" value="${m.id}" ${D.interests.includes(m.id) ? 'checked' : ''}><span>${esc(en() ? m.en : m.t)}</span></label>`).join('')}</div></fieldset>
  <div class="fld"><label for="onbName">${L.onbName}</label><input id="onbName" name="n" value="${esc(D.name)}" autocomplete="nickname"></div>
  <div><button class="btn acc" value="ok">${L.start}</button></div>`;
  const dlg = $('#onb'); dlg.showModal();
  f.onsubmit = e => { const fd = new FormData(f); D.profile = fd.get('p'); D.level = fd.get('l'); D.theme = fd.get('t'); D.interests = fd.getAll('i'); D.name = (fd.get('n') || '').trim().slice(0, 60); D.level = D.level || 'int'; save(); applyTheme(); render(); };
}

/* ================= cenas, pinos e guia ================= */
function trMod(m) { return en() ? D.tr[m.id] : null }
function item(key) {
  const [scope, id] = key.split(':');
  if (scope === 'lab') { const i = LAB.findIndex(v => v.id === id); const tr = en() && D.tr.lab ? D.tr.lab[i] : null; return Object.assign({}, LAB[i], tr || {}) }
  const m = MOD[scope]; const i = m.errs.findIndex(e => e.id === id); const tr = trMod(m)?.errs?.[i]; return Object.assign({}, m.errs[i], tr || {});
}
function pin(key, n) { const it = item(key); return `<button type="button" class="pin ${D.seen[key] ? 'seen' : ''}" data-pin="${key}" aria-label="${en() ? 'Flaw' : 'Falha'} ${n}: ${esc(it.t)}">${n}</button>` }
function scene(m) { let n = 0; return tok(m.scene).replace(/\[\[pin:(\w+)\]\]/g, (x, id) => pin(m.id + ':' + id, ++n)) }
const G = { on: false, keys: [], i: 0, target: null, ret: null, tab: 'erro' };
function tgtOf(p) { const par = p.parentElement; if (par.classList.contains('sc-card')) return p.previousElementSibling || par; return par }
function openGuide(key) {
  const p = $(`.pin[data-pin="${key}"]`); if (!p) return;
  G.keys = $$('.pin', main).map(x => x.dataset.pin); G.i = G.keys.indexOf(key); G.ret = p; G.tab = 'erro';
  $$('.spot').forEach(x => x.classList.remove('spot'));
  G.target = tgtOf(p); G.target.classList.add('spot');
  if (!D.seen[key]) { D.seen[key] = 1; save(); $$(`.pin[data-pin="${key}"]`).forEach(x => x.classList.add('seen')); toast(`+${key.startsWith('lab:') ? 10 : 5} ${L.points}`); checkMedals(); progressUI() }
  G.on = true; $('#guide').classList.add('on'); $('#fab').hidden = true;
  guideBody(key);
  const dock = innerWidth < 900 || !sideFits(G.target.getBoundingClientRect());
  const r = G.target.getBoundingClientRect(), hh = $('.top').offsetHeight;
  const y = dock ? r.top + scrollY - hh - 12 : r.top + scrollY - (innerHeight / 2 - r.height / 2);
  scrollTo({ top: Math.max(0, y), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  place(); setTimeout(place, 350); $("#gc").scrollTop = 0; $("#gTitle").focus({ preventScroll: true });
}
function sideFits(r) { const cw = Math.min(420, innerWidth - 24); return r.right + 96 + cw + 40 <= innerWidth || r.left - 96 - cw - 40 >= 0 }
function guideBody(key) {
  const it = item(key), lab = key.startsWith('lab:');
  const tabs = [['erro', L.wrong], ['fix', L.fixIt], ...(D.level !== 'ini' ? [['norm', L.normsShort]] : []), ['ask', L.ask]];
  $('#gc').innerHTML = `<div class="gch"><span class="who">${esc(T.guide.name)} · ${G.i + 1}/${G.keys.length}</span><button class="gx" data-act="gclose" aria-label="${L.close}">×</button></div>
  <h3 id="gTitle" tabindex="-1">${esc(it.t)}</h3><p class="speech">${esc(quip())} ${esc(it.simple)}</p>
  <div class="tabs" role="tablist" aria-label="${esc(it.t)}">${tabs.map(([k, v]) => `<button role="tab" id="gt-${k}" aria-controls="gtab" aria-selected="${k === G.tab}" tabindex="${k === G.tab ? 0 : -1}" data-gtab="${k}">${v}</button>`).join('')}</div>
  <div id="gtab" role="tabpanel" aria-labelledby="gt-${G.tab}">${gtab(it, key)}</div>
  <div class="gfoot"><button class="btn ghost" data-act="gprev" ${G.i === 0 ? 'disabled' : ''}>${L.prev}</button><button class="btn acc" data-act="gnext" ${G.i >= G.keys.length - 1 ? 'disabled' : ''}>${L.nextV}</button>${lab ? `<button class="btn grn" data-act="gfix">${L.fixMode}</button>` : `<a class="btn ghost" href="#m-${it.mod || key.split(':')[0]}" data-act="gclose">${en() ? 'Module' : 'Módulo'}</a>`}</div>`;
  if (lab) $('[data-act=gfix]').outerHTML = `<button class="btn grn" data-act="gfix">${L.fixMode}</button><a class="btn ghost" href="#m-${it.mod}">${en() ? 'Module' : 'Módulo'}</a>`;
}
function gtab(it, key) {
  if (G.tab === 'erro') return `<div class="box r"><h4>${L.wrong}</h4><p style="margin:0">${esc(it.wrong)}</p></div>${D.level === 'adv' && it.adv ? `<div class="box"><h4>${L.deep}</h4><p style="margin:0">${esc(it.adv)}</p></div>` : ''}${D.profile === 'dev' && it.dev ? `<div class="box" style="background:var(--card)"><h4>${L.devTip}</h4><p class="mono" style="margin:0">${esc(it.dev)}</p></div>` : ''}`;
  if (G.tab === 'fix') return `<div class="box g"><h4>${L.fixIt}</h4><ul>${it.fix.map(f => `<li>${esc(f)}</li>`).join('')}</ul></div>`;
  if (G.tab === 'norm') return `<div>${it.law.map(l => `<span class="tag">${esc(l)}</span>`).join('')}</div>${it.adv ? `<p class="small">${esc(it.adv)}</p>` : ''}`;
  return `<form class="askf" data-ask="${key}"><label class="sr" for="gAsk">${L.ask}</label><input id="gAsk" placeholder="${esc(L.askPh)}" autocomplete="off"><button class="btn acc">${L.send}</button></form><div class="aiout" id="gOut" aria-live="polite">${AI ? '' : esc(L.aiOff)}</div>`;
}
function place() {
  if (!G.on || !G.target) return;
  const gc = $('#gc'), gm = $('#gm'), path = $('#gpath'), r = G.target.getBoundingClientRect(), vw = innerWidth, vh = innerHeight, cw = Math.min(420, vw - 24), mw = 96, mh = 112;
  let mode = 'dock'; if (vw >= 900) { if (r.right + mw + cw + 40 <= vw) mode = 'right'; else if (r.left - mw - cw - 40 >= 0) mode = 'left' }
  gc.classList.toggle('dock', mode === 'dock');
  const ch = gc.offsetHeight; let mx, my, tx, ty;
  if (mode === 'dock') { gc.style.left = ''; gc.style.top = ''; mx = 10; my = vh - ch - mh + 14; tx = r.left + r.width / 2; ty = Math.min(r.bottom + 6, vh - ch - 16) }
  else {
    const top = Math.max(76, Math.min(vh - ch - 12, r.top + r.height / 2 - ch / 2)); const left = mode === 'right' ? r.right + mw + 30 : r.left - mw - 30 - cw;
    gc.style.left = left + 'px'; gc.style.top = top + 'px'; mx = mode === 'right' ? left - mw - 4 : left + cw + 4; my = Math.max(70, Math.min(vh - mh - 8, r.top + r.height / 2 - mh / 2));
    tx = mode === 'right' ? r.right + 6 : r.left - 6; ty = Math.max(r.top + 8, Math.min(r.bottom - 8, my + 30));
  }
  gm.style.left = mx + 'px'; gm.style.top = my + 'px'; gm.style.transform = mode === 'left' ? 'scaleX(-1)' : '';
  const hx = mode === 'left' ? mx + 12 : mx + mw - 10, hy = my + 26;
  const vis = r.bottom > 70 && r.top < (mode === 'dock' ? vh - ch : vh) && r.width > 0;
  path.setAttribute('d', vis ? `M${hx} ${hy} Q${(hx + tx) / 2} ${Math.min(hy, ty) - 50} ${tx} ${ty}` : '');
}
let raf = 0; const replace = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(place) };
addEventListener('scroll', replace, { passive: true }); addEventListener('resize', replace);
function closeGuide(back = true) { if (!G.on) return; G.on = false; $('#guide').classList.remove('on'); $('#gpath').setAttribute('d', ''); $$('.spot').forEach(x => x.classList.remove('spot')); $('#fab').hidden = false; if (back && G.ret && document.contains(G.ret)) G.ret.focus() }

/* ================= visões ================= */
const V = {};
V.inicio = () => {
  const st = MODULES.map(mstat), done = st.filter(s => s.done).length, ord = order().slice(0, 4);
  return `<section class="hero band"><div class="wrap"><div>
    <h1>${L.heroTitle}</h1><p>${D.name ? `${en() ? 'Hi' : 'Olá'}, ${esc(D.name)}! ` : ''}${L.heroLead}</p>
    <div class="cta"><a class="btn" href="#laboratorio">${L.goLab}</a><a class="btn ghost" href="#trilha">${L.goTrack}</a></div>
    <div class="kpis"><div><b>${points()}</b><span class="small">${L.points}</span></div><div><b>${done}/${MODULES.length}</b><span class="small">${L.modules.toLowerCase()}</span></div><div><b>${D.medals.length}</b><span class="small">${L.medals}</span></div></div></div>
    <div><p class="say">${esc(T.puns.hello)} ${esc(quip())}</p><div class="mascot">${MASCOTS[D.theme]}</div></div></div></section>
  <section class="band"><div class="wrap"><h2>${L.recommended}</h2><p class="mut">${esc(L.profiles[D.profile] || '')} · ${L.levels[D.level]} · <button class="linkb" data-act="onb">${L.changeProfile}</button></p>
    <div class="mods">${ord.map((m, i) => modCard(m, i < 3)).join('')}</div>
    <div class="mods" style="margin-top:24px">
      <a class="mod" href="#golpes"><h3>${L.nav.golpes}</h3><p class="mut small" style="margin:0">${en() ? '6 messages in the inbox of a person whose data leaked.' : '6 mensagens na caixa de entrada de quem teve os dados vazados.'}</p></a>
      <a class="mod" href="#diagnostico"><h3>${L.nav.diagnostico}</h3><p class="mut small" style="margin:0">${en() ? 'How mature is your organization? 22 questions, nothing leaves the browser.' : 'Quão madura está a sua organização? 22 perguntas, nada sai do navegador.'}</p></a>
      <a class="mod" href="#gerador"><h3>${L.nav.gerador}</h3><p class="mut small" style="margin:0">${en() ? 'Fictional people for your prototypes.' : 'Pessoas fictícias para os seus protótipos.'}</p></a>
    </div></div></section>`;
};
function modCard(m, rec) { const s = mstat(m); return `<a class="mod" href="#m-${m.id}"><span class="n" aria-hidden="true">${m.n}</span>${rec ? `<span class="rec">${en() ? 'Recommended' : 'Recomendado'}</span>` : ''}<h3>${esc(en() ? m.en : m.t)}</h3><p class="small mut" style="margin:0">${esc(en() ? m.sumEn : m.sum.ini)}</p><div class="bar" aria-hidden="true"><i style="width:${s.pct}%"></i></div><span class="st ${s.done ? 'ok' : s.pct ? 'pg' : ''}">${s.done ? L.done : s.pct ? `${L.inprog} · ${s.pct}%` : L.todo}</span></a>` }
V.trilha = () => `<section class="band"><div class="wrap"><h1>${L.modules}</h1><p class="mut">${esc(L.profiles[D.profile] || '')} · ${L.levels[D.level]}</p>
  <div class="fld" style="max-width:420px;margin-bottom:18px"><label for="busca">${L.search}</label><input id="busca" type="search" accesskey="3" placeholder="LGPD art. 48, cookies, IA…"></div>
  <div class="mods" id="modGrid">${order().map((m, i) => modCard(m, i < 3)).join('')}</div></div></section>`;
V.mod = m => {
  const s = mstat(m), tr = trMod(m), i = MODULES.indexOf(m), prev = MODULES[i - 1], next = MODULES[i + 1];
  const summary = tr?.sum?.[D.level] || (en() ? m.sumEn : m.sum[D.level]);
  const d = draw(m), r = D.qround[m.id] || {}, st = mstat(m), roundDone = st.ans === QN;
  return `<section class="band mhead"><div class="wrap"><p class="small mut" style="margin:0"><a href="#trilha">${L.modules}</a> / ${m.n}</p>
  <h1>${esc(en() ? m.en : m.t)}</h1><p class="lead">${esc(summary)}</p>
  ${en() && !tr && AI ? `<button class="btn ghost" data-act="tr" data-id="${m.id}">${L.translate}</button>` : ''}${en() && !AI && !tr ? `<p class="small mut">${en() ? 'Full module text is in Portuguese; AI translation is available where AI is enabled.' : ''}</p>` : ''}
  <div class="bar" style="max-width:360px;margin-top:12px" role="progressbar" aria-valuenow="${s.pct}" aria-valuemin="0" aria-valuemax="100" aria-label="${L.progress}"><i style="width:${s.pct}%"></i></div></div></section>
  ${D.instr ? planBox(m) : ''}
  <section class="band"><div class="wrap mgrid"><div><h2>${L.scene}</h2><p class="mut small">${L.sceneHint}</p><div class="scene">${scene(m)}</div></div>
  <aside><h2 style="font-size:1.2rem">${L.norms}</h2>${m.norms.map(n => `<span class="tag">${esc(n)}</span>`).join('')}${D.level === 'adv' ? `<p class="small">${esc(m.sum.adv)}</p>` : ''}</aside></div></section>
  <section class="band" style="padding-top:0"><div class="wrap"><h2>${L.quiz}</h2><p class="mut small">${en() ? `${QN} questions drawn from a bank of ${m.quiz.length}. Pass with ${QPASS} correct.` : `${QN} questões sorteadas de um banco de ${m.quiz.length}. Aprovação com ${QPASS} acertos.`}${D.qpass[m.id] ? ` <b style="color:var(--grn)">✓ ${en() ? 'passed' : 'aprovado'}</b>` : ''}</p><div class="quiz">${d.map((qi, k) => quizQ(m, m.quiz[qi], qi, r[qi], tr?.quiz?.[qi], k + 1)).join('')}</div>
  <div class="row" id="qround" style="margin-top:14px">${roundDone ? `<p style="margin:0"><b>${st.ok}/${QN}</b> ${en() ? 'correct' : 'acertos'} · ${st.ok >= QPASS ? esc(T.puns.ok) : esc(T.puns.fail)}</p>` : ''}<button class="btn ghost" data-act="qnew" data-m="${m.id}">${en() ? 'New round' : 'Nova rodada'}</button></div>
  <nav class="mnav" aria-label="${L.modules}">${prev ? `<a class="btn ghost" href="#m-${prev.id}">← ${esc(en() ? prev.en : prev.t)}</a>` : '<span></span>'}${next ? `<a class="btn acc" href="#m-${next.id}">${esc(en() ? next.en : next.t)} →</a>` : `<a class="btn acc" href="#conquistas">${L.nav.conquistas} →</a>`}</nav></div></section>`;
};
function qpinN(m, id) { const ids = [...m.scene.matchAll(/\[\[pin:(\w+)\]\]/g)].map(x => x[1]); return ids.indexOf(id) + 1 }
function quizQ(m, x, qi, ans, tr, num) {
  const s = tok(tr?.s || x.s || ''), q = tok(tr?.q || x.q), o = (tr?.o || x.o).map(tok), why = tok(tr?.why || x.why), note = tr?.note || x.note, done = ans !== undefined, pn = x.pin ? qpinN(m, x.pin) : 0;
  return `<fieldset class="qq"><div class="qcase"><span class="qn">${en() ? 'Case' : 'Caso'} ${num || qi + 1}</span>${s ? `<p>${esc(s)}</p>` : ''}${pn ? `<button type="button" class="qpin" data-act="qpin" data-k="${m.id}:${x.pin}"><span class="qpn" aria-hidden="true">${pn}</span>${en() ? `See flaw ${pn} in the scene above` : `Veja o marcador ${pn} na cena acima`}</button>` : ''}</div>
  <legend>${esc(q)}</legend>${o.map((op, oi) => `<label class="qo ${done ? (oi === x.a ? 'right' : oi === ans ? 'bad' : '') : ''}"><input type="radio" name="q-${m.id}-${qi}" value="${oi}" ${done ? 'disabled' : ''} ${ans === oi ? 'checked' : ''}> ${esc(op)}</label>`).join('')}
  ${done ? `<div class="box ${ans === x.a ? 'g' : 'r'}" role="status"><h4>${ans === x.a ? esc(T.puns.ok) : esc(T.puns.fail)}</h4><p style="margin:0">${esc(why)}</p>${note ? `<p class="qnote"><b>${en() ? 'Legal note' : 'Nota legal'}:</b> ${esc(note)}</p>` : ''}</div>` : `<button class="btn" data-act="qa" data-m="${m.id}" data-q="${qi}">${L.check}</button>`}</fieldset>`;
}
function planBox(m) {
  const a = m.aula; return `<section class="band plan"><div class="wrap"><h2>${L.lessonPlan}</h2><p><b>${L.objective}:</b> ${esc(a.obj)} · <b>${L.duration}:</b> ${esc(a.dur)}</p><ol>${a.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol><h3>${L.discussion}</h3><ul>${a.disc.map(s => `<li>${esc(s)}</li>`).join('')}</ul><button class="btn ghost" data-act="copyplan" data-id="${m.id}">${L.copyPlan}</button></div></section>`;
}
/* --- laboratório --- */
function maskDoc(d) { return d.replace(/(\d{3})\.(\d{3})\.(\d{3})([\/-])(\d{2})$/, (x, a, b, c, s) => `***.${b}.***${s}**`) }
V.laboratorio = () => {
  const n = LAB.filter(v => D.seen['lab:' + v.id]).length, ok = D.labFix;
  const P = id => pin('lab:' + id, LAB.findIndex(v => v.id === id) + 1);
  const rows = CIT.map(c => ok ? `<tr><td>${esc(c.nome.split(' ')[0])} ${esc(c.nome.split(' ')[1][0])}.</td><td>${esc(maskDoc(c.doc))}</td><td>${esc(c.cidade.split(' —')[0])}</td><td class="sens">${en() ? 'restricted' : 'restrito'}</td></tr>` : `<tr><td>${esc(c.nome)}</td><td>${esc(c.doc)}</td><td>${esc(c.endereco)}, ${esc(c.cidade)}</td><td>${esc(c.tel)}</td><td>${esc(c.profissao)}</td><td>${esc(c.renda)}</td><td class="sens">${esc(c.religiao)}</td><td class="sens">${esc(c.saude)}</td></tr>`).join('');
  let fid = 0; const field = (l, v = '', type = 'text') => { const id = 'lf' + (++fid); return `<div class="fld"><label for="${id}">${l}</label><input id="${id}" type="${type}" value="${esc(v)}" tabindex="-1" readonly></div>` };
  return `<section class="band"><div class="wrap"><div class="labhead"><div><h1>${L.nav.laboratorio}: ${esc(T.portal)}</h1><p class="mut" style="margin:0">${L.labLead}</p>
  <div class="bar" style="max-width:320px;margin-top:8px" aria-hidden="true"><i style="width:${n * 10}%"></i></div><span class="small mut" id="labN">${n} / 10 ${L.studied}</span></div>
  <div class="row">${en() && AI && !D.tr.lab ? `<button class="btn ghost" data-act="trlab">${L.translate}</button>` : ''}<label class="tog switch"><input type="checkbox" id="labFix" ${ok ? 'checked' : ''}> ${L.fixMode}</label></div></div>
  ${D.instr ? `<div class="box plan"><h4>${L.lessonPlan}</h4><p style="margin:0">${en() ? '15 min hunt in pairs → 20 min reveal with the guide → 10 min fixed mode comparison → 5 min wrap-up: which flaw would hurt citizens most?' : '15 min de caça em duplas → 20 min revelando com o guia → 10 min comparando com o modo correção → 5 min de fechamento: qual falha prejudicaria mais os cidadãos?'}</p></div>` : ''}
  <div class="portal ${ok ? 'ok' : 'bad'}">
   <div class="pbar"><span class="lock">${ok ? 'HTTPS ✓' : (en() ? 'Not secure' : 'Não seguro')}</span><span class="mono">${ok ? `https://${T.dom}/minha-conta` : `http://${T.dom}/cidadaos?id=1042&debug=true`}</span>${P('https')}${P('idor')}</div>
   <div class="phead"><strong>${esc(T.portal)}</strong><span>${esc(T.org)} · ${esc(T.country)}</span></div>
   <div class="blk" style="margin:16px 18px 0">${P('incidente')}${ok ? `<h4>${en() ? 'Security incident notice' : 'Comunicado de incidente de segurança'}</h4><p class="small" style="margin:0">Em 03/11 identificamos acesso indevido à base de agendamentos. Comunicamos a autoridade no prazo regulamentar. Dados afetados: nome e e-mail. Encarregado: dpo@${T.dom}.</p>` : `<p class="small" style="margin:0">📢 Mês passado houve um probleminha com a base de dados, mas já está tudo bem :)</p>`}</div>
   <div class="pgrid"><div class="pcol">
    <div class="blk">${P('login')}<h4>${en() ? 'Sign in' : 'Entrar'}</h4>${field(T.doc, ok ? '' : CIT[0].doc)}${field(en() ? 'Password' : 'Senha', ok ? '••••••••' : 'welcome', ok ? 'password' : 'text')}
     ${ok ? `<p class="small" style="margin:4px 0">✓ MFA · ${en() ? 'locks after 5 attempts' : 'bloqueio após 5 tentativas'}</p>` : `<label class="chk"><input type="checkbox" checked tabindex="-1" disabled> Lembrar minha senha (salva no navegador)</label><p class="tiny">Primeiro acesso? A senha padrão é 123456 :)</p>`}</div>
    <div class="blk">${P('excesso')}<h4>${en() ? 'Book reservation' : 'Reservar livro na biblioteca'}</h4>${(ok ? ['Nome', 'E-mail ou telefone', 'Nº do cartão'] : ['Nome completo', T.doc, 'Nome da mãe', 'Religião', 'Renda mensal', 'Tipo sanguíneo', 'Foto do rosto']).map(l => `<span class="tag">${esc(l)}${ok ? '' : ' *'}</span>`).join('')}</div>
    <div class="blk">${P('log')}<h4>${ok ? (en() ? 'Your recent sign-ins' : 'Seus últimos acessos') : (en() ? 'Recent portal activity' : 'Atividade recente no portal')}</h4><ul class="log">${ok ? '<li>Hoje 08:12 — você entrou</li><li>Ontem 19:40 — você entrou</li>' : `<li>203.0.113.27 consultou a ficha de ${esc(T.people[0])}</li><li>203.0.113.88 exportou base_completa.csv</li><li>${esc(T.people[1])} alterou o endereço de ${esc(T.people[2])}</li>`}</ul></div>
   </div><div class="pmain">
    <div class="blk cookie">${P('cookie')}<h4>${en() ? 'Cookies' : 'Usamos cookies'}</h4>${ok ? `<p class="small">Necessários para o site funcionar; os demais só com sua permissão.</p><div class="row"><span class="btn">Aceitar todos</span><span class="btn">Recusar todos</span><span class="btn ghost">Personalizar</span></div>` : `<p class="small">Ao continuar navegando você aceita tudo, inclusive o compartilhamento com nossos 847 parceiros.</p><p class="small">☑ Necessários ☑ Estatística ☑ Publicidade ☑ Venda para parceiros</p><span class="btn acc" style="font-size:1.2rem;padding:12px 34px">ACEITAR TUDO 🎉</span><p class="tiny" style="font-size:.72rem">recusar (não recomendado)</p>`}</div>
    <div class="blk">${P('tabela')}<h4>${ok ? 'Consulta de cadastro (servidores autorizados)' : 'Consulta pública de cidadãos'}</h4>${ok ? '' : '<p class="small"><span class="btn" style="min-height:36px;padding:4px 12px">⬇ Baixar base completa (CSV)</span></p>'}
     <div class="scroll" tabindex="0" role="region" aria-label="${en() ? 'Citizen table' : 'Tabela de cidadãos'}"><table class="tbl stack"><thead><tr>${(ok ? ['Nome', T.doc, 'Cidade', 'Dados sensíveis'] : ['Nome', T.doc, 'Endereço', 'Telefone', 'Profissão', 'Renda', 'Religião', 'Saúde']).map(h => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table></div></div>
    <div class="blk">${P('erro')}<h4>${en() ? 'Search result' : 'Resultado da busca'}</h4><div class="err">${ok ? 'Não encontramos resultados. Tente outro termo. (ref. K-7F21)' : `ERRO FATAL: SQLSyntaxError near "OR 1=1 --'"\nquery: SELECT * FROM cidadaos WHERE nome = '${esc(T.people[0].split(' ')[0])}' OR 1=1 --'\nhost: db-prod-01.internal:5432\nuser: admin  password: Senha@2019`}</div></div>
    <div class="blk">${P('politica')}<h4>${en() ? 'Privacy policy' : 'Política de privacidade'}</h4><p class="small" style="margin:0">${ok ? `Tratamos nome, documento e contato para prestar os serviços que você solicita (LGPD art. 7º, III). Compartilhamos só com órgãos que prestam o serviço. Guardamos pelo prazo da tabela de temporalidade. Seus direitos: acesso, correção, eliminação, portabilidade. Encarregado: dpo@${T.dom}.` : 'Ao usar este site você concorda com tudo. Podemos usar seus dados para qualquer finalidade e compartilhar com parceiros. Guardamos para sempre. Dúvidas? Não temos contato.'}</p></div>
   </div></div></div></div></section>`;
};
/* --- golpes --- */
V.golpes = () => `<section class="band"><div class="wrap"><h1>${L.scamTitle}: ${esc(T.people[0])}</h1><p class="mut">${L.scamLead}</p><p><b class="big" id="gScore"></b> ${L.hits}</p>
  <div class="inbox"><div class="msgs" id="msgList"></div><div class="reader" id="reader" aria-live="polite"><p class="mut">${en() ? 'Pick a message.' : 'Escolha uma mensagem.'}</p></div></div></div></section>`;
function scamList() { const g = GOLPES(); $('#msgList').innerHTML = g.map((m, i) => { const a = D.golpes[i]; return `<button class="msg" data-g="${i}" aria-pressed="false"><span class="small mut">${esc(m.ch)} · ${esc(m.from)}</span><b>${esc(m.sub)}</b>${a === undefined ? '' : `<span class="small" style="color:var(--${a === m.scam ? 'grn' : 'red'});font-weight:700">${a === m.scam ? '✓' : '✕'}</span>`}</button>` }).join(''); $('#gScore').textContent = `${g.filter((m, i) => D.golpes[i] === m.scam).length}/${g.length}` }
function scamOpen(i) {
  const m = GOLPES()[i], a = D.golpes[i]; $$('.msg').forEach(b => b.setAttribute('aria-pressed', b.dataset.g == i));
  const body = esc(m.body).replace(/\[\[(.+?)\]\]/g, (x, t) => a === undefined ? t : `<mark class="flag">${t}</mark>`);
  $('#reader').innerHTML = `<span class="tag">${esc(m.ch)}</span><h2 style="font-size:1.3rem;margin-top:8px">${esc(m.sub)}</h2><p class="small mut" style="margin:0">${en() ? 'From' : 'De'}: ${esc(m.from)}</p><div class="mail">${body}</div>` +
    (a === undefined ? `<div class="row"><button class="btn acc" data-sa="1" data-i="${i}">${L.isScam}</button><button class="btn ghost" data-sa="0" data-i="${i}">${L.isLegit}</button></div>` : `<div class="box ${m.scam ? 'r' : 'g'}" role="status"><h4>${a === m.scam ? esc(T.puns.ok) : esc(T.puns.fail)}</h4><p style="margin:0">${esc(m.why)}</p></div>`);
}
/* --- gerador --- */
let GEN = [];
V.gerador = () => `<section class="band"><div class="wrap"><h1>${L.genTitle}</h1><p class="mut">${L.genLead} ${esc(T.country)}.</p><div class="gen"><div class="panel">
  <div class="fld"><label for="gN">${L.qty}</label><input id="gN" type="number" min="1" max="200" value="12" inputmode="numeric"></div>
  <div class="fld"><label for="gDoc">${L.docType}</label><select id="gDoc"><option value="doc">${esc(T.doc)} (${en() ? 'fictional format' : 'formato fictício'})</option></select></div>
  <p class="small" id="docNote" aria-live="polite"></p><button class="btn acc" data-act="gen">${L.generate}</button>
  <div class="row"><button class="btn ghost" data-act="gcsv">${L.copyCsv}</button><button class="btn ghost" data-act="gjson">${L.copyJson}</button><button class="btn ghost" data-act="gsave">${L.saveCsv}</button></div>
  <details><summary class="small">${en() ? 'How the check digit works' : 'Como o dígito verificador é calculado'}</summary><p class="small">${en() ? 'Mod 11: multiply the first 9 digits by 10…2, sum; 1st digit = (sum×10) mod 11, 10 becomes 0. Repeat with 10 digits and weights 11…2.' : 'Módulo 11: multiplique os 9 primeiros dígitos por 10…2 e some; 1º dígito = (soma×10) mod 11, com 10 virando 0. Repita com os 10 dígitos e pesos 11…2.'}</p></details>
  </div><div class="scroll" tabindex="0" role="region" aria-label="${L.genTitle}"><table class="tbl stack" id="gTbl"></table></div></div></div></section>`;
function genRun() { const n = Math.max(1, Math.min(200, +$('#gN').value || 12)), f = $('#gDoc').value; GEN = Array.from({ length: n }, () => person(f)); const H = ['Nome', 'Documento', 'Nascimento', 'Endereço', 'Cidade', 'Telefone', 'E-mail', 'Profissão', 'Renda', 'Religião', 'Saúde']; $('#gTbl').innerHTML = `<caption class="sr">${L.genTitle}</caption><thead><tr>${H.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${GEN.map(p => `<tr>${Object.values(p).map(v => `<td>${esc(v)}</td>`).join('')}</tr>`).join('')}</tbody>`; $('#docNote').textContent = (en() ? 'Same mod-11 as CPF in a fictional format: never collides with a real Brazilian document.' : 'Mesmo módulo 11 do CPF em formato fictício: nunca colide com documento brasileiro real.') }
const csv = () => { const k = Object.keys(GEN[0]); return [k.join(';'), ...GEN.map(p => k.map(x => `"${String(p[x]).replace(/"/g, '""')}"`).join(';'))].join('\n') };
/* --- diagnóstico --- */
const PORTE = { mei: 'MEI / ME / EPP / startup', medio: 'Média empresa', grande: 'Grande empresa', publico: 'Órgão público' };
V.diagnostico = () => {
  const A = D.diag.a, M = D.diag.meta, opts = [['2', L.yes], ['1', L.partial], ['0', L.no], ['x', L.dunno]];
  return `<section class="band"><div class="wrap dwrap"><h1>${L.diagTitle}</h1><p class="mut">${L.diagLead}</p>
  <form id="diagF" class="dform"><fieldset class="dset"><legend>${en() ? 'About the organization' : 'Sobre a organização'}</legend>
   <div class="fld"><label for="dPorte">${en() ? 'Size' : 'Porte'}</label><select id="dPorte" name="porte">${Object.entries(PORTE).map(([k, v]) => `<option value="${k}" ${M.porte === k ? 'selected' : ''}>${v}</option>`).join('')}</select></div>
   ${[['sens', 'Trata dados sensíveis (saúde, biometria, religião…)'], ['kids', 'Trata dados de crianças ou adolescentes'], ['intl', 'Envia ou hospeda dados no exterior'], ['ia', 'Usa IA com dados pessoais']].map(([k, v]) => `<label class="tog"><input type="checkbox" name="${k}" ${M[k] ? 'checked' : ''}> ${v}</label>`).join('')}</fieldset>
  ${DIAG.map((d, di) => `<fieldset class="dset"><legend>${di + 1}. ${esc(d.d)}</legend>${d.q.map((q, qi) => { const nm = `q${di}_${qi}`; return `<div class="dq" role="radiogroup" aria-labelledby="${nm}-l"><p id="${nm}-l">${esc(q)}</p><div class="seg">${opts.map(([v, l]) => `<label><input type="radio" name="${nm}" value="${v}" ${A[nm] === v ? 'checked' : ''} required><span>${l}</span></label>`).join('')}</div></div>` }).join('')}</fieldset>`).join('')}
  <button class="btn acc">${L.result}</button></form><div id="diagR" tabindex="-1">${D.diagDone ? diagResult() : ''}</div></div></section>`;
};
function diagCalc() { const A = D.diag.a; return DIAG.map((d, di) => { let s = 0, unk = 0; d.q.forEach((q, qi) => { const v = A[`q${di}_${qi}`]; if (v === 'x' || v === undefined) unk++; else s += +v }); return { d, pct: Math.round(s / (d.q.length * 2) * 100), unk } }) }
function diagLevel(p) { return p < 25 ? (en() ? 'Initial' : 'Inicial') : p < 50 ? (en() ? 'Developing' : 'Em estruturação') : p < 75 ? (en() ? 'Intermediate' : 'Intermediário') : (en() ? 'Advanced' : 'Avançado') }
function diagNotes() { const M = D.diag.meta, n = []; if (M.porte === 'mei') n.push('Pode haver regime simplificado para agentes de tratamento de pequeno porte (Res. CD/ANPD nº 2/2022), salvo tratamento de alto risco.'); if (M.porte === 'publico') n.push('Setor público: LGPD arts. 23–32 e equilíbrio com a Lei de Acesso à Informação.'); if (M.sens) n.push('Dados sensíveis: bases do art. 11 e RIPD recomendado.'); if (M.kids) n.push('Crianças e adolescentes: art. 14, Enunciado CD/ANPD 1/2023 e ECA Digital (Lei 15.211/2025).'); if (M.intl) n.push('Transferência internacional: cláusulas-padrão da Res. CD/ANPD nº 19/2024.'); if (M.ia) n.push('IA: revisão de decisões automatizadas (art. 20) e avaliação de impacto.'); return n }
function diagResult() {
  const r = diagCalc(), tot = Math.round(r.reduce((a, x) => a + x.pct, 0) / r.length), pri = [...r].sort((a, b) => a.pct - b.pct).slice(0, 4), notes = diagNotes();
  return `<div class="dres"><h2>${L.maturity}: ${diagLevel(tot)} <span class="mut">(${tot}%)</span></h2>
  <div class="rows">${r.map(x => `<div class="rw"><span>${esc(x.d.d)}${x.unk ? ` <span class="small mut">· ${x.unk} ${en() ? 'unknown' : 'não sei'}</span>` : ''}</span><div class="bar" aria-hidden="true"><i style="width:${x.pct}%;background:${x.pct < 50 ? 'var(--red)' : x.pct < 75 ? 'var(--c)' : 'var(--grn)'}"></i></div><b>${x.pct}%</b></div>`).join('')}</div>
  <h3>${L.priorities}</h3><ol>${pri.map(x => `<li><b>${esc(x.d.d)}</b>: ${esc(x.d.rec)} <a href="#m-${x.d.m}">${en() ? 'Study module' : 'Estudar módulo'}</a></li>`).join('')}</ol>
  ${notes.length ? `<div class="box"><h4>${en() ? 'Notes for your context' : 'Observações para o seu contexto'}</h4><ul>${notes.map(n => `<li>${esc(n)}</li>`).join('')}</ul></div>` : ''}
  <div class="row"><button class="btn ghost" data-act="dcopy">${L.copyReport}</button><button class="btn ghost" data-act="dsave">${L.saveReport}</button>${AI ? `<button class="btn acc" data-act="dai">${L.aiPlan}</button>` : ''}</div><div class="aiout" id="dOut" aria-live="polite" ${AI ? '' : 'hidden'}></div>
  ${contactBox(tot)}<p class="small mut">${en() ? 'Educational self-assessment. Not legal advice, not an audit.' : 'Autoavaliação educativa. Não é parecer jurídico nem auditoria.'}</p></div>`;
}
function contactBox(tot) {
  const c = CONFIG.contact || {}; if (!c.email && !c.whatsapp) return '';
  const msg = `Olá! Fiz o diagnóstico de maturidade no laboratório "Como NÃO fazer" (nível ${diagLevel(tot)}, ${tot}%) e gostaria de conversar.`;
  return `<div class="box contact"><h4>${en() ? 'Want to talk about the result?' : 'Quer conversar sobre o resultado?'}</h4><p class="small" style="margin:0 0 8px">${en() ? 'Optional. Opens your own e-mail or WhatsApp; nothing is sent automatically.' : 'Opcional. Abre o seu próprio e-mail ou WhatsApp; nada é enviado automaticamente. A mensagem leva só o nível de maturidade.'}</p><div class="row">${c.whatsapp ? `<a class="btn grn" href="https://wa.me/${esc(c.whatsapp.replace(/\D/g, ''))}?text=${encodeURIComponent(msg)}" rel="noopener" target="_blank">WhatsApp ${esc(CONFIG.author)}</a>` : ''}${c.email ? `<a class="btn ghost" href="mailto:${esc(c.email)}?subject=${encodeURIComponent('Diagnóstico de proteção de dados')}&body=${encodeURIComponent(msg)}">${esc(c.email)}</a>` : ''}</div></div>`;
}
function diagReport() { const r = diagCalc(), tot = Math.round(r.reduce((a, x) => a + x.pct, 0) / r.length); return `# Diagnóstico de maturidade em proteção de dados\n\nPorte: ${PORTE[D.diag.meta.porte] || '—'}\nNível: ${diagLevel(tot)} (${tot}%)\n\n## Por domínio\n${r.map(x => `- ${x.d.d}: ${x.pct}%${x.unk ? ` (${x.unk} não sei)` : ''}`).join('\n')}\n\n## Prioridades\n${[...r].sort((a, b) => a.pct - b.pct).slice(0, 4).map((x, i) => `${i + 1}. ${x.d.d}: ${x.d.rec}`).join('\n')}\n\n## Observações\n${diagNotes().map(n => '- ' + n).join('\n') || '-'}\n\nAutoavaliação educativa gerada no laboratório "Como NÃO fazer". Não é parecer jurídico.\n` }
/* --- conquistas --- */
V.conquistas = () => {
  const ms = MEDALS(), done = MODULES.filter(m => mstat(m).done).length;
  return `<section class="band"><div class="wrap"><h1>${L.achTitle}</h1><div class="kpis2"><div><b>${points()}</b>${L.points}</div><div><b>${done}/${MODULES.length}</b>${L.modules.toLowerCase()}</div><div><b>${D.medals.length}/${ms.length}</b>${L.medals}</div></div>
  <ul class="medals">${ms.map(md => { const got = D.medals.includes(md.id); return `<li class="${got ? 'got' : ''}"><span class="seal" aria-hidden="true">${got ? '★' : '☆'}</span><span><b>${esc(T.medal)}: ${esc(md.n)}</b><span class="small mut">${got ? (en() ? 'Unlocked' : 'Conquistada') : (en() ? 'Locked' : 'Bloqueada')}</span></span></li>` }).join('')}</ul>
  <h2>${en() ? 'Symbolic certificate' : 'Certificado simbólico'}</h2>${done >= 5 ? `<div class="cert"><div class="fld" style="max-width:420px"><label for="cName">${L.certName}</label><input id="cName" value="${esc(D.name)}" maxlength="60"></div><div class="row"><button class="btn acc" data-act="cert">${L.certMake}</button><button class="btn ghost" data-act="certsave">${L.certSave}</button></div><div id="certOut"></div></div>` : `<p class="mut">${L.certNeed} (${done}/5)</p>`}</div></section>`;
};
async function certCanvas(name) {
  try { await document.fonts.load(`800 60px ${T.font}`) } catch (e) {}
  const c = document.createElement('canvas'); c.width = 1600; c.height = 1130; const x = c.getContext('2d'), k = T.c, done = MODULES.filter(m => mstat(m).done).length;
  x.fillStyle = k.bg; x.fillRect(0, 0, 1600, 1130); x.strokeStyle = k.a; x.lineWidth = 24; x.strokeRect(30, 30, 1540, 1070); x.strokeStyle = k.b; x.lineWidth = 4; x.strokeRect(70, 70, 1460, 990);
  const img = new Image(); img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(MASCOTS[D.theme].replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" '));
  await new Promise(r => { img.onload = r; img.onerror = r });
  try { x.drawImage(img, 1260, 760, 220, 256) } catch (e) {}
  x.fillStyle = k.ink; x.textAlign = 'center';
  x.font = `800 58px ${T.font}, Inter, sans-serif`; x.fillText(en() ? 'Symbolic Certificate of Participation' : 'Certificado Simbólico de Participação', 800, 220);
  x.font = '500 30px Inter, sans-serif'; x.fillText(en() ? 'Lab "How NOT to do it" — LGPD, GDPR and information security' : 'Laboratório “Como NÃO fazer” — LGPD, GDPR e segurança da informação', 800, 280);
  x.font = '500 32px Inter, sans-serif'; x.fillText(en() ? 'awarded to' : 'conferido a', 800, 420);
  x.fillStyle = k.a; x.font = `800 84px ${T.font}, Inter, sans-serif`; x.fillText(name || '—', 800, 530);
  x.fillStyle = k.ink; x.font = '500 32px Inter, sans-serif';
  x.fillText(en() ? `for completing ${done} of ${MODULES.length} modules with ${points()} points` : `por concluir ${done} de ${MODULES.length} módulos, com ${points()} pontos`, 800, 630);
  x.fillText(`${en() ? 'Universe' : 'Universo'}: ${T.country} · ${en() ? 'Guide' : 'Guia'}: ${T.guide.name}`, 800, 690);
  x.fillText(new Date().toLocaleDateString(en() ? 'en-GB' : 'pt-BR'), 800, 760);
  x.font = '600 26px Inter, sans-serif'; x.fillText(`${en() ? 'Issued by' : 'Emitido por'} ${CONFIG.author}`, 800, 900);
  x.font = '400 22px Inter, sans-serif'; x.fillStyle = k.b; x.fillText(en() ? 'Educational material with fictional data. No professional certification value.' : 'Material educativo com dados fictícios. Sem valor de certificação profissional.', 800, 1000);
  return c;
}

/* --- privacidade do próprio site (o exemplo certo) --- */
const anOn = () => !!(CONFIG.analytics && CONFIG.analytics.src && CONFIG.analytics.websiteId);
V.privacidade = () => `<section class="band"><div class="wrap doc"><h1>${en() ? 'Privacy notice of this site' : 'Aviso de privacidade deste site'}</h1>
  <p class="lead">Este site ensina pelo mau exemplo, mas trata os <b>seus</b> dados do jeito certo. Aqui está, em linguagem simples, tudo o que acontece.</p>
  <div class="scroll" tabindex="0" role="region" aria-label="Tratamentos"><table class="tbl stack"><thead><tr><th scope="col">O quê</th><th scope="col">Para quê</th><th scope="col">Onde fica</th><th scope="col">Base legal</th></tr></thead><tbody>
  <tr><td>Perfil, nível, tema, progresso, rascunhos e respostas do diagnóstico</td><td>Fazer o laboratório funcionar e lembrar onde você parou</td><td>Só no seu navegador (armazenamento local); não enviamos a ninguém</td><td>Não há envio ao controlador; você apaga quando quiser</td></tr>
  <tr><td>Perguntas ao guia com IA (quando disponível)</td><td>Gerar a resposta</td><td>Enviadas ao serviço de IA no momento da pergunta</td><td>Ação sua, a cada pergunta</td></tr>
  <tr><td>Métricas de uso (páginas visitadas, de forma agregada)</td><td>Saber quais módulos ajudam mais</td><td>${anOn() ? 'Ferramenta Umami auto-hospedada' : 'Não configuradas nesta versão'}</td><td>Consentimento (LGPD art. 7º, I), só se você aceitar</td></tr>
  <tr><td>Contato após o diagnóstico</td><td>Conversar, se você quiser</td><td>Só se você clicar; abre o seu e-mail ou WhatsApp</td><td>Iniciativa sua</td></tr></tbody></table></div>
  <h2>Seus direitos</h2><p>Você pode apagar todos os dados locais agora mesmo e mudar sua escolha sobre métricas a qualquer momento, com o mesmo esforço com que aceitou.</p>
  <div class="row"><button class="btn ghost" data-act="prefs">Preferências de privacidade</button><button class="btn ghost" data-act="wipe">Apagar meus dados deste navegador</button></div>
  <p class="small mut">Responsável: ${esc(CONFIG.author)}. ${CONFIG.contact?.email ? `Contato do encarregado: ${esc(CONFIG.contact.email)}.` : 'Contato do encarregado: a definir antes da publicação.'}</p></div></section>`;
function consentBanner(force) {
  const old = $('#cbar'); if (old) old.remove();
  if (!force && (D.consent !== null || !anOn())) return;
  const d = document.createElement('section'); d.id = 'cbar'; d.className = 'cbar'; d.setAttribute('aria-label', 'Privacidade');
  d.innerHTML = `<div><p style="margin:0"><b>${en() ? 'Usage metrics?' : 'Podemos medir o uso?'}</b> ${en() ? 'Aggregated page counts help improve the modules. Nothing is pre-selected and the site works the same either way.' : 'Contagem agregada de páginas ajuda a melhorar os módulos. Nada vem marcado, e o site funciona igual nas duas opções.'} <a href="#privacidade">${en() ? 'Details' : 'Detalhes'}</a>${anOn() ? '' : ` <span class="small mut">(${en() ? 'not configured in this environment' : 'não configuradas neste ambiente'})</span>`}</p>
  <div class="row"><button class="btn" data-act="cyes">${en() ? 'Allow' : 'Permitir'}</button><button class="btn" data-act="cno">${en() ? 'Decline' : 'Recusar'}</button></div></div>`;
  document.body.appendChild(d);
}
function loadAnalytics() { if (!anOn() || D.consent !== true || $('#umami')) return; const sc = document.createElement('script'); sc.id = 'umami'; sc.defer = true; sc.src = CONFIG.analytics.src; sc.dataset.websiteId = CONFIG.analytics.websiteId; document.head.appendChild(sc) }
function loadVLibras() {
  if (!CONFIG.vlibras || document.querySelector('[vw]')) return;
  const w = document.createElement('div'); w.setAttribute('vw', ''); w.className = 'enabled'; w.innerHTML = '<div vw-access-button class="active"></div><div vw-plugin-wrapper><div class="vw-plugin-top-wrapper"></div></div>'; document.body.appendChild(w);
  const sc = document.createElement('script'); sc.src = 'https://vlibras.gov.br/app/vlibras-plugin.js'; sc.onload = () => { try { new window.VLibras.Widget('https://vlibras.gov.br/app') } catch (e) {} }; sc.onerror = () => w.remove(); document.body.appendChild(sc);
}
/* --- sobre e acessibilidade --- */
V.sobre = () => `<section class="band"><div class="wrap doc"><h1>${en() ? 'About the project' : 'Sobre o projeto'}</h1>
  <p>${en() ? 'An educational lab that teaches data protection through deliberately wrong examples, each paired with an explanation and the fixed version.' : 'Um laboratório educativo que ensina proteção de dados por exemplos deliberadamente errados, cada um acompanhado de explicação e da versão corrigida.'}</p>
  <h2>${en() ? 'Requirements coverage' : 'Cobertura dos requisitos'}</h2><div class="scroll" tabindex="0" role="region" aria-label="${en() ? 'Requirements' : 'Requisitos'}"><table class="tbl stack"><thead><tr><th scope="col">${en() ? 'Requirement' : 'Requisito'}</th><th scope="col">${en() ? 'How' : 'Como foi atendido'}</th></tr></thead><tbody>
  ${[['Perfil adaptativo', 'Questionário inicial; trilha reordenada por perfil e interesses; dicas de código para desenvolvedores; tudo alterável em Ajustes.'], ['Níveis de profundidade', 'Iniciante, intermediário e avançado mudam resumos, abas do guia e detalhamento normativo.'], ['Temas com identidade própria', '4 universos originais com paleta, tipografia, mascote, nomes, moeda, documento e falas próprias.'], ['Guia que aponta', 'O mascote do tema aparece ao lado do elemento com uma seta; no celular, acopla embaixo e aponta para cima.'], ['14 módulos', 'Cena com marcadores, normas, banco de 10 questões (5 sorteadas por rodada) e roteiro de aula. Novos: retenção e descarte, desenvolvimento seguro, saúde e dados sensíveis, RH.'], ['Quiz, pontos, medalhas, certificado', 'Aprovação com 3 de 5; insígnias por módulo; certificado simbólico emitido pela Thinkflow Tecnologia.'], ['Autoria e beta', 'Créditos da Thinkflow no rodapé e no certificado; aviso de beta sem revisão jurídica externa.'], ['Métricas com consentimento', 'Umami (MIT), carregado só após “Permitir”; botões equivalentes; revogação no rodapé; aviso de privacidade do próprio site.'], ['VLibras', 'Widget carregado no domínio próprio (o link do Claude bloqueia scripts externos).'], ['Contato no diagnóstico', 'Botão de e-mail/WhatsApp configurável, sem envio automático.'], ['Assistente com IA real', 'Ativa dentro do Claude; no domínio próprio, guia roteirizado (IA exige backend).'], ['Modo instrutor', 'Roteiro de aula e perguntas de discussão por módulo.'], ['Versão em inglês', 'Interface e resumos em inglês; textos completos traduzidos sob demanda pela IA.'], ['Mobile e tablet', 'Layout fluido em qualquer orientação; alvos de toque de 44 px.'], ['eMAG e WCAG', 'Barra de acessibilidade, atalhos 1–6, alto contraste, ajuste de fonte, foco visível, rótulos e regiões.'], ['Diagnóstico sem compromisso', '22 perguntas em 11 domínios, resultado local, relatório, plano com IA e botão de contato.']].map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}</tbody></table></div>
  <h2>${en() ? 'References' : 'Referências'}</h2><ul class="refs">
   <li><a href="https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm">LGPD — Lei 13.709/2018</a></li><li><a href="https://eur-lex.europa.eu/eli/reg/2016/679/oj">GDPR — Regulamento (UE) 2016/679</a></li>
   <li><a href="https://www.gov.br/anpd/pt-br">ANPD — guias e resoluções</a></li><li><a href="https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/Lei/L15211.htm">ECA Digital — Lei 15.211/2025</a></li>
   <li><a href="https://owasp.org/www-project-top-ten/">OWASP Top 10</a> · <a href="https://owasp.org/www-project-juice-shop/">OWASP Juice Shop</a></li>
   <li><a href="https://www.edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-032022-deceptive-design-patterns-social-media_en">EDPB — Diretrizes 03/2022</a></li><li><a href="https://www.gov.br/governodigital/pt-br/acessibilidade-e-usuario/acessibilidade-digital/modelo-de-acessibilidade">eMAG</a> · <a href="https://www.w3.org/TR/WCAG21/">WCAG 2.1</a></li><li><a href="https://cartilha.cert.br/">Cartilha CERT.br</a></li></ul>
  <h2>${en() ? 'Care taken' : 'Cuidados'}</h2><ul><li>Domínios <code>.example</code> e IPs <code>203.0.113.0/24</code> são reservados para documentação.</li><li>Somente documentos em formato fictício; a opção de CPF foi removida.</li><li>Universos, mascotes e nomes são originais; nenhum personagem ou obra protegida.</li><li>Progresso fica só neste navegador; perguntas ao guia com IA são enviadas ao Claude para gerar a resposta.</li></ul></div></section>`;
V.acessibilidade = () => `<section class="band"><div class="wrap doc"><h1>${L.a11y}</h1><p>${en() ? 'This site aims at WCAG 2.1 level AA and follows eMAG recommendations. It has not undergone a formal audit.' : 'Este site busca o nível AA da WCAG 2.1 e segue as recomendações do eMAG. Ainda não passou por auditoria formal.'}</p>
  <h2>${en() ? 'Keyboard shortcuts' : 'Teclas de atalho'}</h2><ul><li>1 — ${L.skipMain}</li><li>2 — ${L.skipNav}</li><li>3 — ${en() ? 'module search (Track page)' : 'busca de módulos (página Trilha)'}</li><li>4 — ${L.skipFoot}</li><li>5 — ${en() ? 'this page' : 'esta página'}</li><li>6 — ${L.contrast}</li></ul>
  <p class="small mut">Chrome/Edge: Alt + número · Firefox: Alt + Shift + número · Safari: Control + Option + número.</p>
  <h2>${en() ? 'Features' : 'Recursos'}</h2><ul><li>${L.contrast}, ${L.fontUp.toLowerCase()} / ${L.fontDown.toLowerCase()}</li><li>${en() ? 'Respects reduced-motion preference' : 'Respeita a preferência por movimento reduzido'}</li><li>${en() ? 'Visible focus, labelled controls, live regions for feedback' : 'Foco visível, controles rotulados e regiões dinâmicas para retorno'}</li><li>${en() ? 'Works in portrait and landscape; content reflows at 320 px' : 'Funciona em retrato e paisagem; conteúdo se reorganiza a partir de 320 px'}</li><li>${en() ? 'Guide card is a non-modal dialog; Esc closes it and returns focus' : 'O cartão do guia é um diálogo não modal; Esc fecha e devolve o foco'}</li></ul>
  <h2>${en() ? 'Known limitations' : 'Limitações conhecidas'}</h2><ul><li>${en() ? 'Some module texts are Portuguese-only without AI.' : 'Sem IA, parte dos textos dos módulos fica só em português.'}</li><li>${en() ? 'The certificate image has text alternative only on screen.' : 'A imagem do certificado tem alternativa textual apenas na tela.'}</li></ul></div></section>`;

/* ================= roteamento ================= */
function render() {
  closeGuide(false);
  const h = location.hash.slice(1) || 'inicio';
  let html, title;
  if (h.startsWith('m-') && MOD[h.slice(2)]) { const m = MOD[h.slice(2)]; html = V.mod(m); title = en() ? m.en : m.t }
  else { const k = V[h] ? h : 'inicio'; html = V[k](); title = L.nav[k] || (k === 'acessibilidade' ? L.a11y : k === 'privacidade' ? (en() ? 'Privacy' : 'Privacidade') : '') }
  main.innerHTML = html; document.title = `${title} — Como NÃO fazer`;
  $$('#menu a').forEach(a => a.setAttribute('aria-current', (a.getAttribute('href') === '#' + h || (h.startsWith('m-') && a.getAttribute('href') === '#trilha')) ? 'page' : 'false'));
  if (h === 'golpes') scamList(); if (h === 'gerador') genRun();
  if (h === 'laboratorio') $('#labFix').onchange = e => { D.labFix = e.target.checked; save(); render() };
  if (h === 'trilha') $('#busca').oninput = e => { const s = e.target.value.toLowerCase(); $$('#modGrid .mod').forEach(a => { const m = MOD[a.getAttribute('href').slice(3)]; a.hidden = s && !(m.t + m.en + m.norms.join(' ') + m.sum.int).toLowerCase().includes(s) }) };
  if (h === 'diagnostico') $('#diagF').onsubmit = e => { e.preventDefault(); const f = new FormData(e.target); D.diag.meta = { porte: f.get('porte'), sens: !!f.get('sens'), kids: !!f.get('kids'), intl: !!f.get('intl'), ia: !!f.get('ia') }; D.diag.a = {}; for (const [k, v] of f) if (k[0] === 'q') D.diag.a[k] = v; D.diagDone = true; save(); checkMedals(); $('#diagR').innerHTML = diagResult(); $('#diagR').focus() };
  if (render.last !== h) scrollTo(0, 0); render.last = h;
}
function progressUI() { const n = LAB.filter(v => D.seen['lab:' + v.id]).length, el = $('#labN'); if (el) { el.textContent = `${n} / 10 ${L.studied}`; el.previousElementSibling.firstElementChild.style.width = n * 10 + '%' } }
addEventListener('hashchange', () => { const h = location.hash.slice(1); if (['conteudo', 'menu', 'rodape'].includes(h)) return; render() });

/* ================= eventos ================= */
document.addEventListener('click', async e => {
  const sk = e.target.closest('[data-skip]'); if (sk) { e.preventDefault(); const el = document.getElementById(sk.dataset.skip); el.focus(); el.scrollIntoView(); return }
  const p = e.target.closest('.pin'); if (p) { openGuide(p.dataset.pin); return }
  const gt = e.target.closest('[data-gtab]'); if (gt) { G.tab = gt.dataset.gtab; guideBody(G.keys[G.i]); place(); $(`#gt-${G.tab}`).focus(); return }
  const sm = e.target.closest('.msg'); if (sm) { scamOpen(+sm.dataset.g); return }
  const sa = e.target.closest('[data-sa]'); if (sa) { const i = +sa.dataset.i; D.golpes[i] = sa.dataset.sa === '1'; save(); toast(D.golpes[i] === GOLPES()[i].scam ? `+10 ${L.points}` : T.puns.fail); checkMedals(); scamList(); scamOpen(i); return }
  const a = e.target.closest('[data-act]'); if (!a) return;
  const act = a.dataset.act;
  if (act === 'onb') { $('#settings').open = false; onboarding() }
  else if (act === 'gclose') closeGuide();
  else if (act === 'prefs') consentBanner(true);
  else if (act === 'cyes' || act === 'cno') { D.consent = act === 'cyes'; save(); $('#cbar')?.remove(); toast(D.consent ? (en() ? 'Thanks! Metrics allowed.' : 'Obrigado! Métricas permitidas.') : (en() ? 'Done. No metrics.' : 'Pronto. Sem métricas.')); if (D.consent) loadAnalytics(); else if ($('#umami')) location.reload() }
  else if (act === 'wipe') { try { localStorage.removeItem('lab2') } catch (e) {} location.hash = 'inicio'; location.reload() }
  else if (act === 'gnext' || act === 'gprev') { const k = G.keys[G.i + (act === 'gnext' ? 1 : -1)]; if (k) openGuide(k) }
  else if (act === 'gfix') { D.labFix = !D.labFix; save(); const k = G.keys[G.i]; render(); openGuide(k) }
  else if (act === 'qa') { const m = MOD[a.dataset.m], qi = +a.dataset.q, ch = $(`input[name="q-${m.id}-${qi}"]:checked`); if (!ch) { toast(en() ? 'Pick an option.' : 'Escolha uma opção.'); return } const first = (D.quiz[m.id] || {})[qi] === undefined; (D.quiz[m.id] ||= {})[qi] = +ch.value; (D.qround[m.id] ||= {})[qi] = +ch.value; const st = mstat(m); if (st.ans === QN && st.ok >= QPASS) D.qpass[m.id] = true; save(); toast(+ch.value === m.quiz[qi].a ? `${T.puns.ok}${first ? ' +20' : ''}` : T.puns.fail); checkMedals(); const k = draw(m).indexOf(qi) + 1; a.closest('fieldset').outerHTML = quizQ(m, m.quiz[qi], qi, +ch.value, trMod(m)?.quiz?.[qi], k); if (st.ans === QN) render() }
  else if (act === 'qpin') { const p = $(`.scene .pin[data-pin="${a.dataset.k}"]`); if (p) { p.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); setTimeout(() => p.click(), 350) } }
  else if (act === 'qnew') { const m = MOD[a.dataset.m]; draw(m, true); render(); setTimeout(() => $('.quiz')?.scrollIntoView({ block: 'start' }), 30) }
  else if (act === 'copyplan') { const m = MOD[a.dataset.id], x = m.aula; copy(`${m.t}\n${L.objective}: ${x.obj}\n${L.duration}: ${x.dur}\n\n${x.steps.map((s, i) => `${i + 1}. ${s}`).join('\n')}\n\n${L.discussion}:\n${x.disc.map(s => '- ' + s).join('\n')}`) }
  else if (act === 'gen') genRun();
  else if (act === 'gcsv') copy(csv()); else if (act === 'gjson') copy(JSON.stringify(GEN, null, 2)); else if (act === 'gsave') saveFile(`massa-ficticia-${D.theme}.csv`, '﻿' + csv());
  else if (act === 'dcopy') copy(diagReport()); else if (act === 'dsave') saveFile('diagnostico-protecao-de-dados.md', diagReport());
  else if (act === 'dai') { const out = $('#dOut'); out.hidden = false; ask(`Com base neste diagnóstico, escreva um plano de ação 30-60-90 dias, objetivo e priorizado, com no máximo 220 palavras:\n${diagReport()}`, 'Diagnóstico de maturidade da organização do aluno', out) }
  else if (act === 'cert') { const c = await certCanvas($('#cName').value.trim()); D.name = $('#cName').value.trim(); save(); $('#certOut').innerHTML = `<img src="${c.toDataURL('image/png')}" alt="${esc((en() ? 'Certificate for ' : 'Certificado de ') + (D.name || '—'))}" style="width:100%;max-width:800px;border-radius:12px;margin-top:12px">` }
  else if (act === 'certsave') { const c = await certCanvas($('#cName').value.trim()); c.toBlob(b => b && saveFile('certificado-como-nao-fazer.png', b), 'image/png') }
  else if (act === 'tr' || act === 'trlab') {
    if (!AI) return; a.disabled = true; a.textContent = L.thinking;
    try {
      if (act === 'tr') { const m = MOD[a.dataset.id]; const src = { sum: m.sum[D.level], errs: m.errs.map(x => ({ t: x.t, simple: x.simple, wrong: x.wrong, fix: x.fix, adv: x.adv, law: x.law })), quiz: m.quiz.map(q => ({ s: q.s, q: q.q, o: q.o, why: q.why, note: q.note || '' })) }; const v = await AI.json('Translate every string value in this JSON from Brazilian Portuguese to English. Keep the same keys, array lengths and order. Keep legal citations recognizable (e.g. "LGPD art. 46"). Return only the JSON.\n' + JSON.stringify(src), { cache: true }); D.tr[m.id] = { sum: { [D.level]: v.sum }, errs: v.errs, quiz: v.quiz } }
      else { const v = await AI.json('Translate every string value in this JSON array from Brazilian Portuguese to English. Keep keys, length and order. Return only the JSON.\n' + JSON.stringify(LAB.map(x => ({ t: x.t, simple: x.simple, wrong: x.wrong, fix: x.fix, adv: x.adv, law: x.law }))), { cache: true }); D.tr.lab = v }
      save(); render();
    } catch (err) { a.disabled = false; a.textContent = L.translate; toast(L.unavailable) }
  }
});
document.addEventListener('submit', e => {
  const f = e.target.closest('[data-ask]'); if (!f) return; e.preventDefault();
  const q = $('#gAsk').value.trim(); if (!q) return; const it = item(f.dataset.ask);
  ask(q, `Falha "${it.t}": ${it.wrong} Como corrigir: ${it.fix.join('; ')}. Normas: ${it.law.join('; ')}.`, $('#gOut'));
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { if (G.on) closeGuide(); if ($('#chat').classList.contains('open')) toggleChat(false); $('#settings').open = false }
  const tab = e.target.closest?.('[role=tab]'); if (tab && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) { const t = $$('[role=tab]', tab.parentElement); const i = (t.indexOf(tab) + (e.key === 'ArrowRight' ? 1 : -1) + t.length) % t.length; t[i].click() }
});
$('#btnContrast').onclick = () => { D.contrast = !D.contrast; save(); applyTheme() };
$('#btnFontUp').onclick = () => { D.fs = Math.min(150, D.fs + 10); save(); applyTheme() };
$('#btnFontDown').onclick = () => { D.fs = Math.max(90, D.fs - 10); save(); applyTheme() };
$('#btnLang').onclick = () => { D.lang = en() ? 'pt' : 'en'; save(); applyTheme(); render() };

/* ================= chat do mascote ================= */
function chips() { const c = en() ? ['Sensitive data?', 'LGPD vs GDPR', 'Incident deadline', 'Legal bases'] : ['O que é dado sensível?', 'LGPD × GDPR', 'Prazo de incidente', 'Bases legais']; $('#chips').innerHTML = c.map(x => `<button type="button">${x}</button>`).join('') }
function bubble(t, who) { const d = document.createElement('div'); d.className = 'bub ' + who; d.textContent = t; $('#clog').appendChild(d); $('#clog').scrollTop = 1e9; return d }
function chatAsk(q) { bubble(q, 'u'); const out = bubble('', 'k'); const h = location.hash.slice(1); ask(q.replace('×', 'vs'), `Página atual: ${h || 'inicio'}.`, out).then(() => { $('#clog').scrollTop = 1e9 }) }
function toggleChat(o) { $('#chat').classList.toggle('open', o); $('#fab').setAttribute('aria-expanded', o); if (o) { if (!$('#clog').children.length) bubble(T.puns.hello + (AI ? '' : '\n\n' + L.aiOff), 'k'); $('#cIn').focus() } else $('#fab').focus() }
$('#fab').onclick = () => toggleChat(!$('#chat').classList.contains('open'));
$('#chatX').onclick = () => toggleChat(false);
$('#chips').onclick = e => { const b = e.target.closest('button'); if (b) chatAsk(b.textContent) };
$('#cForm').onsubmit = e => { e.preventDefault(); const q = $('#cIn').value.trim(); if (!q) return; $('#cIn').value = ''; chatAsk(q) };

/* ================= início ================= */
applyTheme(); render();
if (!D.profile) onboarding();
consentBanner(); loadAnalytics(); loadVLibras();
}
