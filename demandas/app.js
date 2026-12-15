/* =========================================================
   Controle de Demandas — app.js
   HTML + CSS + JS puro. Dados no Supabase (tabela demandas_itens).
   Este repositório é público: nunca coloque nomes ou valores de clientes aqui.
   ========================================================= */
(() => {
  'use strict';

  /* ---------------------------------------------------------
     1. CONSTANTES
     --------------------------------------------------------- */
  const LOCAL_KEY = 'isso-demandas:aparelho'; // tema e tela, só neste aparelho

  const STATUSES = [
    { id: 'todo', label: 'A fazer', color: '#9a9aa1' },
    { id: 'doing', label: 'Em produção', color: '#3e8ae6' },
    { id: 'review', label: 'Aprovação do cliente', color: '#8e4ec6' },
    { id: 'done', label: 'Concluído', color: '#30a46c' },
  ];

  const TYPES = [
    { id: 'social', label: 'Social media', icon: 'social' },
    { id: 'trafego', label: 'Tráfego pago', icon: 'trafego' },
    { id: 'site', label: 'Site', icon: 'site' },
    { id: 'design', label: 'Design', icon: 'design' },
    { id: 'pagar', label: 'A pagar', icon: 'pagar' },
    { id: 'receber', label: 'A receber', icon: 'receber' },
    { id: 'marketplace', label: 'Marketplace', icon: 'bag' },
    { id: 'outro', label: 'Outro', icon: 'dots' },
  ];

  const PRIORITIES = [
    { id: 'urgente', label: 'Urgente', color: '#e5484d', rank: 0 },
    { id: 'alta', label: 'Alta', color: '#e2a336', rank: 1 },
    { id: 'media', label: 'Média', color: '#3e8ae6', rank: 2 },
    { id: 'baixa', label: 'Baixa', color: '#9a9aa1', rank: 3 },
  ];

  const REPEATS = [
    { id: 'none', label: 'Não repete' },
    { id: 'daily', label: 'Todo dia' },
    { id: 'workdays', label: 'Dias úteis (seg a sex)' },
    { id: 'every2', label: 'A cada 2 dias' },
    { id: 'days', label: 'Dias da semana…' },
    { id: 'weekly', label: 'Toda semana' },
    { id: 'monthly', label: 'Todo mês' },
  ];
  const WEEKDAY_LETTERS = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S']; // getDay(): 0 = domingo
  const WEEKDAY_NAMES = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

  const PALETTE = ['#141416', '#e5484d', '#30a46c', '#e2a336', '#3e8ae6', '#8e4ec6', '#d6409f', '#12a594', '#f76b15', '#6e56cf'];

  const MONTHS_SHORT = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
  const WEEKDAYS_SHORT = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];

  const ICONS = {
    plus: '<path d="M12 5v14M5 12h14"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    alert: '<circle cx="12" cy="12" r="9"/><path d="M12 8v4.5M12 16h.01"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    done: '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.8 2.8L16 10"/>',
    checklist: '<path d="M10 6h10M10 12h10M10 18h10"/><path d="M3.5 6l1.3 1.3L7.5 4.6M3.5 12l1.3 1.3 2.7-2.7M3.5 18l1.3 1.3 2.7-2.7"/>',
    repeat: '<path d="M17 2l3 3-3 3"/><path d="M4 11V9a4 4 0 014-4h12"/><path d="M7 22l-3-3 3-3"/><path d="M20 13v2a4 4 0 01-4 4H4"/>',
    flag: '<path d="M5 21V4"/><path d="M5 4h11l-2 4 2 4H5" fill="currentColor"/>',
    flagLine: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0116 0"/>',
    client: '<path d="M3 12V4a1 1 0 011-1h8l9 9-9 9-9-9z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
    status: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.5"/>',
    type: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    social: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18h2"/>',
    trafego: '<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
    site: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18"/>',
    design: '<path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.6 7.6"/><circle cx="11" cy="11" r="2"/>',
    pagar: '<circle cx="12" cy="12" r="9"/><path d="M12 16V8M8.5 11.5L12 8l3.5 3.5"/>',
    receber: '<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8.5 12.5L12 16l3.5-3.5"/>',
    money: '<rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 9.5v5M18 9.5v5"/>',
    bag: '<circle cx="9" cy="20" r="1.4"/><circle cx="17" cy="20" r="1.4"/><path d="M2.5 3.5h2.2l2.5 12h10.6l2.2-8.5H6"/>',
    dots: '<circle cx="5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="19" cy="12" r="1.2"/>',
    trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13a1 1 0 001 1h8a1 1 0 001-1l1-13M9 7V4h6v3"/>',
    copy: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 012-2h8"/>',
    chevL: '<path d="M15 6l-6 6 6 6"/>',
    chevR: '<path d="M9 6l6 6-6 6"/>',
    download: '<path d="M12 4v12M7 11l5 5 5-5M5 20h14"/>',
    upload: '<path d="M12 20V8M7 13l5-5 5 5M5 4h14"/>',
    sparkle: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 17l.7 1.8 1.8.7-1.8.7L19 22l-.7-1.8-1.8-.7 1.8-.7z"/>',
    sort: '<path d="M8 4v16M4 8l4-4 4 4M16 20V4M20 16l-4 4-4-4"/>',
  };
  const ico = (name) => `<svg viewBox="0 0 24 24">${ICONS[name] || ''}</svg>`;

  /* ---------------------------------------------------------
     2. UTILITÁRIOS
     --------------------------------------------------------- */
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

  const esc = (str) =>
    String(str ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const pad = (n) => String(n).padStart(2, '0');
  const toISODate = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const parseDate = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const todayStr = () => toISODate(new Date());
  const addDays = (s, n) => { const d = parseDate(s); d.setDate(d.getDate() + n); return toISODate(d); };
  const addMonths = (s, n) => {
    const d = parseDate(s); const day = d.getDate();
    d.setDate(1); d.setMonth(d.getMonth() + n);
    const last = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
    d.setDate(Math.min(day, last));
    return toISODate(d);
  };
  const diffDays = (a, b) => Math.round((parseDate(a) - parseDate(b)) / 86400000);
  const fmtShort = (s) => { const d = parseDate(s); return `${d.getDate()} ${MONTHS_SHORT[d.getMonth()]}`; };
  const fmtBR = (s) => { const d = parseDate(s); return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}`; };
  const fmtDateTime = (iso) =>
    new Date(iso).toLocaleDateString('pt-BR', { day: 'numeric', month: 'short', year: 'numeric' });

  const fmtLong = (s) => {
    const t = parseDate(s).toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' });
    return t.charAt(0).toUpperCase() + t.slice(1);
  };
  const relDay = (s) => {
    const n = diffDays(s, todayStr());
    if (n === 0) return 'Hoje';
    if (n === 1) return 'Amanhã';
    if (n === -1) return 'Ontem';
    return n > 0 ? `Em ${n} dias` : `Há ${-n} dias`;
  };
  const isMoneyType = (type) => type === 'pagar' || type === 'receber';
  const moneySums = (list) => list.reduce((acc, d) => {
    const v = Number(d.amount);
    if (isMoneyType(d.type) && isFinite(v) && d.amount !== '') {
      acc[d.type] += v;
      if (isDone(d)) acc[d.type + 'Done'] += v;
    }
    return acc;
  }, { receber: 0, pagar: 0, receberDone: 0, pagarDone: 0 });
  const fmtMoney = (v) => {
    const n = Number(v);
    if (v === '' || v == null || !isFinite(n)) return '';
    return n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
  };
  const moneyColor = (type) => (type === 'pagar' ? 'var(--red)' : 'var(--green)');

  const hexToRgba = (hex, a) => {
    const h = hex.replace('#', '');
    const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16);
    return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`;
  };
  const initials = (name) =>
    name.trim().split(/\s+/).slice(0, 2).map((p) => p[0]).join('').toUpperCase() || '?';
  const colorFor = (str) => {
    let h = 0; for (const c of str) h = (h * 31 + c.charCodeAt(0)) >>> 0;
    return PALETTE[h % PALETTE.length];
  };

  const byId = (list, id) => list.find((x) => x.id === id);
  const statusOf = (id) => byId(STATUSES, id) || STATUSES[0];
  const typeOf = (id) => byId(TYPES, id);
  const prioOf = (id) => byId(PRIORITIES, id) || PRIORITIES[2];
  const clientOf = (id) => byId(state.clients, id);
  const memberOf = (id) => byId(state.members, id);

  /* ---------------------------------------------------------
     3. ESTADO + PERSISTÊNCIA
     --------------------------------------------------------- */
  function emptyFilters() {
    return { search: '', client: '', assignee: '', type: '', priority: '', due: '', quick: '' };
  }
  const DUE_FILTERS = [
    { id: 'today', label: 'Hoje' },
    { id: 'tomorrow', label: 'Amanhã' },
    { id: 'week', label: 'Próximos 7 dias' },
    { id: 'month', label: 'Este mês' },
    { id: 'overdue', label: 'Atrasadas' },
    { id: 'nodue', label: 'Sem prazo' },
  ];

  let state = normalize({ settings: local() });
  const ui = {
    filters: emptyFilters(),
    quickAdd: null,           // id do status com "adicionar rápido" aberto
    calMonth: (() => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), 1); })(),
    finMonth: (() => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), 1); })(),
    listSort: { key: 'due', dir: 1 },
    drawer: null,             // { id, isNew, draft }
    settingsTab: 'clients',
    dragId: null,
  };

  function local() {
    try { const l = JSON.parse(localStorage.getItem(LOCAL_KEY) || '{}'); return { theme: l.theme || 'light', view: l.view || 'today' }; }
    catch (e) { return { theme: 'light', view: 'today' }; }
  }

  /** Próxima data de uma repetição, depois de "from" (exclusive). */
  function advanceRepeat(from, repeat, days = []) {
    switch (repeat) {
      case 'daily': return addDays(from, 1);
      case 'every2': return addDays(from, 2);
      case 'weekly': return addDays(from, 7);
      case 'monthly': return addMonths(from, 1);
      case 'workdays': days = [1, 2, 3, 4, 5]; // fallthrough
      case 'days': {
        const set = days && days.length ? days : [parseDate(from).getDay()];
        let d = from;
        for (let i = 0; i < 8; i++) { d = addDays(d, 1); if (set.includes(parseDate(d).getDay())) return d; }
        return addDays(from, 7);
      }
      default: return addDays(from, 1);
    }
  }

  function repeatLabel(d) {
    if (d.repeat === 'days') {
      const ds = (d.repeatDays || []).slice().sort((a, b) => ((a + 6) % 7) - ((b + 6) % 7));
      return ds.length ? `Toda ${ds.map((x) => WEEKDAY_NAMES[x]).join(', ')}` : 'Dias da semana';
    }
    return byId(REPEATS, d.repeat)?.label || 'Recorrente';
  }

  function normalize(s) {
    return {
      demands: Array.isArray(s.demands) ? s.demands : [],
      clients: Array.isArray(s.clients) ? s.clients : [],
      members: Array.isArray(s.members) ? s.members : [],
      settings: { theme: 'light', view: 'board', ...(s.settings || {}) },
    };
  }

  function save() {
    const { theme, view } = state.settings;
    try { localStorage.setItem(LOCAL_KEY, JSON.stringify({ theme, view })); } catch (e) {}
    if (!pronto) return;
    clearTimeout(saveTimer);
    saveTimer = setTimeout(enviar, 400);
  }

  /* ---------------------------------------------------------
     3b. NUVEM (Supabase)
     Cada demanda, cliente e pessoa é uma linha em demandas_itens.
     Só vai para o banco o que mudou desde a última sincronização,
     então dois aparelhos abertos não apagam o trabalho um do outro.
     --------------------------------------------------------- */
  const CFG = {
    url: 'https://okyiixvdizsfufcrzwkn.supabase.co',
    // chave pública por natureza: quem protege os dados é o banco (RLS em supabase/demandas.sql)
    key: 'sb_publishable_2WbHDMivBA3TZhPSfexJ2Q_8eMTK61D',
    versao: '2.120.0',
  };
  const TIPOS = { demanda: 'demands', cliente: 'clients', pessoa: 'members' };
  let sb = null;            // cliente do Supabase
  let synced = new Map();   // "tipo|id" -> JSON que está no banco
  let pronto = false;       // só grava depois de carregar (nunca sobrescreve com tela vazia)
  let gravando = false;
  let saveTimer = null;

  async function conectar() {
    if (sb) return sb;
    const v = CFG.versao;
    const fontes = [
      `https://esm.sh/@supabase/supabase-js@${v}`,
      `https://cdn.jsdelivr.net/npm/@supabase/supabase-js@${v}/+esm`,
      `https://esm.run/@supabase/supabase-js@${v}`,
    ];
    for (const f of fontes) {
      try {
        const m = await import(f);
        if (!m.createClient) continue;
        // storageKey próprio: entrar aqui não mexe no login do Isso! CRM (mesmo domínio)
        sb = m.createClient(CFG.url, CFG.key, { auth: { storageKey: 'isso-demandas-auth', flowType: 'pkce' } });
        return sb;
      } catch (e) { /* tenta a próxima */ }
    }
    throw new Error('Não foi possível conectar. Verifique sua internet e tente de novo.');
  }

  function emLinhas(s) {
    const m = new Map();
    for (const [tipo, campo] of Object.entries(TIPOS)) s[campo].forEach((x) => m.set(`${tipo}|${x.id}`, JSON.stringify(x)));
    const { theme, view, ...config } = s.settings; // tema e tela ficam em cada aparelho
    m.set('config|geral', JSON.stringify(config));
    return m;
  }
  const chave = (k) => { const i = k.indexOf('|'); return { tipo: k.slice(0, i), id: k.slice(i + 1) }; };

  // jsonb não guarda a ordem dos campos: compara sempre com as chaves em ordem
  const canon = (v) => Array.isArray(v) ? v.map(canon)
    : v && typeof v === 'object' ? Object.keys(v).sort().reduce((o, k) => { if (v[k] !== undefined) o[k] = canon(v[k]); return o; }, {}) : v;
  const igual = (a, b) => a === b || (!!a && !!b && JSON.stringify(canon(JSON.parse(a))) === JSON.stringify(canon(JSON.parse(b))));

  function diferencas() {
    const agora = emLinhas(state);
    const mudou = [...agora].filter(([k, v]) => !igual(v, synced.get(k)));
    const saiu = [...synced.keys()].filter((k) => !agora.has(k));
    return { mudou, saiu };
  }
  const pendente = () => { if (!pronto) return false; const d = diferencas(); return !!(d.mudou.length || d.saiu.length); };

  async function baixar() {
    const linhas = [];
    for (let de = 0; ; de += 1000) {
      const { data, error } = await sb.from('demandas_itens').select('tipo,id,dados').order('tipo').order('id').range(de, de + 999);
      if (error) throw error;
      linhas.push(...data);
      if (data.length < 1000) break;
    }
    return linhas;
  }
  function aplicar(linhas) {
    const s = { demands: [], clients: [], members: [], settings: {} };
    synced = new Map();
    linhas.forEach((l) => {
      synced.set(`${l.tipo}|${l.id}`, JSON.stringify(l.dados));
      if (l.tipo === 'config') s.settings = l.dados; else if (TIPOS[l.tipo]) s[TIPOS[l.tipo]].push(l.dados);
    });
    const porNome = (a, b) => (a.ordem ?? 1e9) - (b.ordem ?? 1e9) || a.name.localeCompare(b.name, 'pt-BR');
    s.clients.sort(porNome); s.members.sort(porNome);
    s.demands.sort((a, b) => String(a.createdAt).localeCompare(String(b.createdAt)));
    state = normalize({ ...s, settings: { ...s.settings, ...local() } });
  }

  function estadoNuvem(txt, cls = '') {
    const el = $('#cloud'); if (!el) return;
    el.className = 'cloud ' + cls; el.textContent = txt;
  }

  async function enviar() {
    clearTimeout(saveTimer);
    if (!pronto || gravando) return;
    const { mudou, saiu } = diferencas();
    if (!mudou.length && !saiu.length) return estadoNuvem('Tudo salvo', 'ok');
    gravando = true; estadoNuvem('Salvando…');
    let falhou = false;
    try {
      if (mudou.length) {
        const { error } = await sb.from('demandas_itens').upsert(mudou.map(([k, v]) => ({ ...chave(k), dados: JSON.parse(v) })), { onConflict: 'tipo,id' });
        if (error) throw error;
        mudou.forEach(([k, v]) => synced.set(k, v));
      }
      for (const tipo of new Set(saiu.map((k) => chave(k).tipo))) {
        const ks = saiu.filter((k) => chave(k).tipo === tipo);
        for (let i = 0; i < ks.length; i += 100) {
          const parte = ks.slice(i, i + 100);
          const { error } = await sb.from('demandas_itens').delete().eq('tipo', tipo).in('id', parte.map((k) => chave(k).id));
          if (error) throw error;
          parte.forEach((k) => synced.delete(k));
        }
      }
    } catch (e) {
      falhou = true;
      console.warn('Falha ao salvar', e);
      estadoNuvem('Não salvou. Tentando de novo…', 'erro');
    }
    gravando = false;
    if (falhou) saveTimer = setTimeout(enviar, 5000);
    else if (pendente()) enviar();
    else estadoNuvem('Tudo salvo', 'ok');
  }

  // traz o que mudou em outro aparelho, sem atrapalhar quem está digitando
  async function atualizar() {
    const ocupado = () => !pronto || gravando || ui.drawer || ui.quickAdd || pendente()
      || settingsEl.classList.contains('open') || document.activeElement?.matches?.('input, textarea, select');
    if (ocupado()) return;
    try {
      const antes = JSON.stringify([...synced].sort());
      const linhas = await baixar();
      if (ocupado()) return;
      const depois = JSON.stringify(linhas.map((l) => [`${l.tipo}|${l.id}`, JSON.stringify(l.dados)]).sort());
      if (antes !== depois) { aplicar(linhas); render(); }
      estadoNuvem('Tudo salvo', 'ok');
    } catch (e) { estadoNuvem('Sem conexão', 'erro'); }
  }

  /* ---------------------------------------------------------
     4. REGRAS DE NEGÓCIO
     --------------------------------------------------------- */
  const isDone = (d) => d.status === 'done';
  const isOverdue = (d) => !isDone(d) && d.due && d.due < todayStr();
  const isToday = (d) => !isDone(d) && d.due === todayStr();
  const doneThisWeek = (d) => isDone(d) && d.completedAt && Date.now() - new Date(d.completedAt) < 7 * 86400000;

  function minOrder(status) {
    const os = state.demands.filter((d) => d.status === status).map((d) => d.order || 0);
    return os.length ? Math.min(...os) : 0;
  }
  function maxOrder(status) {
    const os = state.demands.filter((d) => d.status === status).map((d) => d.order || 0);
    return os.length ? Math.max(...os) : 0;
  }

  /** Muda o status cuidando de conclusão e recorrência. */
  function setStatus(d, status, { keepOrder = false } = {}) {
    if (d.status === status) return;
    const wasDone = isDone(d);
    d.status = status;
    if (!keepOrder) d.order = minOrder(status) - 1;
    if (status === 'done' && !wasDone) {
      d.completedAt = new Date().toISOString();
      if (d.repeat && d.repeat !== 'none') createNextRecurring(d);
    } else if (status !== 'done') {
      d.completedAt = null;
    }
  }

  function createNextRecurring(d) {
    const base = d.due || todayStr();
    let nextDue = advanceRepeat(base, d.repeat, d.repeatDays);
    // rotinas (diárias/semanais) não acumulam atraso: a próxima nunca fica no passado
    if (d.repeat !== 'monthly') {
      const t = todayStr();
      for (let i = 0; i < 400 && nextDue < t; i++) nextDue = advanceRepeat(nextDue, d.repeat, d.repeatDays);
    }
    const next = {
      ...d,
      id: uid(),
      status: 'todo',
      due: nextDue,
      completedAt: null,
      createdAt: new Date().toISOString(),
      checklist: d.checklist.map((c) => ({ ...c, id: uid(), done: false })),
      repeatDays: [...(d.repeatDays || [])],
      order: minOrder('todo') - 1,
    };
    // a anterior deixa de repetir (a "corrente" passa para a nova)
    d.repeat = 'none';
    state.demands.push(next);
    setTimeout(() => toast(`Próxima "${next.title}" criada para ${fmtBR(nextDue)}`), 50);
  }

  function newDraft(overrides = {}) {
    const f = ui.filters;
    return {
      id: uid(), title: '', desc: '', clientId: f.client || '', type: f.type || 'social',
      assignee: f.assignee || '', due: '', priority: f.priority || 'media', status: 'todo',
      checklist: [], repeat: 'none', repeatDays: [], amount: '', createdAt: new Date().toISOString(), completedAt: null, order: 0,
      ...overrides,
    };
  }

  function addDemand(d) {
    d.title = d.title.trim();
    d.order = minOrder(d.status) - 1;
    if (isDone(d)) d.completedAt = new Date().toISOString();
    state.demands.push(d);
    save();
  }

  function deleteDemand(id) {
    const idx = state.demands.findIndex((d) => d.id === id);
    if (idx < 0) return;
    const [removed] = state.demands.splice(idx, 1);
    save(); closeDrawer(); render();
    toast('Demanda excluída', {
      action: 'Desfazer',
      onAction: () => { state.demands.splice(idx, 0, removed); save(); render(); },
    });
  }

  /* ---------------------------------------------------------
     5. FILTROS
     --------------------------------------------------------- */
  function applyFilters(list, { ignoreQuick = false } = {}) {
    const f = ui.filters;
    const q = f.search.trim().toLowerCase();
    return list.filter((d) => {
      if (f.client && d.clientId !== f.client) return false;
      if (f.assignee && d.assignee !== f.assignee) return false;
      if (f.type && d.type !== f.type) return false;
      if (f.priority && d.priority !== f.priority) return false;
      if (q) {
        const hay = `${d.title} ${d.desc} ${clientOf(d.clientId)?.name || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (f.due) {
        const t = todayStr();
        if (f.due === 'nodue') { if (d.due) return false; }
        else if (!d.due) return false;
        else if (f.due === 'today' && d.due !== t) return false;
        else if (f.due === 'tomorrow' && d.due !== addDays(t, 1)) return false;
        else if (f.due === 'week' && (d.due < t || d.due > addDays(t, 7))) return false;
        else if (f.due === 'month' && d.due.slice(0, 7) !== t.slice(0, 7)) return false;
        else if (f.due === 'overdue' && !isOverdue(d)) return false;
      }
      if (!ignoreQuick && f.quick) {
        if (f.quick === 'overdue' && !isOverdue(d)) return false;
        if (f.quick === 'today' && !isToday(d)) return false;
        if (f.quick === 'review' && d.status !== 'review') return false;
        if (f.quick === 'doneWeek' && !doneThisWeek(d)) return false;
      }
      return true;
    });
  }
  const hasFilters = () => Object.values(ui.filters).some(Boolean);

  /* ---------------------------------------------------------
     6. RENDER — GERAL
     --------------------------------------------------------- */
  function render() {
    renderHeader();
    renderSidebar();
    renderStats();
    renderFilters();
    renderView();
    if (ui.drawer?.mode === 'day') renderDrawer();
  }

  function renderHeader() {
    const titles = { today: 'Hoje', board: 'Quadro', list: 'Lista', calendar: 'Calendário', finance: 'Financeiro' };
    $('#pageTitle').textContent = titles[state.settings.view];
    const sub = new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' });
    $('#pageSub').textContent = sub.charAt(0).toUpperCase() + sub.slice(1);
    $$('#viewNav .nav-item').forEach((b) => b.classList.toggle('active', b.dataset.view === state.settings.view));
    const pend = state.demands.filter((d) => isToday(d) || isOverdue(d)).length;
    const badge = $('#todayBadge');
    badge.textContent = pend || '';
    badge.classList.toggle('late', state.demands.some(isOverdue));
    $('.theme-label').textContent = state.settings.theme === 'dark' ? 'Modo claro' : 'Modo escuro';
  }

  function renderSidebar() {
    const open = state.demands.filter((d) => !isDone(d));
    const el = $('#clientList');
    if (!state.clients.length) {
      el.innerHTML = `<div class="side-empty">Nenhum cliente ainda. <button data-action="open-settings" data-tab="clients">Adicionar</button></div>`;
      return;
    }
    el.innerHTML =
      `<button class="client-item ${!ui.filters.client ? 'active' : ''}" data-action="filter-client" data-id="">
        <span class="dot" style="background:var(--border-strong)"></span>
        <span class="name">Todos os clientes</span>
        <span class="count">${open.length}</span>
      </button>` +
      state.clients.map((c) => `
        <button class="client-item ${ui.filters.client === c.id ? 'active' : ''}" data-action="filter-client" data-id="${esc(c.id)}">
          <span class="dot" style="background:${esc(c.color)}"></span>
          <span class="name">${esc(c.name)}</span>
          <span class="count">${open.filter((d) => d.clientId === c.id).length || ''}</span>
        </button>`).join('');
  }

  function renderStats() {
    const base = applyFilters(state.demands, { ignoreQuick: true });
    const items = [
      { id: 'overdue', label: 'Atrasadas', n: base.filter(isOverdue).length, cls: 'red', icon: 'alert' },
      { id: 'today', label: 'Vencem hoje', n: base.filter(isToday).length, cls: 'amber', icon: 'clock' },
      { id: 'review', label: 'Aguardando aprovação', n: base.filter((d) => d.status === 'review').length, cls: 'violet', icon: 'eye' },
      { id: 'doneWeek', label: 'Concluídas na semana', n: base.filter(doneThisWeek).length, cls: 'green', icon: 'done' },
    ];
    $('#stats').innerHTML = items.map((s) => `
      <button class="stat ${s.cls} ${ui.filters.quick === s.id ? 'active' : ''}" data-action="quick-filter" data-id="${s.id}" title="Filtrar: ${s.label}">
        <span class="stat-icon">${ico(s.icon)}</span>
        <span><div class="stat-num">${s.n}</div><div class="stat-label">${s.label}</div></span>
      </button>`).join('');
  }

  function renderFilters() {
    const f = ui.filters;
    const pill = (key, label, options) => `
      <label class="select-pill ${f[key] ? 'on' : ''}">
        <select data-filter="${key}" aria-label="${label}">
          <option value="">${label}</option>
          ${options.map((o) => `<option value="${esc(o.id)}" ${f[key] === o.id ? 'selected' : ''}>${esc(o.label || o.name)}</option>`).join('')}
        </select>
      </label>`;

    const chips = [];
    if (f.client) {
      const c = clientOf(f.client);
      if (c) chips.push(`<span class="chip"><span class="dot" style="width:8px;height:8px;border-radius:3px;background:${esc(c.color)}"></span>${esc(c.name)}<button data-action="clear-filter" data-key="client" title="Remover">${ico('x')}</button></span>`);
    }
    if (f.quick) {
      const labels = { overdue: 'Atrasadas', today: 'Vencem hoje', review: 'Aguardando aprovação', doneWeek: 'Concluídas na semana' };
      chips.push(`<span class="chip">${labels[f.quick]}<button data-action="clear-filter" data-key="quick" title="Remover">${ico('x')}</button></span>`);
    }

    $('#filters').innerHTML =
      pill('assignee', 'Responsável', state.members) +
      pill('type', 'Tipo', TYPES) +
      pill('priority', 'Prioridade', PRIORITIES) +
      pill('due', 'Prazo', DUE_FILTERS) +
      chips.join('') +
      (hasFilters() ? `<button class="clear-filters" data-action="clear-filters">Limpar filtros</button>` : '');
  }

  function renderView() {
    const v = state.settings.view;
    const fin = v === 'finance';
    $('#stats').style.display = fin ? 'none' : '';
    $('#filters').style.display = fin ? 'none' : '';
    if (fin) renderFinance();
    else if (v === 'today') renderToday();
    else if (v === 'list') renderList();
    else if (v === 'calendar') renderCalendar();
    else renderBoard();
  }

  /* ---------------------------------------------------------
     7. RENDER — PEÇAS REUTILIZÁVEIS
     --------------------------------------------------------- */
  function clientTag(id) {
    const c = clientOf(id);
    if (!c) return '';
    return `<span class="tag" style="background:${hexToRgba(c.color, 0.13)};color:${esc(c.color)}"><span class="dot" style="background:${esc(c.color)}"></span>${esc(c.name)}</span>`;
  }

  function avatar(memberId, lg = false) {
    const m = memberOf(memberId);
    if (!m) return '';
    return `<span class="avatar ${lg ? 'lg' : ''}" style="background:${colorFor(m.name)}" title="${esc(m.name)}">${esc(initials(m.name))}</span>`;
  }

  function dueMeta(d) {
    if (!d.due) return '';
    const diff = diffDays(d.due, todayStr());
    let label = fmtShort(d.due), cls = '', icon = 'calendar';
    if (!isDone(d)) {
      if (diff < 0) { cls = 'overdue'; icon = 'alert'; label = diff === -1 ? 'Ontem' : `${fmtShort(d.due)}`; }
      else if (diff === 0) { cls = 'today'; label = 'Hoje'; icon = 'clock'; }
      else if (diff === 1) label = 'Amanhã';
    }
    const title = cls === 'overdue' ? `Atrasada ${-diff} dia${diff === -1 ? '' : 's'}` : `Prazo: ${fmtBR(d.due)}`;
    return `<span class="meta ${cls}" title="${title}">${ico(icon)}${label}</span>`;
  }

  function checklistMeta(d) {
    if (!d.checklist?.length) return '';
    const done = d.checklist.filter((c) => c.done).length;
    const all = done === d.checklist.length;
    return `<span class="meta ${all ? 'all-done' : ''}" title="Checklist">${ico('checklist')}${done}/${d.checklist.length}</span>`;
  }

  function priorityFlag(d) {
    if (d.priority !== 'urgente' && d.priority !== 'alta') return '';
    const p = prioOf(d.priority);
    return `<span class="prio-flag" style="color:${p.color}" title="Prioridade ${p.label}">${ico('flag')}</span>`;
  }

  function amountMeta(d) {
    if (!isMoneyType(d.type) || !fmtMoney(d.amount)) return '';
    return `<span class="meta amount" style="color:${moneyColor(d.type)}" title="${d.type === 'pagar' ? 'Valor a pagar' : 'Valor a receber'}">${d.type === 'pagar' ? '−' : '+'} ${fmtMoney(d.amount)}</span>`;
  }

  function cardHTML(d) {
    const t = typeOf(d.type);
    return `
      <article class="card ${isDone(d) ? 'done' : ''}" draggable="true" data-action="open" data-id="${esc(d.id)}">
        ${(d.clientId && clientOf(d.clientId)) || ['urgente', 'alta'].includes(d.priority)
          ? `<div class="card-top">${clientTag(d.clientId)}${priorityFlag(d)}</div>` : ''}
        <div class="card-title">${esc(d.title)}</div>
        <div class="card-meta">
          ${dueMeta(d)}
          ${amountMeta(d)}
          ${checklistMeta(d)}
          ${d.repeat && d.repeat !== 'none' ? `<span class="meta" title="${esc(repeatLabel(d))}">${ico('repeat')}</span>` : ''}
          <span class="spacer"></span>
          ${t ? `<span class="meta" title="${esc(t.label)}">${ico(t.icon)}</span>` : ''}
          ${avatar(d.assignee)}
        </div>
      </article>`;
  }

  /* ---------------------------------------------------------
     7b. LINHA DE DEMANDA (usada em "Hoje" e no painel do dia)
     --------------------------------------------------------- */
  function rowHTML(d, { showDue = false } = {}) {
    const s = statusOf(d.status), t = typeOf(d.type);
    return `
      <div class="drow ${isDone(d) ? 'done' : ''}" data-action="open" data-id="${esc(d.id)}">
        <button class="check ${isDone(d) ? 'on' : ''}" data-action="toggle-done" data-id="${esc(d.id)}" title="${isDone(d) ? 'Reabrir' : 'Concluir'}">${isDone(d) ? ico('check') : ''}</button>
        <div class="drow-main">
          <div class="drow-title">${priorityFlag(d)}${esc(d.title)}</div>
          <div class="drow-meta">
            ${clientTag(d.clientId)}
            ${showDue ? dueMeta(d) : ''}
            ${amountMeta(d)}
            ${checklistMeta(d)}
            ${d.repeat && d.repeat !== 'none' ? `<span class="meta" title="${esc(repeatLabel(d))}">${ico('repeat')}</span>` : ''}
            ${t ? `<span class="meta" title="${esc(t.label)}">${ico(t.icon)}</span>` : ''}
          </div>
        </div>
        <span class="badge drow-status" style="color:${s.color};background:${hexToRgba(s.color, 0.13)}">${s.label}</span>
        ${avatar(d.assignee)}
      </div>`;
  }

  function moneyLine(list) {
    const m = moneySums(list);
    const parts = [];
    if (m.receber) parts.push(`<span class="money-pill rec">${ico('receber')} A receber ${fmtMoney(m.receber)}${m.receberDone ? ` <em>· ${fmtMoney(m.receberDone)} recebido</em>` : ''}</span>`);
    if (m.pagar) parts.push(`<span class="money-pill pag">${ico('pagar')} A pagar ${fmtMoney(m.pagar)}${m.pagarDone ? ` <em>· ${fmtMoney(m.pagarDone)} pago</em>` : ''}</span>`);
    return parts.join('');
  }

  const sortForDay = (a, b) =>
    isDone(a) - isDone(b) || prioOf(a.priority).rank - prioOf(b.priority).rank || (a.due || '').localeCompare(b.due || '') || a.title.localeCompare(b.title, 'pt-BR');

  /* ---------------------------------------------------------
     7c. RENDER — HOJE
     --------------------------------------------------------- */
  function renderToday() {
    const t = todayStr(), tm = addDays(t, 1), wk = addDays(t, 7);
    const all = applyFilters(state.demands);
    const open = all.filter((d) => !isDone(d));
    const overdue = open.filter(isOverdue).sort((a, b) => a.due.localeCompare(b.due));
    const today = all.filter((d) => d.due === t && (!isDone(d) || (d.completedAt || '').slice(0, 10) === t)).sort(sortForDay);
    const tomorrow = open.filter((d) => d.due === tm).sort(sortForDay);
    const next = open.filter((d) => d.due > tm && d.due <= wk).sort((a, b) => a.due.localeCompare(b.due) || sortForDay(a, b));
    const noDue = open.filter((d) => !d.due).sort(sortForDay);
    const doneToday = all.filter((d) => isDone(d) && (d.completedAt || '').slice(0, 10) === t && d.due !== t);

    const todayOpen = today.filter((d) => !isDone(d)).length;
    const section = (cls, title, sub, list, opts = {}) => `
      <section class="day-section ${cls}">
        <header class="day-section-head">
          <h3>${title}</h3><span class="count">${list.length}</span>
          ${sub ? `<span class="day-section-sub">${sub}</span>` : ''}
          <span class="money-line">${moneyLine(list)}</span>
        </header>
        <div class="day-list">
          ${list.length ? list.map((d) => rowHTML(d, opts)).join('') : `<div class="day-empty">${opts.empty || 'Nada por aqui.'}</div>`}
          ${opts.add ? `<label class="day-add">${ico('plus')}<input type="text" data-day-add="${t}" placeholder="Adicionar demanda para hoje e Enter…" maxlength="200" /></label>` : ''}
        </div>
      </section>`;

    const greet = (() => { const h = new Date().getHours(); return h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite'; })();
    const summary = overdue.length || todayOpen
      ? `Você tem <strong>${todayOpen}</strong> demanda${todayOpen === 1 ? '' : 's'} para hoje${overdue.length ? ` e <strong class="red">${overdue.length}</strong> atrasada${overdue.length === 1 ? '' : 's'}` : ''}.`
      : 'Nada pendente para hoje. Aproveite! ✨';

    $('#view').innerHTML = `
      <div class="today-view">
        <div class="today-hero">
          <div><h2>${greet}!</h2><p>${summary}</p></div>
          <button class="btn" data-action="open-day" data-date="${t}">${ico('calendar')} Ver dia completo</button>
        </div>
        ${overdue.length ? section('overdue', `${ico('alert')} Atrasadas`, '', overdue, { showDue: true }) : ''}
        ${section('is-today', 'Hoje', fmtLong(t), today, { add: true, empty: 'Nenhuma demanda para hoje.' })}
        ${section('', 'Amanhã', fmtLong(tm), tomorrow, { empty: 'Nada para amanhã.' })}
        ${section('', 'Próximos 7 dias', '', next, { showDue: true, empty: 'Semana tranquila.' })}
        ${noDue.length ? `<details class="day-details"><summary>Sem prazo <span class="count">${noDue.length}</span></summary><div class="day-list">${noDue.map((d) => rowHTML(d)).join('')}</div></details>` : ''}
        ${doneToday.length ? `<details class="day-details"><summary>Concluídas hoje <span class="count">${doneToday.length}</span></summary><div class="day-list">${doneToday.map((d) => rowHTML(d, { showDue: true })).join('')}</div></details>` : ''}
      </div>`;
    if (ui.focusDayAdd === 'view') { ui.focusDayAdd = null; $('#view [data-day-add]')?.focus(); }
  }

  /* ---------------------------------------------------------
     8. RENDER — QUADRO
     --------------------------------------------------------- */
  function renderBoard() {
    const list = applyFilters(state.demands);
    $('#view').innerHTML = `<div class="board">${STATUSES.map((s) => {
      const items = list.filter((d) => d.status === s.id).sort((a, b) => (a.order || 0) - (b.order || 0));
      return `
        <section class="column" data-status="${s.id}">
          <header class="column-head">
            <span class="status-dot" style="background:${s.color}"></span>
            <h3>${s.label}</h3>
            <span class="count">${items.length}</span>
            <button class="icon-btn sm" data-action="quick-add" data-status="${s.id}" title="Adicionar em ${s.label}">${ico('plus')}</button>
          </header>
          <div class="column-body">
            ${items.length ? items.map(cardHTML).join('') : `<div class="column-empty">${hasFilters() ? 'Nada com esses filtros' : 'Arraste demandas para cá'}</div>`}
          </div>
          <div class="quick-add">
            ${ui.quickAdd === s.id
              ? `<input type="text" data-quick-input="${s.id}" placeholder="Título da demanda…" maxlength="200" /><div class="quick-hint">Enter para criar · Esc para sair</div>`
              : `<button class="quick-add-btn" data-action="quick-add" data-status="${s.id}">${ico('plus')} Adicionar</button>`}
          </div>
        </section>`;
    }).join('')}</div>`;

    if (ui.quickAdd) $(`[data-quick-input="${ui.quickAdd}"]`)?.focus();
  }

  /* ---------- Arrastar e soltar ---------- */
  function setupDragAndDrop() {
    const view = $('#view');
    let indicator = null;

    const removeIndicator = () => { indicator?.remove(); indicator = null; };
    const afterElement = (body, y) => {
      const cards = $$('.card:not(.dragging)', body);
      let closest = { offset: -Infinity, el: null };
      for (const c of cards) {
        const box = c.getBoundingClientRect();
        const offset = y - box.top - box.height / 2;
        if (offset < 0 && offset > closest.offset) closest = { offset, el: c };
      }
      return closest.el;
    };

    view.addEventListener('dragstart', (e) => {
      const card = e.target.closest('.card');
      if (!card) return;
      ui.dragId = card.dataset.id;
      ui.quickAdd = null;
      e.dataTransfer.effectAllowed = 'move';
      e.dataTransfer.setData('text/plain', ui.dragId);
      requestAnimationFrame(() => card.classList.add('dragging'));
    });

    view.addEventListener('dragover', (e) => {
      const col = e.target.closest('.column');
      if (!col || !ui.dragId) return;
      e.preventDefault();
      $$('.column.drag-over').forEach((c) => c !== col && c.classList.remove('drag-over'));
      col.classList.add('drag-over');
      const body = $('.column-body', col);
      $('.column-empty', body)?.remove();
      if (!indicator) { indicator = document.createElement('div'); indicator.className = 'drop-indicator'; }
      const after = afterElement(body, e.clientY);
      if (after) body.insertBefore(indicator, after); else body.appendChild(indicator);
    });

    view.addEventListener('dragleave', (e) => {
      const col = e.target.closest('.column');
      if (col && !col.contains(e.relatedTarget)) { col.classList.remove('drag-over'); removeIndicator(); }
    });

    view.addEventListener('drop', (e) => {
      const col = e.target.closest('.column');
      if (!col || !ui.dragId) return;
      e.preventDefault();
      const body = $('.column-body', col);
      const d = byId(state.demands, ui.dragId);
      if (d) {
        // ordem final = cards visíveis na coluna, com o arrastado na posição do indicador
        const ids = [];
        for (const node of body.children) {
          if (node === indicator) ids.push(d.id);
          else if (node.classList.contains('card') && node.dataset.id !== d.id) ids.push(node.dataset.id);
        }
        if (!ids.includes(d.id)) ids.push(d.id);
        setStatus(d, col.dataset.status, { keepOrder: true });
        ids.forEach((id, i) => { const x = byId(state.demands, id); if (x) x.order = i; });
        save();
      }
      ui.dragId = null;
      removeIndicator();
      render();
    });

    view.addEventListener('dragend', () => {
      ui.dragId = null;
      removeIndicator();
      $$('.dragging').forEach((c) => c.classList.remove('dragging'));
      $$('.drag-over').forEach((c) => c.classList.remove('drag-over'));
    });
  }

  /* ---------------------------------------------------------
     9. RENDER — LISTA
     --------------------------------------------------------- */
  function renderList() {
    const { key, dir } = ui.listSort;
    const val = (d) => {
      switch (key) {
        case 'title': return d.title.toLowerCase();
        case 'client': return (clientOf(d.clientId)?.name || '~').toLowerCase();
        case 'assignee': return (memberOf(d.assignee)?.name || '~').toLowerCase();
        case 'priority': return prioOf(d.priority).rank;
        case 'status': return STATUSES.findIndex((s) => s.id === d.status);
        default: return d.due || '9999';
      }
    };
    const list = applyFilters(state.demands).sort((a, b) => {
      if (key !== 'status' && isDone(a) !== isDone(b)) return isDone(a) ? 1 : -1;
      const va = val(a), vb = val(b);
      return (va < vb ? -1 : va > vb ? 1 : 0) * dir;
    });

    if (!list.length) { $('#view').innerHTML = emptyState(); return; }

    const th = (k, label) => `<th class="sortable" data-action="sort" data-key="${k}">${label}${key === k ? (dir > 0 ? ' ↑' : ' ↓') : ''}</th>`;
    $('#view').innerHTML = `
      <div class="list-wrap"><div class="list-scroll">
        <table class="list">
          <thead><tr>
            <th class="w-check"></th>${th('title', 'Demanda')}${th('client', 'Cliente')}<th>Tipo</th>
            ${th('assignee', 'Responsável')}${th('due', 'Prazo')}${th('priority', 'Prioridade')}${th('status', 'Status')}
          </tr></thead>
          <tbody>
            ${list.map((d) => {
              const s = statusOf(d.status), p = prioOf(d.priority), t = typeOf(d.type), m = memberOf(d.assignee);
              return `
                <tr class="${isDone(d) ? 'done' : ''}" data-action="open" data-id="${esc(d.id)}">
                  <td><button class="check ${isDone(d) ? 'on' : ''}" data-action="toggle-done" data-id="${esc(d.id)}" title="${isDone(d) ? 'Reabrir' : 'Concluir'}">${isDone(d) ? ico('check') : ''}</button></td>
                  <td class="title-cell">${esc(d.title)}${amountMeta(d) ? ` <span style="margin-left:6px">${amountMeta(d)}</span>` : ''}${d.desc ? `<span class="sub">${esc(d.desc)}</span>` : ''}</td>
                  <td>${clientTag(d.clientId) || '<span style="color:var(--text-3)">—</span>'}</td>
                  <td>${t ? `<span class="meta" style="color:var(--text-2)">${ico(t.icon)} ${esc(t.label)}</span>` : ''}</td>
                  <td>${m ? `<span class="meta" style="color:var(--text-2);gap:8px">${avatar(d.assignee)} ${esc(m.name)}</span>` : '<span style="color:var(--text-3)">—</span>'}</td>
                  <td>${dueMeta(d) || '<span style="color:var(--text-3)">—</span>'}</td>
                  <td><span class="badge" style="color:${p.color};background:${hexToRgba(p.color, 0.12)}"><span class="dot" style="background:${p.color}"></span>${p.label}</span></td>
                  <td>
                    <select class="inline-select" data-action="noop" data-status-select="${esc(d.id)}" style="color:${s.color};background:${hexToRgba(s.color, 0.13)}">
                      ${STATUSES.map((x) => `<option value="${x.id}" ${x.id === d.status ? 'selected' : ''}>${x.label}</option>`).join('')}
                    </select>
                  </td>
                </tr>`;
            }).join('')}
          </tbody>
        </table>
      </div></div>`;
  }

  function emptyState() {
    if (hasFilters()) {
      return `<div class="empty-state"><div class="big">🔍</div><h3>Nenhuma demanda encontrada</h3><p>Tente ajustar ou limpar os filtros.</p><button class="btn" data-action="clear-filters">Limpar filtros</button></div>`;
    }
    return `<div class="empty-state"><div class="big">✨</div><h3>Tudo em dia!</h3><p>Crie sua primeira demanda para começar.</p><button class="btn primary" data-action="new-demand">${ico('plus')} Nova demanda</button></div>`;
  }

  /* ---------------------------------------------------------
     10. RENDER — CALENDÁRIO
     --------------------------------------------------------- */
  function renderCalendar() {
    const m = ui.calMonth;
    const first = new Date(m.getFullYear(), m.getMonth(), 1);
    const start = new Date(first);
    start.setDate(1 - ((first.getDay() + 6) % 7)); // começa na segunda
    const lastDay = new Date(m.getFullYear(), m.getMonth() + 1, 0);
    const totalCells = Math.ceil((((first.getDay() + 6) % 7) + lastDay.getDate()) / 7) * 7;

    const list = applyFilters(state.demands).filter((d) => d.due);
    const byDay = {};
    list.forEach((d) => (byDay[d.due] = byDay[d.due] || []).push(d));
    Object.values(byDay).forEach((arr) => arr.sort((a, b) => isDone(a) - isDone(b) || prioOf(a.priority).rank - prioOf(b.priority).rank));
    const noDue = applyFilters(state.demands).filter((d) => !d.due && !isDone(d)).length;
    const ym = `${m.getFullYear()}-${pad(m.getMonth() + 1)}`;
    const monthList = list.filter((d) => d.due.slice(0, 7) === ym);

    const t = todayStr();
    let cells = '';
    for (let i = 0; i < totalCells; i++) {
      const day = new Date(start); day.setDate(start.getDate() + i);
      const ds = toISODate(day);
      const evs = byDay[ds] || [];
      const max = 3;
      cells += `
        <div class="cal-day ${day.getMonth() !== m.getMonth() ? 'other' : ''} ${ds === t ? 'today' : ''} ${evs.some(isOverdue) ? 'has-overdue' : ''}" data-action="open-day" data-date="${ds}" title="Abrir ${fmtBR(ds)}">
          <div class="cal-day-top">
            <span class="cal-num">${day.getDate()}</span>
            ${evs.length ? `<span class="cal-count">${evs.filter((d) => !isDone(d)).length || '✓'}</span>` : ''}
            <button class="cal-add" data-action="cal-new" data-date="${ds}" title="Nova demanda em ${fmtBR(ds)}">${ico('plus')}</button>
          </div>
          ${evs.slice(0, max).map((d) => {
            const c = clientOf(d.clientId); const color = c ? c.color : 'var(--border-strong)';
            const money = isMoneyType(d.type) && fmtMoney(d.amount) ? `<b style="color:${moneyColor(d.type)}">${d.type === 'pagar' ? '−' : '+'}${fmtMoney(d.amount).replace('R$', '').trim()}</b> ` : '';
            return `<div class="cal-ev ${isDone(d) ? 'done' : ''} ${isOverdue(d) ? 'late' : ''}" style="border-color:${esc(color)}" data-action="open" data-id="${esc(d.id)}" title="${esc(d.title)}">${money}${esc(d.title)}</div>`;
          }).join('')}
          ${evs.length > max ? `<span class="cal-more">+${evs.length - max} mais</span>` : ''}
        </div>`;
    }

    const ml = m.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });
    const monthLabel = ml.charAt(0).toUpperCase() + ml.slice(1);
    $('#view').innerHTML = `
      <div class="cal">
        <div class="cal-head">
          <h3>${monthLabel}</h3>
          <button class="icon-btn" data-action="cal-prev" title="Mês anterior">${ico('chevL')}</button>
          <button class="icon-btn" data-action="cal-next" title="Próximo mês">${ico('chevR')}</button>
          <button class="btn sm" data-action="cal-today">Hoje</button>
          <div class="cal-summary">
            ${moneyLine(monthList)}
            <span class="cal-sum-n">${monthList.length} demanda${monthList.length === 1 ? '' : 's'} no mês${noDue ? ` · ${noDue} sem prazo` : ''}</span>
          </div>
        </div>
        <div class="cal-grid">
          ${WEEKDAYS_SHORT.map((w) => `<div class="cal-dow">${w}</div>`).join('')}
          ${cells}
        </div>
      </div>`;
  }

  /* ---------------------------------------------------------
     10b. FINANCEIRO
     Tudo é calculado a partir das demandas "A receber" e "A pagar".
     --------------------------------------------------------- */
  const ymOf = (date) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}`;
  const ymShift = (ym, n) => { const [y, m] = ym.split('-').map(Number); return ymOf(new Date(y, m - 1 + n, 1)); };
  const ymLabel = (ym, short = false) => {
    const [y, m] = ym.split('-').map(Number);
    const t = new Date(y, m - 1, 1).toLocaleDateString('pt-BR', short ? { month: 'short' } : { month: 'long', year: 'numeric' });
    return (t.charAt(0).toUpperCase() + t.slice(1)).replace('.', '');
  };
  const numAmount = (d) => (d.amount === '' || d.amount == null || !isFinite(Number(d.amount)) ? null : Number(d.amount));
  const isTaxItem = (d) => d.type === 'pagar' && (d.seedKey === 'pag-imposto' || /imposto|das\b|simples/i.test(d.title));
  const fmtK = (v) => (Math.abs(v) >= 1000 ? `R$ ${(v / 1000).toLocaleString('pt-BR', { maximumFractionDigits: 1 })} mil` : fmtMoney(v) || 'R$ 0');

  /** Itens financeiros de um mês. Para meses futuros, projeta as recorrências mensais em aberto. */
  function financeItems(ym) {
    const f = ui.filters;
    const base = state.demands.filter((d) => isMoneyType(d.type) && (!f.client || d.clientId === f.client));
    const items = base.filter((d) => d.due && d.due.slice(0, 7) === ym).map((d) => ({ d, projected: false }));
    const nowYm = ymOf(new Date());
    if (ym > nowYm) {
      base.filter((d) => !isDone(d) && d.repeat === 'monthly' && d.due && d.due.slice(0, 7) < ym)
        .forEach((d) => items.push({ d, projected: true }));
    }
    return items;
  }

  function monthRevenue(ym) {
    return financeItems(ym).reduce((acc, { d }) => acc + (d.type === 'receber' ? numAmount(d) || 0 : 0), 0);
  }

  /** Resumo do mês: receitas, despesas, imposto estimado, lucro. */
  function monthFinance(ym) {
    const items = financeItems(ym);
    const r = { ym, rec: 0, recDone: 0, recLate: 0, pag: 0, pagDone: 0, taxEst: 0, taxPending: 0, projected: false, items };
    const rate = Number(state.settings.taxRate) || 0;
    items.forEach(({ d, projected }) => {
      if (projected) r.projected = true;
      let v = numAmount(d);
      if (v == null && isTaxItem(d)) {
        if (!rate) { r.taxPending++; return; }
        const prev = monthRevenue(ymShift(ym, -1));
        v = Math.round(((prev || monthRevenue(ym)) * rate) / 100 * 100) / 100;
        r.taxEst += v;
      }
      if (v == null) return;
      const done = !projected && isDone(d);
      if (d.type === 'receber') { r.rec += v; if (done) r.recDone += v; if (!projected && isOverdue(d)) r.recLate += v; }
      else { r.pag += v; if (done) r.pagDone += v; }
    });
    r.profit = r.rec - r.pag;
    r.cash = r.recDone - r.pagDone;
    r.margin = r.rec ? (r.profit / r.rec) * 100 : 0;
    return r;
  }

  function finChart(months) {
    const W = 720, H = 250, top = 16, bottom = 58, left = 64, right = 8;
    const ph = H - top - bottom, pw = W - left - right;
    const max = Math.max(1, ...months.flatMap((m) => [m.rec, m.pag]));
    const step = (() => { const raw = max / 4; const mag = 10 ** Math.floor(Math.log10(raw)); return [1, 2, 2.5, 5, 10].map((k) => k * mag).find((k) => k >= raw); })();
    const yMax = step * 4;
    const y = (v) => top + ph - (v / yMax) * ph;
    const gw = pw / months.length, bw = Math.min(26, gw / 3.2), gap = 2;
    const bar = (x, v, cls, tip) => {
      if (v <= 0) return `<rect class="hit" x="${x - 4}" y="${top}" width="${bw + 8}" height="${ph}" data-tip="${esc(tip)}"/>`;
      const h = Math.max(2, y(0) - y(v)), yy = y(v), r = Math.min(4, h);
      return `<path class="${cls}" d="M${x},${yy + h} V${yy + r} Q${x},${yy} ${x + r},${yy} H${x + bw - r} Q${x + bw},${yy} ${x + bw},${yy + r} V${yy + h} Z"/>
        <rect class="hit" x="${x - 4}" y="${top}" width="${bw + 8}" height="${ph}" data-tip="${esc(tip)}"/>`;
    };
    let g = '';
    for (let i = 0; i <= 4; i++) {
      const v = step * i, yy = y(v);
      g += `<line class="grid ${i === 0 ? 'base' : ''}" x1="${left}" x2="${W - right}" y1="${yy}" y2="${yy}"/><text class="ax" x="${left - 8}" y="${yy + 4}" text-anchor="end">${fmtK(v)}</text>`;
    }
    const sel = ymOf(ui.finMonth);
    months.forEach((m, i) => {
      const cx = left + gw * i + gw / 2;
      const x1 = cx - bw - gap / 2, x2 = cx + gap / 2;
      const proj = m.projected ? ' proj' : '';
      const tipBase = `${ymLabel(m.ym)}${m.projected ? ' (projeção)' : ''}`;
      g += `<g class="mgroup ${m.ym === sel ? 'sel' : ''}" data-action="fin-goto" data-ym="${m.ym}">`;
      if (m.ym === sel) g += `<rect class="selbg" x="${left + gw * i + 4}" y="${top - 6}" width="${gw - 8}" height="${H - top - 8}" rx="8"/>`;
      g += bar(x1, m.rec, 'b-rec' + proj, `${tipBase} · Receita ${fmtMoney(m.rec) || 'R$ 0'} · Lucro ${fmtMoney(m.profit) || 'R$ 0'}`);
      g += bar(x2, m.pag, 'b-pag' + proj, `${tipBase} · Despesas ${fmtMoney(m.pag) || 'R$ 0'} · Lucro ${fmtMoney(m.profit) || 'R$ 0'}`);
      g += `<text class="mx ${m.ym === sel ? 'strong' : ''}" x="${cx}" y="${H - bottom + 20}" text-anchor="middle">${ymLabel(m.ym, true)}${m.projected ? '*' : ''}</text>`;
      g += `<text class="mp ${m.profit < 0 ? 'neg' : ''}" x="${cx}" y="${H - bottom + 38}" text-anchor="middle">${m.rec || m.pag ? fmtK(m.profit) : '—'}</text>`;
      g += `</g>`;
    });
    return `<svg class="fin-chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Receita e despesas por mês">
      ${g}<text class="ax" x="${left - 8}" y="${H - bottom + 38}" text-anchor="end">Lucro</text></svg>`;
  }

  function renderFinance() {
    const ym = ymOf(ui.finMonth);
    const nowYm = ymOf(new Date());
    const m = monthFinance(ym);
    const months = [-3, -2, -1, 0, 1, 2].map((n) => monthFinance(ymShift(ym, n)));
    const recItems = m.items.filter((x) => x.d.type === 'receber' && !x.projected).map((x) => x.d).sort((a, b) => a.due.localeCompare(b.due));
    const pagItems = m.items.filter((x) => x.d.type === 'pagar' && !x.projected).map((x) => x.d).sort((a, b) => a.due.localeCompare(b.due));
    const projItems = m.items.filter((x) => x.projected).map((x) => x.d);
    const pctRec = m.rec ? Math.round((m.recDone / m.rec) * 100) : 0;
    const pctPag = m.pag ? Math.round((m.pagDone / m.pag) * 100) : 0;
    const payers = new Set(recItems.filter((d) => numAmount(d)).map((d) => d.clientId || d.title));
    const ticket = payers.size ? m.rec / payers.size : 0;

    // faturamento por cliente
    const byClient = {};
    m.items.filter((x) => x.d.type === 'receber').forEach(({ d }) => {
      const k = d.clientId || '_';
      byClient[k] = (byClient[k] || 0) + (numAmount(d) || 0);
    });
    const ranking = Object.entries(byClient).filter(([, v]) => v > 0).sort((a, b) => b[1] - a[1]);
    const topV = ranking[0]?.[1] || 1;
    const client = ui.filters.client ? clientOf(ui.filters.client) : null;
    const isFuture = ym > nowYm;

    const kpi = (cls, label, value, foot, extra = '') => `
      <div class="kpi ${cls}"><span class="kpi-label">${label}</span><strong class="kpi-value">${value}</strong>${extra}<span class="kpi-foot">${foot}</span></div>`;

    const list = (items, type) => items.length
      ? items.map((d) => rowHTML(d, { showDue: true })).join('')
      : `<div class="day-empty">Nenhum lançamento ${type === 'receber' ? 'a receber' : 'a pagar'} neste mês.</div>`;

    $('#view').innerHTML = `
      <div class="fin">
        <div class="fin-head">
          <button class="icon-btn" data-action="fin-prev" title="Mês anterior">${ico('chevL')}</button>
          <h2>${ymLabel(ym)}</h2>
          <button class="icon-btn" data-action="fin-next" title="Próximo mês">${ico('chevR')}</button>
          ${ym !== nowYm ? `<button class="btn sm" data-action="fin-now">Mês atual</button>` : ''}
          ${client ? `<span class="chip"><span class="dot" style="width:8px;height:8px;border-radius:3px;background:${esc(client.color)}"></span>${esc(client.name)}<button data-action="clear-filter" data-key="client" title="Ver todos">${ico('x')}</button></span>` : ''}
          <span style="margin-left:auto"></span>
          <button class="btn sm" data-action="fin-new" data-type="receber">${ico('receber')} Receita</button>
          <button class="btn sm" data-action="fin-new" data-type="pagar">${ico('pagar')} Despesa</button>
        </div>
        ${isFuture ? `<div class="fin-note">${ico('repeat')} Mês futuro: os valores incluem a <strong>projeção</strong> das recorrências mensais.</div>` : ''}

        <div class="kpis">
          ${kpi('k-rec', 'Faturamento', fmtMoney(m.rec) || 'R$ 0',
            m.rec ? `${fmtMoney(m.recDone) || 'R$ 0'} recebido · ${fmtMoney(m.rec - m.recDone) || 'R$ 0'} a receber` : 'Sem receitas no mês',
            m.rec ? `<div class="progress kpi-bar"><span style="width:${pctRec}%;background:var(--chart-rec)"></span></div>` : '')}
          ${kpi('k-pag', 'Despesas', fmtMoney(m.pag) || 'R$ 0',
            m.pag ? `${fmtMoney(m.pagDone) || 'R$ 0'} pago · ${fmtMoney(m.pag - m.pagDone) || 'R$ 0'} a pagar` : 'Sem despesas no mês',
            m.pag ? `<div class="progress kpi-bar"><span style="width:${pctPag}%;background:var(--chart-pag)"></span></div>` : '')}
          ${kpi(`k-profit ${m.profit < 0 ? 'neg' : ''}`, 'Lucro líquido', fmtMoney(m.profit) || 'R$ 0',
            m.rec ? `Margem de ${m.margin.toLocaleString('pt-BR', { maximumFractionDigits: 1 })}%${m.taxEst ? ' · inclui imposto estimado' : ''}` : 'Receitas − despesas')}
          ${kpi(`k-cash ${m.cash < 0 ? 'neg' : ''}`, 'Em caixa (realizado)', fmtMoney(m.cash) || 'R$ 0', 'Recebido − pago até agora')}
        </div>

        <div class="mini-kpis">
          <span>${ico('user')} <strong>${payers.size}</strong> cliente${payers.size === 1 ? '' : 's'} pagante${payers.size === 1 ? '' : 's'}</span>
          <span>${ico('money')} Ticket médio <strong>${fmtMoney(ticket) || 'R$ 0'}</strong></span>
          ${m.recLate ? `<span class="late">${ico('alert')} <strong>${fmtMoney(m.recLate)}</strong> em recebimentos atrasados</span>` : ''}
          ${m.taxPending ? `<span class="warn">${ico('alert')} Imposto sem valor: preencha na demanda ou defina a alíquota abaixo</span>` : ''}
          ${m.taxEst ? `<span>${ico('pagar')} Imposto estimado <strong>${fmtMoney(m.taxEst)}</strong> (${esc(String(state.settings.taxRate))}%)</span>` : ''}
        </div>

        <section class="fin-card">
          <header class="fin-card-head">
            <h3>Últimos meses e projeção</h3>
            <div class="legend">
              <span><i style="background:var(--chart-rec)"></i>Receita</span>
              <span><i style="background:var(--chart-pag)"></i>Despesas</span>
              <span><i class="hatch"></i>Projeção*</span>
            </div>
          </header>
          <div class="fin-chart-wrap">${finChart(months)}</div>
          <p class="fin-hint">Clique em um mês para ver os detalhes. * Meses futuros projetam as recorrências mensais.</p>
        </section>

        <div class="fin-grid">
          <section class="day-section">
            <header class="day-section-head"><h3>${ico('receber')} Receitas</h3><span class="count">${recItems.length}</span><span class="money-line">${moneyLine(recItems)}</span></header>
            <div class="day-list">${list(recItems, 'receber')}</div>
          </section>
          <section class="day-section">
            <header class="day-section-head"><h3>${ico('pagar')} Despesas</h3><span class="count">${pagItems.length}</span><span class="money-line">${moneyLine(pagItems)}</span></header>
            <div class="day-list">${list(pagItems, 'pagar')}</div>
            <label class="tax-setting">
              <span>Alíquota do imposto (Simples Nacional)</span>
              <span class="tax-input"><input type="number" min="0" max="40" step="0.01" id="taxRate" value="${esc(state.settings.taxRate ?? '')}" placeholder="ex.: 6" />%</span>
              <small>Usada para estimar o imposto quando a demanda do imposto está sem valor (sobre o faturamento do mês anterior).</small>
            </label>
          </section>
        </div>

        ${projItems.length ? `<details class="day-details"><summary>Recorrências projetadas para este mês <span class="count">${projItems.length}</span></summary><div class="day-list">${projItems.map((d) => rowHTML(d, { showDue: true })).join('')}</div></details>` : ''}

        <section class="fin-card">
          <header class="fin-card-head"><h3>Faturamento por cliente</h3><span class="fin-sub">${ymLabel(ym)}</span></header>
          ${ranking.length ? `<div class="rank">${ranking.map(([cid, v]) => {
            const c = clientOf(cid);
            return `<div class="rank-row" data-tip="${esc(`${c ? c.name : 'Sem cliente'}: ${fmtMoney(v)} (${Math.round((v / (m.rec || 1)) * 100)}% do faturamento)`)}">
              <span class="rank-name"><span class="dot" style="background:${c ? esc(c.color) : 'var(--border-strong)'}"></span>${esc(c ? c.name : 'Sem cliente')}</span>
              <span class="rank-track"><span style="width:${Math.max(2, (v / topV) * 100)}%"></span></span>
              <span class="rank-val">${fmtMoney(v)}</span>
            </div>`;
          }).join('')}</div>` : `<div class="day-empty">Nenhuma receita neste mês.</div>`}
        </section>
      </div>`;
  }

  /* ---------------------------------------------------------
     11. PAINEL DE EDIÇÃO (DRAWER)
     --------------------------------------------------------- */
  const drawerEl = $('#drawer');
  const drawerTarget = () => (ui.drawer?.mode === 'day' ? null : ui.drawer?.isNew ? ui.drawer.draft : byId(state.demands, ui.drawer?.id));

  function openDrawer(id, { backDate = null } = {}) {
    if (!byId(state.demands, id)) return;
    ui.drawer = { id, isNew: false, backDate };
    renderDrawer();
    showDrawer();
  }

  function openNew(overrides, { backDate = null } = {}) {
    ui.quickAdd = null;
    ui.drawer = { isNew: true, draft: newDraft(overrides), backDate };
    renderDrawer();
    showDrawer();
    setTimeout(() => $('.title-input', drawerEl)?.focus(), 60);
  }

  function openDay(date, { focusAdd = false } = {}) {
    ui.quickAdd = null;
    ui.drawer = { mode: 'day', date };
    if (focusAdd) ui.focusDayAdd = 'drawer';
    renderDrawer();
    showDrawer();
  }

  function renderDayPanel() {
    const date = ui.drawer.date;
    const list = applyFilters(state.demands).filter((d) => d.due === date).sort(sortForDay);
    const done = list.filter(isDone).length;
    const pct = list.length ? Math.round((done / list.length) * 100) : 0;
    const rel = relDay(date);
    const late = list.filter(isOverdue).length;
    const doneHere = date === todayStr()
      ? applyFilters(state.demands).filter((d) => isDone(d) && d.due !== date && (d.completedAt || '').slice(0, 10) === date)
      : [];

    drawerEl.innerHTML = `
      <div class="drawer-head">
        <button class="icon-btn" data-action="day-shift" data-n="-1" title="Dia anterior">${ico('chevL')}</button>
        <button class="icon-btn" data-action="day-shift" data-n="1" title="Próximo dia">${ico('chevR')}</button>
        <button class="btn sm ghost" data-action="day-today" ${date === todayStr() ? 'disabled' : ''}>Hoje</button>
        <span style="margin-left:auto"></span>
        <button class="icon-btn" data-action="close-drawer" title="Fechar (Esc)">${ico('x')}</button>
      </div>
      <div class="drawer-body">
        <div class="day-head">
          <span class="day-rel ${date === todayStr() ? 'is-today' : ''} ${date < todayStr() ? 'is-past' : ''}">${rel}</span>
          <h2>${fmtLong(date)}</h2>
        </div>

        <div class="day-stats">
          <div class="day-stat"><strong>${list.length}</strong><span>demanda${list.length === 1 ? '' : 's'}</span></div>
          <div class="day-stat"><strong>${done}</strong><span>concluída${done === 1 ? '' : 's'}</span></div>
          ${late ? `<div class="day-stat red"><strong>${late}</strong><span>atrasada${late === 1 ? '' : 's'}</span></div>` : ''}
          <div class="day-progress"><div class="progress" style="max-width:none"><span style="width:${pct}%"></span></div><small>${pct}%</small></div>
        </div>
        ${moneyLine(list) ? `<div class="money-line block">${moneyLine(list)}</div>` : ''}

        <label class="day-add big">${ico('plus')}<input type="text" data-day-add="${date}" placeholder="Adicionar demanda para este dia e Enter…" maxlength="200" /></label>
        <button class="link-btn" data-action="day-new-full" data-date="${date}">ou criar com todos os detalhes (cliente, valor, checklist…)</button>

        <div class="day-list in-panel">
          ${list.length ? list.map((d) => rowHTML(d)).join('') : `<div class="day-empty big">${ico('calendar')}<strong>Dia livre</strong><span>Nenhuma demanda com prazo neste dia.</span></div>`}
        </div>
        ${doneHere.length ? `<div class="section-label" style="margin-top:20px">Também concluídas hoje</div><div class="day-list in-panel">${doneHere.map((d) => rowHTML(d, { showDue: true })).join('')}</div>` : ''}
      </div>`;
    if (ui.focusDayAdd === 'drawer') { ui.focusDayAdd = null; $('[data-day-add]', drawerEl)?.focus(); }
  }

  function showDrawer() {
    drawerEl.classList.add('open');
    drawerEl.setAttribute('aria-hidden', 'false');
    $('#drawerOverlay').classList.add('open');
  }

  function closeDrawer() {
    drawerEl.classList.remove('open');
    drawerEl.setAttribute('aria-hidden', 'true');
    $('#drawerOverlay').classList.remove('open');
    ui.drawer = null;
  }

  function renderDrawer(focusAddCheck = false) {
    if (ui.drawer?.mode === 'day') return renderDayPanel();
    const d = drawerTarget();
    if (!d) return closeDrawer();
    const isNew = ui.drawer.isNew;
    const opt = (list, val, labelKey = 'label', empty) =>
      (empty ? `<option value="">${empty}</option>` : '') +
      list.map((o) => `<option value="${esc(o.id)}" ${o.id === val ? 'selected' : ''}>${esc(o[labelKey])}</option>`).join('');
    const doneCount = d.checklist.filter((c) => c.done).length;
    const pct = d.checklist.length ? Math.round((doneCount / d.checklist.length) * 100) : 0;

    drawerEl.innerHTML = `
      <div class="drawer-head">
        ${ui.drawer.backDate ? `<button class="icon-btn" data-action="back-to-day" title="Voltar para ${esc(fmtBR(ui.drawer.backDate))}">${ico('chevL')}</button>` : ''}
        <span class="saved" id="savedFlag">${isNew ? 'Nova demanda' : `${ico('check')} Salvo automaticamente`}</span>
        ${!isNew ? `
          <button class="icon-btn" data-action="duplicate" title="Duplicar">${ico('copy')}</button>
          <button class="icon-btn" data-action="delete" title="Excluir">${ico('trash')}</button>` : ''}
        <button class="icon-btn" data-action="close-drawer" title="Fechar (Esc)">${ico('x')}</button>
      </div>
      <div class="drawer-body">
        <textarea class="title-input" data-field="title" rows="1" placeholder="O que precisa ser feito?" maxlength="200">${esc(d.title)}</textarea>

        <div class="props">
          <div class="prop-label">${ico('status')} Status</div>
          <div class="prop-field"><select data-field="status">${opt(STATUSES, d.status)}</select></div>

          <div class="prop-label">${ico('client')} Cliente</div>
          <div class="prop-field"><select data-field="clientId">${opt(state.clients, d.clientId, 'name', 'Sem cliente')}<option value="__new">+ Novo cliente…</option></select></div>

          <div class="prop-label">${ico('type')} Tipo</div>
          <div class="prop-field"><select data-field="type">${opt(TYPES, d.type)}</select></div>

          ${isMoneyType(d.type) ? `
          <div class="prop-label">${ico('money')} Valor</div>
          <div class="prop-field money-field"><span>R$</span><input type="number" inputmode="decimal" min="0" step="0.01" placeholder="0,00" data-field="amount" value="${esc(d.amount ?? '')}" /></div>` : ''}

          <div class="prop-label">${ico('user')} Responsável</div>
          <div class="prop-field"><select data-field="assignee">${opt(state.members, d.assignee, 'name', 'Ninguém')}<option value="__new">+ Nova pessoa…</option></select></div>

          <div class="prop-label">${ico('calendar')} Prazo</div>
          <div class="prop-field"><input type="date" data-field="due" value="${esc(d.due)}" /></div>

          <div class="prop-label">${ico('flagLine')} Prioridade</div>
          <div class="prop-field"><select data-field="priority">${opt(PRIORITIES, d.priority)}</select></div>

          <div class="prop-label">${ico('repeat')} Repetir</div>
          <div class="prop-field"><select data-field="repeat">${opt(REPEATS, d.repeat || 'none')}</select></div>
          ${d.repeat === 'days' ? `
          <div class="prop-label"></div>
          <div class="prop-field weekday-picker">
            ${[1, 2, 3, 4, 5, 6, 0].map((w) => `<button type="button" class="wd ${(d.repeatDays || []).includes(w) ? 'on' : ''}" data-action="toggle-weekday" data-w="${w}" title="${WEEKDAY_NAMES[w]}">${WEEKDAY_LETTERS[w]}</button>`).join('')}
          </div>` : ''}
        </div>

        <div class="section-label">Descrição</div>
        <textarea class="desc-input" data-field="desc" placeholder="Detalhes, links, referências, briefing…">${esc(d.desc)}</textarea>

        <div class="section-label">
          Checklist ${d.checklist.length ? `<span style="text-transform:none;letter-spacing:0;font-weight:500">${doneCount}/${d.checklist.length}</span><div class="progress"><span style="width:${pct}%"></span></div>` : ''}
        </div>
        <div class="checklist">
          ${d.checklist.map((c) => `
            <div class="check-row ${c.done ? 'done' : ''}">
              <button class="check ${c.done ? 'on' : ''}" data-action="toggle-check" data-cid="${esc(c.id)}">${c.done ? ico('check') : ''}</button>
              <input type="text" value="${esc(c.text)}" data-check-text="${esc(c.id)}" />
              <button class="icon-btn sm" data-action="remove-check" data-cid="${esc(c.id)}" title="Remover">${ico('x')}</button>
            </div>`).join('')}
        </div>
        <label class="add-check">${ico('plus')}<input type="text" data-add-check placeholder="Adicionar item e Enter…" /></label>

        ${!isNew ? `<div class="meta-foot">Criada em ${fmtDateTime(d.createdAt)}${d.completedAt ? ` · Concluída em ${fmtDateTime(d.completedAt)}` : ''}</div>` : ''}
      </div>
      ${isNew ? `
        <div class="drawer-foot">
          <button class="btn ghost" data-action="close-drawer">Cancelar</button>
          <button class="btn primary" data-action="create-demand">Criar demanda</button>
        </div>` : ''}`;

    autoGrow($('.title-input', drawerEl));
    if (focusAddCheck) $('[data-add-check]', drawerEl)?.focus();
  }

  function autoGrow(el) { if (!el) return; el.style.height = 'auto'; el.style.height = el.scrollHeight + 'px'; }

  let savedTimer;
  function flashSaved() {
    const f = $('#savedFlag');
    if (!f) return;
    f.innerHTML = `${ico('check')} Salvo`;
    clearTimeout(savedTimer);
    savedTimer = setTimeout(() => { if ($('#savedFlag')) $('#savedFlag').innerHTML = `${ico('check')} Salvo automaticamente`; }, 1200);
  }

  function commitDrawerChange({ rerenderDrawer = false, focusAddCheck = false } = {}) {
    if (!ui.drawer.isNew) { save(); render(); flashSaved(); }
    if (rerenderDrawer) renderDrawer(focusAddCheck);
  }

  function updateField(field, value) {
    const d = drawerTarget();
    if (!d) return;

    if ((field === 'clientId' || field === 'assignee') && value === '__new') {
      const isClient = field === 'clientId';
      const name = prompt(isClient ? 'Nome do novo cliente:' : 'Nome da pessoa:');
      if (name && name.trim()) {
        const item = isClient
          ? { id: uid(), name: name.trim(), color: PALETTE[state.clients.length % PALETTE.length] }
          : { id: uid(), name: name.trim() };
        (isClient ? state.clients : state.members).push(item);
        d[field] = item.id;
        save();
        render();
      }
      return renderDrawer();
    }

    if (field === 'repeat') {
      d.repeat = value;
      if (value === 'days' && !(d.repeatDays || []).length) {
        d.repeatDays = [d.due ? parseDate(d.due).getDay() : new Date().getDay()];
      }
      return commitDrawerChange({ rerenderDrawer: true });
    }
    if (field === 'type') {
      d.type = value;
      return commitDrawerChange({ rerenderDrawer: true });
    }
    if (field === 'amount') {
      d.amount = value === '' ? '' : Math.round(Number(value) * 100) / 100;
      return commitDrawerChange();
    }
    if (field === 'status' && !ui.drawer.isNew) {
      setStatus(d, value);
      return commitDrawerChange({ rerenderDrawer: true });
    }
    d[field] = value;
    commitDrawerChange();
  }

  function createFromDrawer() {
    const d = ui.drawer.draft;
    if (!d.title.trim()) {
      const t = $('.title-input', drawerEl);
      t.focus(); t.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'translateX(0)' }], { duration: 250 });
      return;
    }
    const back = ui.drawer.backDate;
    addDemand(d);
    closeDrawer();
    render();
    if (back) openDay(back);
    toast('Demanda criada');
  }

  // Eventos do drawer
  drawerEl.addEventListener('input', (e) => {
    const t = e.target;
    if (t.dataset.field === 'title' || t.dataset.field === 'desc') {
      if (t.dataset.field === 'title') autoGrow(t);
      updateField(t.dataset.field, t.value);
    } else if (t.dataset.checkText) {
      const c = byId(drawerTarget().checklist, t.dataset.checkText);
      if (c) { c.text = t.value; commitDrawerChange(); }
    }
  });

  drawerEl.addEventListener('change', (e) => {
    const t = e.target;
    if (t.dataset.field && t.tagName !== 'TEXTAREA') updateField(t.dataset.field, t.value);
  });

  // "Adicionar para o dia" (painel do dia e visão Hoje)
  function handleDayAdd(e, where) {
    const t = e.target;
    if (!t.dataset.dayAdd || e.key !== 'Enter') return false;
    e.preventDefault();
    const title = t.value.trim();
    if (!title) return true;
    addDemand(newDraft({ title, due: t.dataset.dayAdd }));
    ui.focusDayAdd = where;
    render();
    toast('Demanda criada');
    return true;
  }
  $('#view').addEventListener('keydown', (e) => handleDayAdd(e, 'view'));

  drawerEl.addEventListener('keydown', (e) => {
    if (handleDayAdd(e, 'drawer')) return;
    const t = e.target;
    if (t.classList.contains('title-input') && e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (ui.drawer.isNew) createFromDrawer(); else t.blur();
    }
    if (t.dataset.addCheck !== undefined && e.key === 'Enter') {
      e.preventDefault();
      const text = t.value.trim();
      if (!text) return;
      drawerTarget().checklist.push({ id: uid(), text, done: false });
      commitDrawerChange({ rerenderDrawer: true, focusAddCheck: true });
    }
    if (t.dataset.checkText && e.key === 'Enter') { e.preventDefault(); $('[data-add-check]', drawerEl)?.focus(); }
    if (t.dataset.checkText && e.key === 'Backspace' && t.value === '') {
      e.preventDefault();
      const d = drawerTarget();
      d.checklist = d.checklist.filter((c) => c.id !== t.dataset.checkText);
      commitDrawerChange({ rerenderDrawer: true, focusAddCheck: true });
    }
  });

  /* ---------------------------------------------------------
     12. CONFIGURAÇÕES (CLIENTES / EQUIPE / DADOS)
     --------------------------------------------------------- */
  const settingsEl = $('#settingsModal');

  function openSettings(tab) {
    ui.settingsTab = tab || ui.settingsTab;
    renderSettings();
    settingsEl.classList.add('open');
    settingsEl.setAttribute('aria-hidden', 'false');
  }
  function closeSettings() {
    settingsEl.classList.remove('open');
    settingsEl.setAttribute('aria-hidden', 'true');
    render();
  }

  function renderSettings(focusAdd = false) {
    $$('#settingsTabs .tab').forEach((t) => t.classList.toggle('active', t.dataset.tab === ui.settingsTab));
    const body = $('#settingsBody');
    const countFor = (field, id) => state.demands.filter((d) => d[field] === id).length;

    if (ui.settingsTab === 'clients') {
      body.innerHTML = `
        <p class="help">Clientes aparecem como etiqueta colorida nos cards e como filtro na barra lateral. Clique na cor para trocar.</p>
        <div class="row-list">
          ${state.clients.map((c) => `
            <div class="edit-row">
              <label class="color-swatch" style="background:${esc(c.color)}" title="Trocar cor"><input type="color" value="${esc(c.color)}" data-client-color="${esc(c.id)}" /></label>
              <input type="text" value="${esc(c.name)}" data-client-name="${esc(c.id)}" />
              <span class="muted">${countFor('clientId', c.id)} demanda(s)</span>
              <button class="icon-btn sm" data-action="remove-client" data-id="${esc(c.id)}" title="Excluir cliente">${ico('trash')}</button>
            </div>`).join('') || '<p class="help" style="margin:0">Nenhum cliente cadastrado.</p>'}
        </div>
        <div class="add-row">
          <input type="text" id="addClientInput" placeholder="Nome do cliente" maxlength="80" />
          <button class="btn primary" data-action="add-client">${ico('plus')} Adicionar</button>
        </div>`;
      if (focusAdd) $('#addClientInput').focus();
    } else if (ui.settingsTab === 'team') {
      body.innerHTML = `
        <p class="help">Pessoas que podem ser responsáveis pelas demandas.</p>
        <div class="row-list">
          ${state.members.map((m) => `
            <div class="edit-row">
              ${avatar(m.id, true)}
              <input type="text" value="${esc(m.name)}" data-member-name="${esc(m.id)}" />
              <span class="muted">${countFor('assignee', m.id)} demanda(s)</span>
              <button class="icon-btn sm" data-action="remove-member" data-id="${esc(m.id)}" title="Remover">${ico('trash')}</button>
            </div>`).join('') || '<p class="help" style="margin:0">Ninguém cadastrado ainda.</p>'}
        </div>
        <div class="add-row">
          <input type="text" id="addMemberInput" placeholder="Nome da pessoa" maxlength="60" />
          <button class="btn primary" data-action="add-member">${ico('plus')} Adicionar</button>
        </div>`;
      if (focusAdd) $('#addMemberInput').focus();
    } else {
      body.innerHTML = `
        <p class="help">Tudo fica salvo <strong>na nuvem</strong> e aparece em qualquer aparelho em que você entrar. O backup é uma cópia extra de segurança.</p>
        <div class="data-actions">
          <div class="data-card">
            <span class="stat-icon" style="background:var(--accent-soft);color:var(--accent)">${ico('download')}</span>
            <div><strong>Exportar backup</strong><span>Baixa um arquivo .json com tudo.</span></div>
            <button class="btn sm" data-action="export">Exportar</button>
          </div>
          <div class="data-card">
            <span class="stat-icon" style="background:var(--green-soft);color:var(--green)">${ico('upload')}</span>
            <div><strong>Importar backup</strong><span>Substitui os dados atuais pelo arquivo.</span></div>
            <button class="btn sm" data-action="import">Importar</button>
          </div>
          <div class="data-card">
            <span class="stat-icon" style="background:var(--red-soft);color:var(--red)">${ico('trash')}</span>
            <div><strong>Começar do zero</strong><span>Apaga demandas, clientes e equipe.</span></div>
            <button class="btn sm danger" data-action="reset">Apagar tudo</button>
          </div>
        </div>`;
    }
  }

  function addClient() {
    const input = $('#addClientInput');
    const name = input.value.trim();
    if (!name) return input.focus();
    state.clients.push({ id: uid(), name, color: PALETTE[state.clients.length % PALETTE.length] });
    save(); renderSettings(true); renderSidebar();
  }
  function addMember() {
    const input = $('#addMemberInput');
    const name = input.value.trim();
    if (!name) return input.focus();
    state.members.push({ id: uid(), name });
    save(); renderSettings(true);
  }

  settingsEl.addEventListener('input', (e) => {
    const t = e.target;
    if (t.dataset.clientName) { const c = clientOf(t.dataset.clientName); if (c) { c.name = t.value; save(); renderSidebar(); } }
    if (t.dataset.memberName) { const m = memberOf(t.dataset.memberName); if (m) { m.name = t.value; save(); } }
    if (t.dataset.clientColor) {
      const c = clientOf(t.dataset.clientColor);
      if (c) { c.color = t.value; t.parentElement.style.background = t.value; save(); renderSidebar(); }
    }
  });
  settingsEl.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter') return;
    if (e.target.id === 'addClientInput') addClient();
    if (e.target.id === 'addMemberInput') addMember();
  });
  settingsEl.addEventListener('focusout', (e) => {
    if (e.target.dataset.memberName) renderSettings(); // atualiza iniciais do avatar
  });

  function exportData() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `demandas-backup-${todayStr()}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    toast('Backup exportado');
  }

  $('#importInput').addEventListener('change', async (e) => {
    const file = e.target.files[0];
    e.target.value = '';
    if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      if (!Array.isArray(data.demands)) throw new Error('formato');
      if (!confirm('Importar este backup vai substituir os dados atuais. Continuar?')) return;
      const { theme, view } = state.settings;
      state = normalize(data);
      state.settings.theme = theme; state.settings.view = view;
      save(); renderSettings(); render();
      toast(`Backup importado · ${state.demands.length} demandas`);
    } catch (err) {
      toast('Arquivo inválido. Use um backup exportado por este app.');
    }
  });

  /* ---------------------------------------------------------
     13. TOASTS
     --------------------------------------------------------- */
  function toast(msg, { action, onAction, duration = 4500 } = {}) {
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = `<span>${esc(msg)}</span>${action ? `<button>${esc(action)}</button>` : ''}`;
    const close = () => { el.classList.add('out'); setTimeout(() => el.remove(), 200); };
    if (action) el.querySelector('button').addEventListener('click', () => { onAction?.(); close(); });
    $('#toasts').appendChild(el);
    setTimeout(close, action ? 5500 : duration);
  }

  /* ---------------------------------------------------------
     14. AÇÕES (cliques)
     --------------------------------------------------------- */
  const actions = {
    'new-demand': () => openNew(),
    open: (el) => {
      ui.quickAdd = null;
      openDrawer(el.dataset.id, { backDate: ui.drawer?.mode === 'day' ? ui.drawer.date : null });
    },
    'open-day': (el) => openDay(el.dataset.date),
    'toggle-weekday': (el) => {
      const d = drawerTarget(); if (!d) return;
      const w = Number(el.dataset.w);
      const set = new Set(d.repeatDays || []);
      if (set.has(w)) { if (set.size > 1) set.delete(w); } else set.add(w);
      d.repeatDays = [...set];
      commitDrawerChange({ rerenderDrawer: true });
    },
    'fin-prev': () => { ui.finMonth = new Date(ui.finMonth.getFullYear(), ui.finMonth.getMonth() - 1, 1); renderFinance(); },
    'fin-next': () => { ui.finMonth = new Date(ui.finMonth.getFullYear(), ui.finMonth.getMonth() + 1, 1); renderFinance(); },
    'fin-now': () => { const d = new Date(); ui.finMonth = new Date(d.getFullYear(), d.getMonth(), 1); renderFinance(); },
    'fin-goto': (el) => { const [y, mo] = el.dataset.ym.split('-').map(Number); ui.finMonth = new Date(y, mo - 1, 1); renderFinance(); },
    'fin-new': (el) => {
      const ym = ymOf(ui.finMonth);
      const due = ym === ymOf(new Date()) ? todayStr() : `${ym}-01`;
      openNew({ type: el.dataset.type, due });
    },
    'cal-new': (el) => openNew({ due: el.dataset.date }),
    'day-shift': (el) => { ui.drawer.date = addDays(ui.drawer.date, Number(el.dataset.n)); renderDrawer(); },
    'day-today': () => { ui.drawer.date = todayStr(); renderDrawer(); },
    'day-new-full': (el) => openNew({ due: el.dataset.date }, { backDate: el.dataset.date }),
    'back-to-day': () => openDay(ui.drawer.backDate),
    'close-drawer': () => closeDrawer(),
    'create-demand': () => createFromDrawer(),
    delete: () => deleteDemand(ui.drawer.id),
    duplicate: () => {
      const d = drawerTarget();
      const copy = { ...d, id: uid(), title: `${d.title} (cópia)`, createdAt: new Date().toISOString(), checklist: d.checklist.map((c) => ({ ...c, id: uid() })) };
      copy.status = d.status === 'done' ? 'todo' : d.status;
      copy.completedAt = null;
      addDemand(copy);
      render(); openDrawer(copy.id);
      toast('Demanda duplicada');
    },
    'toggle-check': (el) => {
      const c = byId(drawerTarget().checklist, el.dataset.cid);
      if (c) { c.done = !c.done; commitDrawerChange({ rerenderDrawer: true }); }
    },
    'remove-check': (el) => {
      const d = drawerTarget();
      d.checklist = d.checklist.filter((c) => c.id !== el.dataset.cid);
      commitDrawerChange({ rerenderDrawer: true });
    },
    'toggle-done': (el) => {
      const d = byId(state.demands, el.dataset.id);
      if (!d) return;
      setStatus(d, isDone(d) ? 'todo' : 'done');
      save(); render();
    },
    'set-view': (el) => setView(el.dataset.view),
    'filter-client': (el) => {
      ui.filters.client = ui.filters.client === el.dataset.id ? '' : el.dataset.id;
      closeSidebar(); render();
    },
    'quick-filter': (el) => { ui.filters.quick = ui.filters.quick === el.dataset.id ? '' : el.dataset.id; render(); },
    'clear-filter': (el) => { ui.filters[el.dataset.key] = ''; render(); },
    'clear-filters': () => {
      ui.filters = emptyFilters();
      $('#searchInput').value = '';
      render();
    },
    'quick-add': (el) => { ui.quickAdd = el.dataset.status; renderBoard(); },
    sort: (el) => {
      const k = el.dataset.key;
      ui.listSort = { key: k, dir: ui.listSort.key === k ? -ui.listSort.dir : 1 };
      renderList();
    },
    'cal-prev': () => { ui.calMonth = new Date(ui.calMonth.getFullYear(), ui.calMonth.getMonth() - 1, 1); renderCalendar(); },
    'cal-next': () => { ui.calMonth = new Date(ui.calMonth.getFullYear(), ui.calMonth.getMonth() + 1, 1); renderCalendar(); },
    'cal-today': () => { const d = new Date(); ui.calMonth = new Date(d.getFullYear(), d.getMonth(), 1); renderCalendar(); },

    'toggle-theme': () => {
      state.settings.theme = state.settings.theme === 'dark' ? 'light' : 'dark';
      applyTheme(); save(); renderHeader();
    },
    'open-settings': (el) => { closeSidebar(); openSettings(el.dataset.tab); },
    'close-settings': () => closeSettings(),
    'add-client': () => addClient(),
    'add-member': () => addMember(),
    'remove-client': (el) => {
      const c = clientOf(el.dataset.id);
      const n = state.demands.filter((d) => d.clientId === c.id).length;
      if (n && !confirm(`"${c.name}" tem ${n} demanda(s). Elas ficarão sem cliente. Excluir mesmo assim?`)) return;
      state.clients = state.clients.filter((x) => x.id !== c.id);
      state.demands.forEach((d) => { if (d.clientId === c.id) d.clientId = ''; });
      if (ui.filters.client === c.id) ui.filters.client = '';
      save(); renderSettings(); renderSidebar();
    },
    'remove-member': (el) => {
      const m = memberOf(el.dataset.id);
      state.members = state.members.filter((x) => x.id !== m.id);
      state.demands.forEach((d) => { if (d.assignee === m.id) d.assignee = ''; });
      if (ui.filters.assignee === m.id) ui.filters.assignee = '';
      save(); renderSettings();
    },
    export: () => exportData(),
    import: () => $('#importInput').click(),
    logout: () => logout(),
    reset: () => {
      if (!confirm('Apagar TODAS as demandas, clientes e equipe? Esta ação não pode ser desfeita.')) return;
      state = { demands: [], clients: [], members: [], settings: state.settings };
      ui.filters = emptyFilters();
      save(); renderSettings(); render(); toast('Tudo apagado. Bom recomeço!');
    },
    'open-sidebar': () => $('#sidebar').classList.add('open'),
    'close-sidebar': () => closeSidebar(),
    noop: () => {},
  };

  function closeSidebar() { $('#sidebar').classList.remove('open'); }
  function setView(v) { state.settings.view = v; ui.quickAdd = null; save(); closeSidebar(); render(); }
  function applyTheme() {
    if (state.settings.theme === 'dark') document.documentElement.dataset.theme = 'dark';
    else delete document.documentElement.dataset.theme;
  }

  /* ---------------------------------------------------------
     15. EVENTOS GLOBAIS
     --------------------------------------------------------- */
  document.addEventListener('click', (e) => {
    const nav = e.target.closest('#viewNav .nav-item');
    if (nav) return setView(nav.dataset.view);
    const tab = e.target.closest('#settingsTabs .tab');
    if (tab) { ui.settingsTab = tab.dataset.tab; return renderSettings(); }
    const el = e.target.closest('[data-action]');
    if (el && actions[el.dataset.action]) actions[el.dataset.action](el, e);
  });

  // filtros (selects) e troca de status na lista
  document.addEventListener('change', (e) => {
    const t = e.target;
    if (t.dataset.filter) { ui.filters[t.dataset.filter] = t.value; render(); }
    if (t.dataset.statusSelect) {
      const d = byId(state.demands, t.dataset.statusSelect);
      if (d) { setStatus(d, t.value); save(); render(); }
    }
  });

  // alíquota do imposto (tela Financeiro)
  $('#view').addEventListener('change', (e) => {
    if (e.target.id !== 'taxRate') return;
    const v = e.target.value.trim();
    state.settings.taxRate = v === '' ? '' : Math.max(0, Math.min(40, Number(v)));
    save(); renderFinance();
  });

  // tooltip simples para elementos com data-tip (gráficos)
  const tipEl = document.createElement('div');
  tipEl.className = 'tip';
  document.body.appendChild(tipEl);
  document.addEventListener('mousemove', (e) => {
    const t = e.target.closest?.('[data-tip]');
    if (!t) { tipEl.classList.remove('on'); return; }
    tipEl.textContent = t.dataset.tip;
    tipEl.classList.add('on');
    const x = Math.min(e.clientX + 14, window.innerWidth - tipEl.offsetWidth - 8);
    tipEl.style.transform = `translate(${x}px, ${e.clientY + 16}px)`;
  });

  // busca
  $('#searchInput').addEventListener('input', (e) => {
    ui.filters.search = e.target.value;
    renderStats(); renderFilters(); renderView();
  });

  // adicionar rápido no quadro
  $('#view').addEventListener('keydown', (e) => {
    const t = e.target;
    if (!t.dataset.quickInput) return;
    if (e.key === 'Escape') { ui.quickAdd = null; renderBoard(); return; }
    if (e.key === 'Enter') {
      const title = t.value.trim();
      if (!title) return;
      addDemand(newDraft({ title, status: t.dataset.quickInput }));
      // mantém no fim da coluna, na ordem em que foi digitado
      const d = state.demands[state.demands.length - 1];
      d.order = maxOrder(d.status) + 1;
      save();
      render();
    }
  });
  $('#view').addEventListener('focusout', (e) => {
    if (!e.target.dataset.quickInput) return;
    setTimeout(() => {
      if (ui.quickAdd && !document.activeElement?.dataset?.quickInput) { ui.quickAdd = null; renderBoard(); }
    }, 150);
  });

  // atalhos de teclado
  document.addEventListener('keydown', (e) => {
    if (isLocked()) return;
    const typing = e.target.closest('input, textarea, select, [contenteditable]');
    if (e.key === 'Escape') {
      if (settingsEl.classList.contains('open')) return closeSettings();
      if (ui.drawer) return closeDrawer();
      if (typing && e.target.id === 'searchInput') { e.target.blur(); return; }
      closeSidebar();
      return;
    }
    if (typing || e.metaKey || e.ctrlKey || e.altKey) return;
    if (settingsEl.classList.contains('open') || ui.drawer) return;
    if (e.key === 'n' || e.key === 'N') { e.preventDefault(); openNew(); }
    else if (e.key === '/') { e.preventDefault(); $('#searchInput').focus(); }
    else if (e.key === '1') setView('today');
    else if (e.key === '2') setView('board');
    else if (e.key === '3') setView('list');
    else if (e.key === '4') setView('calendar');
    else if (e.key === '5') setView('finance');
    else if (e.key === 'h' || e.key === 'H') openDay(todayStr());
  });

  // atualiza "hoje/atrasada" se o app ficar aberto de um dia para o outro
  let lastDay = todayStr();
  setInterval(() => { if (pronto && todayStr() !== lastDay) { lastDay = todayStr(); render(); } }, 60000);

  /* ---------------------------------------------------------
     16. LOGIN (Supabase: Google ou link por e-mail)
     --------------------------------------------------------- */
  const isLocked = () => document.documentElement.classList.contains('locked');
  const aviso = (msg = '', ok = false) => { const e = $('#loginError'); e.textContent = msg; e.classList.toggle('ok', ok); };
  const voltarPara = () => location.origin + location.pathname;
  function telaLogin() {
    document.documentElement.classList.add('locked');
    document.documentElement.classList.remove('abrindo');
  }

  async function entrarNoApp() {
    const { data: pode, error } = await sb.rpc('demandas_tenho_acesso');
    if (error) throw new Error('Não foi possível abrir os dados. Tente de novo em instantes.');
    if (!pode) {
      const { data } = await sb.auth.getUser();
      await sb.auth.signOut({ scope: 'local' });
      throw new Error(`${data.user?.email || 'Esta conta'} não tem acesso ao controle de demandas.`);
    }
    aplicar(await baixar());
    pronto = true;
    document.documentElement.classList.remove('locked', 'abrindo');
    applyTheme(); render(); estadoNuvem('Tudo salvo', 'ok');
    if (!state.demands.length && !state.clients.length) openSettings('data');
  }

  async function iniciar() {
    const q = new URLSearchParams(location.search + '&' + location.hash.slice(1));
    const erroLink = q.get('error_description');
    $('#googleBtn').addEventListener('click', async () => {
      aviso();
      try {
        const { error } = await sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: voltarPara(), queryParams: { prompt: 'select_account' } } });
        if (error) throw error;
      } catch (e) { aviso('Não foi possível abrir o login do Google. Tente de novo.'); }
    });
    $('#loginForm').addEventListener('submit', async (e) => {
      e.preventDefault(); aviso();
      const b = $('#loginBtn'); b.disabled = true;
      try {
        await conectar();
        const { error } = await sb.auth.signInWithOtp({ email: $('#loginEmail').value.trim(), options: { emailRedirectTo: voltarPara() } });
        if (error) throw error;
        aviso('Link enviado. Abra o e-mail neste mesmo navegador e clique nele.', true);
      } catch (ex) {
        aviso(/rate|seconds|security/i.test(ex.message || '') ? 'Muitos pedidos seguidos. Espere alguns minutos e tente de novo.' : 'Não foi possível enviar o link. Confira o e-mail e tente de novo.');
      } finally { b.disabled = false; }
    });

    try {
      await conectar();
      const { data } = await sb.auth.getSession();
      if (data.session) { await entrarNoApp(); return; }
      telaLogin();
      if (erroLink) { aviso('O link venceu ou já foi usado. Peça outro.'); history.replaceState(null, '', location.pathname); }
      // o botão do Google só aparece se estiver ligado no Supabase
      const r = await fetch(`${CFG.url}/auth/v1/settings`, { headers: { apikey: CFG.key } });
      const ligado = r.ok && (await r.json()).external?.google;
      document.documentElement.classList.toggle('com-google', !!ligado);
    } catch (e) { telaLogin(); aviso(e.message || 'Não foi possível conectar.'); }
  }

  async function logout() {
    if (pendente()) await enviar();
    if (pendente() && !confirm('Há alterações que ainda não foram salvas. Sair mesmo assim?')) return;
    pronto = false; clearTimeout(saveTimer);
    await sb.auth.signOut({ scope: 'local' });
    location.replace(location.pathname);
  }

  window.addEventListener('beforeunload', (e) => { if (pendente()) { enviar(); e.preventDefault(); e.returnValue = ''; } });
  window.addEventListener('focus', atualizar);
  window.addEventListener('online', () => (pendente() ? enviar() : atualizar()));
  setInterval(atualizar, 60000);

  /* ---------------------------------------------------------
     17. INÍCIO
     --------------------------------------------------------- */
  applyTheme();
  setupDragAndDrop();
  iniciar();
})();
