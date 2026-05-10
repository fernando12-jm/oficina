'use strict';

// ══════════════════════════════════════════════════════
// STORAGE
// ══════════════════════════════════════════════════════
const LS = {
  g: k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
  s: (k, v) => localStorage.setItem(k, JSON.stringify(v)),
};
const K = {
  users: 'ap2_users', clients: 'ap2_clients', vehicles: 'ap2_vehicles',
  os: 'ap2_os', stock: 'ap2_stock', fat: 'ap2_fat',
  cfg: 'ap2_cfg', active: 'ap2_active',
};

// ══════════════════════════════════════════════════════
// INIT DATA
// ══════════════════════════════════════════════════════
function initData() {
  if (!LS.g(K.users)) {
    LS.s(K.users, [
      { u: 'admin',     p: 'admin123',     role: 'admin' },
      { u: 'recepcao',  p: 'recepcao2026', role: 'rececionista' },
      { u: 'mecanico1', p: 'oficina2026',  role: 'mecanico' },
      { u: 'mecanico2', p: 'oficina2026',  role: 'mecanico' },
    ]);
  }
  if (!LS.g(K.clients)) {
    LS.s(K.clients, [
      { id: 1, nome: 'João Ferreira', morada: 'Rua das Flores 12, Lisboa', tel: '912 345 678', email: 'joao@email.pt' },
      { id: 2, nome: 'Maria Santos',  morada: 'Av. da Liberdade 88, Porto', tel: '923 456 789', email: 'maria@email.pt' },
    ]);
  }
  if (!LS.g(K.vehicles)) {
    LS.s(K.vehicles, [
      { id: 1, clienteId: 1, mat: 'AA-12-BB', marca: 'Toyota', modelo: 'Corolla', ano: 2019, cor: 'Branco',  chassi: 'JT123' },
      { id: 2, clienteId: 1, mat: 'CC-34-DD', marca: 'Honda',  modelo: 'Civic',   ano: 2021, cor: 'Preto',  chassi: 'HN456' },
      { id: 3, clienteId: 2, mat: 'EE-56-FF', marca: 'VW',     modelo: 'Golf',    ano: 2020, cor: 'Cinzento',chassi: 'VW789' },
      { id: 4, clienteId: 2, mat: 'GG-78-HH', marca: 'Fiat',   modelo: 'Punto',   ano: 2018, cor: 'Vermelho',chassi: 'FT012' },
    ]);
  }
  if (!LS.g(K.stock)) {
    LS.s(K.stock, [
      { id: 'P001', nome: 'Filtro de Óleo',          cat: 'Filtros',       qtd: 8,  min: 5,  custo: 12.50, venda: 25.00 },
      { id: 'P002', nome: 'Filtro de Ar',             cat: 'Filtros',       qtd: 3,  min: 5,  custo: 18.00, venda: 35.00 },
      { id: 'P003', nome: 'Óleo Motor 5W30 1L',       cat: 'Lubrificantes', qtd: 20, min: 10, custo: 22.00, venda: 40.00 },
      { id: 'P004', nome: 'Pastilha Freio Dianteira', cat: 'Freios',        qtd: 4,  min: 4,  custo: 55.00, venda: 110.00 },
      { id: 'P005', nome: 'Pastilha Freio Traseira',  cat: 'Freios',        qtd: 6,  min: 3,  custo: 45.00, venda: 90.00 },
      { id: 'P006', nome: 'Bateria 60Ah',             cat: 'Elétrica',      qtd: 2,  min: 2,  custo: 280.00,venda: 450.00 },
      { id: 'P007', nome: 'Velas Ignição (jogo)',      cat: 'Motor',         qtd: 5,  min: 3,  custo: 60.00, venda: 120.00 },
      { id: 'P008', nome: 'Correia Dentada',           cat: 'Motor',         qtd: 1,  min: 2,  custo: 95.00, venda: 180.00 },
      { id: 'P009', nome: 'Líquido Arrefecimento 1L', cat: 'Lubrificantes', qtd: 10, min: 5,  custo: 15.00, venda: 30.00 },
      { id: 'P010', nome: 'Lâmpada H4',               cat: 'Elétrica',      qtd: 2,  min: 4,  custo: 20.00, venda: 45.00 },
    ]);
  }
  if (!LS.g(K.cfg)) LS.s(K.cfg, { lastOS: 4, lastFat: 1, lastV: 4, lastC: 2 });
  if (!LS.g(K.os)) {
    const d = (n) => { const x = new Date(); x.setDate(x.getDate() - n); return x.toISOString().split('T')[0]; };
    LS.s(K.os, [
      { id:1, clienteId:1, veiculoId:1, mat:'AA-12-BB', desc:'Revisão geral + troca de óleo', entrada:d(10), saida:null,  status:'aberta',    servicos:[{nome:'Troca de Óleo',valor:50},{nome:'Revisão Geral',valor:80}], pecas:[{id:'P001',nome:'Filtro de Óleo',qtd:1,pu:25},{id:'P003',nome:'Óleo Motor 5W30 1L',qtd:4,pu:40}], totalServicos:130, totalPecas:185, total:315, inspFinal:false, fatId:null, mec:'mecanico1' },
      { id:2, clienteId:2, veiculoId:3, mat:'EE-56-FF', desc:'Verificação de freios dianteiros', entrada:d(5),  saida:null,  status:'andamento', servicos:[{nome:'Inspeção Travões',valor:60}], pecas:[{id:'P004',nome:'Pastilha Freio Dianteira',qtd:1,pu:110}], totalServicos:60, totalPecas:110, total:170, inspFinal:false, fatId:null, mec:'mecanico1' },
      { id:3, clienteId:1, veiculoId:2, mat:'CC-34-DD', desc:'Troca de correia dentada e velas', entrada:d(20), saida:d(15), status:'concluida',  servicos:[{nome:'Troca Correia',valor:150},{nome:'Ajuste Motor',valor:80}], pecas:[{id:'P007',nome:'Velas Ignição (jogo)',qtd:1,pu:120},{id:'P008',nome:'Correia Dentada',qtd:1,pu:180}], totalServicos:230, totalPecas:300, total:530, inspFinal:true,  fatId:null, mec:'mecanico2' },
      { id:4, clienteId:2, veiculoId:4, mat:'GG-78-HH', desc:'Substituição de bateria e lâmpadas', entrada:d(30), saida:d(25),status:'faturada',   servicos:[{nome:'Inspeção Elétrica',valor:70}], pecas:[{id:'P006',nome:'Bateria 60Ah',qtd:1,pu:450},{id:'P010',nome:'Lâmpada H4',qtd:2,pu:45}], totalServicos:70, totalPecas:540, total:610, inspFinal:true,  fatId:1, mec:'mecanico2' },
    ]);
  }
  if (!LS.g(K.fat)) {
    LS.s(K.fat, [
      { id:1, num:'FAT-2026-001', osId:4, clienteId:2, mat:'GG-78-HH', valor:610, data: new Date(Date.now()-20*864e5).toISOString().split('T')[0], status:'paga' },
    ]);
  }
}

// ══════════════════════════════════════════════════════
// AUTH
// ══════════════════════════════════════════════════════
let CU = null; // current user

function doLogin() {
  const u = document.getElementById('lu').value.trim();
  const p = document.getElementById('lp').value;
  const users = LS.g(K.users) || [];
  const found = users.find(x => x.u === u && x.p === p);
  if (!found) { toast('Credenciais inválidas.', 'e'); return; }
  CU = { u: found.u, role: found.role };
  LS.s(K.active, CU);
  startApp();
}

function doLogout() {
  LS.s(K.active, null); CU = null;
  document.getElementById('app').classList.remove('on');
  document.getElementById('login-screen').style.display = 'flex';
  document.getElementById('lu').value = '';
  document.getElementById('lp').value = '';
}

document.getElementById('lp').addEventListener('keydown', e => { if (e.key === 'Enter') doLogin(); });

// ══════════════════════════════════════════════════════
// APP
// ══════════════════════════════════════════════════════
const ROLE_LABEL = { admin: 'Administrador', rececionista: 'Recepcionista', mecanico: 'Mecânico' };
const ROLE_CLASS = { admin: 'admin', rececionista: 'rec', mecanico: 'mec' };

const NAV = [
  { id: 'dashboard', icon: '📊', label: 'Dashboard',          roles: ['admin','rececionista','mecanico'] },
  { id: 'clientes',  icon: '👥', label: 'Clientes & Veículos', roles: ['admin','rececionista'] },
  { id: 'os',        icon: '📋', label: 'Ordens de Serviço',   roles: ['admin','rececionista','mecanico'] },
  { id: 'stock',     icon: '📦', label: 'Stock de Peças',      roles: ['admin','rececionista','mecanico'] },
  { id: 'fat',       icon: '💰', label: 'Faturação',           roles: ['admin','rececionista'] },
  { id: 'hist',      icon: '🚗', label: 'Histórico de Viaturas',roles: ['admin','rececionista','mecanico'] },
  { id: 'users',     icon: '🔑', label: 'Utilizadores',        roles: ['admin'] },
];

let currentPage = '';

function startApp() {
  document.getElementById('login-screen').style.display = 'none';
  document.getElementById('app').classList.add('on');
  buildNav();
  updateTopbar();
  navigateTo('dashboard');
}

function buildNav() {
  const nav = document.getElementById('sidebar-nav');
  nav.innerHTML = '';
  const grp = document.createElement('div'); grp.className = 'nav-group';
  const ttl = document.createElement('div'); ttl.className = 'nav-group-title'; ttl.textContent = 'Menu';
  grp.appendChild(ttl);
  NAV.filter(n => n.roles.includes(CU.role)).forEach(n => {
    const el = document.createElement('div');
    el.className = 'nav-item'; el.id = 'nav-' + n.id;
    el.innerHTML = `<span class="ni">${n.icon}</span>${n.label}`;
    el.onclick = () => { navigateTo(n.id); closeSB(); };
    grp.appendChild(el);
  });
  nav.appendChild(grp);

  const initials = CU.u.slice(0, 2).toUpperCase();
  const av = document.getElementById('sb-av');
  av.textContent = initials;
  av.className = 'av ' + ROLE_CLASS[CU.role];
  document.getElementById('sb-uname').textContent = CU.u;
  document.getElementById('sb-urole').textContent = ROLE_LABEL[CU.role];
}

function updateTopbar() {
  document.getElementById('role-chip').textContent = ROLE_LABEL[CU.role];
}

function navigateTo(page) {
  const item = NAV.find(n => n.id === page);
  if (item && !item.roles.includes(CU.role)) { toast('Acesso restrito ao seu perfil.', 'e'); return; }
  currentPage = page;
  document.querySelectorAll('.page').forEach(p => p.classList.remove('on'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const pg = document.getElementById('page-' + page);
  const nv = document.getElementById('nav-' + page);
  if (pg) pg.classList.add('on');
  if (nv) nv.classList.add('active');
  const lmap = { dashboard: 'Dashboard', clientes: 'Clientes & Veículos', os: 'Ordens de Serviço', stock: 'Stock de Peças', fat: 'Faturação', hist: 'Histórico', users: 'Utilizadores' };
  document.getElementById('topbar-title').textContent = lmap[page] || page;
  const renders = { dashboard: renderDash, clientes: renderClientes, os: renderOS, stock: renderStock, fat: renderFat, hist: () => {}, users: renderUsers };
  if (renders[page]) renders[page]();
}

function isAdmin() { return CU?.role === 'admin'; }
function isRec() { return CU?.role === 'rececionista'; }
function isMec() { return CU?.role === 'mecanico'; }
function canCreate() { return isAdmin() || isRec(); }

// ══════════════════════════════════════════════════════
// DASHBOARD
// ══════════════════════════════════════════════════════
function renderDash() {
  const os = LS.g(K.os) || [];
  const stock = LS.g(K.stock) || [];
  const fat = LS.g(K.fat) || [];
  const clients = LS.g(K.clients) || [];
  const now = new Date();
  const m = now.getMonth(), y = now.getFullYear();

  document.getElementById('dash-sub').textContent = `Hoje é ${now.toLocaleDateString('pt-PT', { weekday:'long', day:'numeric', month:'long' })}`;

  const abertas = os.filter(o => o.status === 'aberta').length;
  const andamento = os.filter(o => o.status === 'andamento').length;
  const concluidas = os.filter(o => o.status === 'concluida').length;
  const criticas = stock.filter(p => p.qtd <= p.min).length;
  const fatMes = fat.filter(f => { const d = new Date(f.data); return d.getMonth()===m && d.getFullYear()===y; }).reduce((s,f) => s + f.valor, 0);

  const cc = document.getElementById('dash-cards');
  cc.innerHTML = `
    <div class="card blue" onclick="navigateTo('os')"><div class="card-ico">📄</div><div class="card-val">${abertas}</div><div class="card-lbl">OS Abertas</div></div>
    <div class="card orange" onclick="navigateTo('os')"><div class="card-ico">⚙️</div><div class="card-val">${andamento}</div><div class="card-lbl">Em Andamento</div></div>
    <div class="card green" onclick="navigateTo('os')"><div class="card-ico">✅</div><div class="card-val">${concluidas}</div><div class="card-lbl">Concluídas</div></div>
    <div class="card red" onclick="navigateTo('stock')"><div class="card-ico">⚠️</div><div class="card-val">${criticas}</div><div class="card-lbl">Stock Crítico</div></div>
    ${canCreate() ? `<div class="card gold" onclick="navigateTo('fat')"><div class="card-ico">💰</div><div class="card-val" style="font-size:${isAdmin()||isRec()?'22px':'36px'}">${(isAdmin()||isRec()) ? 'Kz '+fatMes.toFixed(2).replace('.',',') : '—'}</div><div class="card-lbl">Faturado (mês)</div></div>` : ''}
    <div class="card teal" onclick="navigateTo('clientes')"><div class="card-ico">👥</div><div class="card-val">${clients.length}</div><div class="card-lbl">Clientes</div></div>
  `;

  // Last 5 OS
  const last5 = [...os].sort((a,b) => b.id - a.id).slice(0, 5);
  document.getElementById('dash-os-th').innerHTML = `<th>#OS</th><th>Cliente</th><th>Matrícula</th><th>Status</th>${canCreate() ? '<th>Total</th>' : ''}<th>Ação</th>`;
  const cli = LS.g(K.clients) || [];
  document.getElementById('dash-os-tb').innerHTML = last5.map(o => {
    const c = cli.find(x => x.id === o.clienteId);
    return `<tr>
      <td><strong>#${String(o.id).padStart(4,'0')}</strong></td>
      <td>${c?.nome || '—'}</td>
      <td><span class="vtag">🚗 ${o.mat}</span></td>
      <td>${bStatus(o.status)}</td>
      ${canCreate() ? `<td><strong>Kz ${o.total.toFixed(2).replace('.',',')}</strong></td>` : ''}
      <td><button class="btn btn-ghost btn-xs" onclick="viewOS(${o.id})">👁 Ver</button></td>
    </tr>`;
  }).join('');

  // Critical stock
  const crit = stock.filter(p => p.qtd <= p.min);
  const sa = document.getElementById('dash-stock-alert');
  sa.style.display = crit.length ? '' : 'none';
  if (crit.length) {
    document.getElementById('dash-stock-tb').innerHTML = crit.map(p => `
      <tr>
        <td><code style="background:var(--bg3);padding:2px 6px;border-radius:4px;font-size:11px">${p.id}</code></td>
        <td>${p.nome}</td>
        <td><strong style="color:var(--red2)">${p.qtd}</strong></td>
        <td>${p.min}</td>
      </tr>
    `).join('');
  }
}

// ══════════════════════════════════════════════════════
// CLIENTES
// ══════════════════════════════════════════════════════
function renderClientes() {
  if (!canCreate()) { toast('Acesso restrito.', 'e'); navigateTo('dashboard'); return; }
  const clients = LS.g(K.clients) || [];
  const vehicles = LS.g(K.vehicles) || [];

  const act = document.getElementById('cli-actions');
  act.innerHTML = isAdmin() || isRec() ? '<button class="btn btn-gold" onclick="openClienteModal()">➕ Novo Cliente</button>' : '';

  document.getElementById('cli-count').textContent = `${clients.length} cliente(s) registado(s)`;

  const tb = document.getElementById('cli-tb');
  if (!clients.length) { tb.innerHTML = '<tr><td colspan="6"><div class="empty"><div class="ei">👥</div><p>Sem clientes</p></div></td></tr>'; return; }
  tb.innerHTML = clients.map(c => {
    const vCount = vehicles.filter(v => v.clienteId === c.id).length;
    return `<tr>
      <td><strong>${c.nome}</strong></td>
      <td>${c.tel}</td>
      <td>${c.email || '—'}</td>
      <td style="color:var(--text2);font-size:12px">${c.morada || '—'}</td>
      <td><span class="bdg ok">🚗 ${vCount}</span></td>
      <td><div class="acts">
        <button class="btn btn-ghost btn-xs" onclick="openClienteModal(${c.id})">✏️ Editar</button>
        ${isAdmin() ? `<button class="btn btn-red btn-xs" onclick="deleteCliente(${c.id})">🗑</button>` : ''}
      </div></td>
    </tr>`;
  }).join('');
}

function openClienteModal(id = null) {
  const clients = LS.g(K.clients) || [];
  const vehicles = LS.g(K.vehicles) || [];
  const c = id ? clients.find(x => x.id === id) : null;
  const cvs = id ? vehicles.filter(v => v.clienteId === id) : [];
  window._cliEditId = id;

  document.getElementById('mcli-title').textContent = id ? '✏️ Editar Cliente' : '➕ Novo Cliente';
  document.getElementById('mcli-body').innerHTML = `
    <div class="fr">
      <div class="fg"><label>Nome *</label><input id="c-nome" type="text" value="${c?.nome||''}" placeholder="Nome completo"></div>
      <div class="fg"><label>Telefone *</label><input id="c-tel" type="text" value="${c?.tel||''}" placeholder="9XX XXX XXX"></div>
    </div>
    <div class="fr">
      <div class="fg"><label>Email</label><input id="c-email" type="email" value="${c?.email||''}" placeholder="email@exemplo.pt"></div>
      <div class="fg fc"><label>Morada</label><input id="c-morada" type="text" value="${c?.morada||''}" placeholder="Rua, nº, cidade"></div>
    </div>
    ${id ? `
    <div class="hdiv"></div>
    <div class="slbl">🚗 Veículos do Cliente</div>
    <div id="veic-list">
      ${cvs.map(v => `
        <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--border);gap:10px">
          <div>
            <strong>${v.mat}</strong> · ${v.marca} ${v.modelo} ${v.ano} · <span style="color:var(--text3)">${v.cor}</span>
          </div>
          <div class="acts">
            <button class="btn btn-ghost btn-xs" onclick="openVeiculoModal(${id},${v.id})">✏️</button>
            ${isAdmin() ? `<button class="btn btn-red btn-xs" onclick="deleteVeiculo(${v.id})">🗑</button>` : ''}
          </div>
        </div>
      `).join('')}
      ${!cvs.length ? '<p style="color:var(--text3);font-size:13px;padding:8px 0">Sem veículos.</p>' : ''}
    </div>
    <button class="btn btn-teal btn-sm" style="margin-top:10px" onclick="openVeiculoModal(${id})">➕ Adicionar Veículo</button>
    ` : ''}
  `;
  document.getElementById('mcli-foot').innerHTML = `
    <button class="btn btn-ghost" onclick="closeOV('ov-cli')">Cancelar</button>
    <button class="btn btn-gold" onclick="saveCliente()">Guardar</button>
  `;
  openOV('ov-cli');
}

function saveCliente() {
  const nome = document.getElementById('c-nome').value.trim();
  const tel = document.getElementById('c-tel').value.trim();
  if (!nome || !tel) { toast('Nome e telefone obrigatórios.', 'e'); return; }
  const clients = LS.g(K.clients) || [];
  const cfg = LS.g(K.cfg) || {};
  const id = window._cliEditId;
  if (id) {
    const c = clients.find(x => x.id === id);
    Object.assign(c, { nome, tel, email: document.getElementById('c-email').value.trim(), morada: document.getElementById('c-morada').value.trim() });
  } else {
    cfg.lastC = (cfg.lastC || 0) + 1;
    clients.push({ id: cfg.lastC, nome, tel, email: document.getElementById('c-email').value.trim(), morada: document.getElementById('c-morada').value.trim() });
    LS.s(K.cfg, cfg);
  }
  LS.s(K.clients, clients);
  closeOV('ov-cli');
  toast('Cliente guardado!', 's');
  renderClientes();
}

function deleteCliente(id) {
  if (!isAdmin()) { toast('Ação restrita ao administrador.', 'e'); return; }
  const os = LS.g(K.os) || [];
  const vehicles = LS.g(K.vehicles) || [];
  const vIds = vehicles.filter(v => v.clienteId === id).map(v => v.id);
  const inUse = os.some(o => vIds.includes(o.veiculoId) && ['aberta','andamento'].includes(o.status));
  if (inUse) { toast('Cliente tem OS ativa. Não é possível eliminar.', 'e'); return; }
  confirmAction('Eliminar este cliente e todos os seus veículos?', () => {
    LS.s(K.clients, (LS.g(K.clients)||[]).filter(c => c.id !== id));
    LS.s(K.vehicles, (LS.g(K.vehicles)||[]).filter(v => v.clienteId !== id));
    toast('Cliente eliminado.', 's');
    renderClientes();
  });
}

// ── VEHICLES ──
function openVeiculoModal(clienteId, vId = null) {
  const vehicles = LS.g(K.vehicles) || [];
  const v = vId ? vehicles.find(x => x.id === vId) : null;
  window._veicCliId = clienteId; window._veicId = vId;

  const body = document.createElement('div');
  body.innerHTML = `
    <div class="hdiv" style="margin-top:0"></div>
    <div class="slbl">${vId ? '✏️ Editar Veículo' : '➕ Novo Veículo'}</div>
    <div class="fr">
      <div class="fg"><label>Matrícula *</label><input id="v-mat" type="text" value="${v?.mat||''}" placeholder="XX-00-XX" ${vId?'readonly':''}></div>
      <div class="fg"><label>Marca *</label><input id="v-marca" type="text" value="${v?.marca||''}" placeholder="Toyota"></div>
    </div>
    <div class="fr">
      <div class="fg"><label>Modelo *</label><input id="v-modelo" type="text" value="${v?.modelo||''}" placeholder="Corolla"></div>
      <div class="fg"><label>Ano</label><input id="v-ano" type="number" value="${v?.ano||new Date().getFullYear()}" min="1990" max="2030"></div>
    </div>
    <div class="fr">
      <div class="fg"><label>Cor</label><input id="v-cor" type="text" value="${v?.cor||''}" placeholder="Branco"></div>
      <div class="fg"><label>Chassi (opcional)</label><input id="v-chassi" type="text" value="${v?.chassi||''}" placeholder="Número de chassi"></div>
    </div>
  `;
  // append to mcli-body
  const mb = document.getElementById('mcli-body');
  // Remove old veiculo-form if exists
  document.getElementById('vform')?.remove();
  const wrap = document.createElement('div'); wrap.id = 'vform'; wrap.innerHTML = body.innerHTML;
  mb.appendChild(wrap);

  document.getElementById('mcli-foot').innerHTML = `
    <button class="btn btn-ghost" onclick="document.getElementById('vform').remove();document.getElementById('mcli-foot').innerHTML='<button class=\"btn btn-ghost\" onclick=\"closeOV(\'ov-cli\')\">Cancelar</button><button class=\"btn btn-gold\" onclick=\"saveCliente()\">Guardar</button>'">Cancelar</button>
    <button class="btn btn-teal" onclick="saveVeiculo()">Guardar Veículo</button>
  `;
}

function saveVeiculo() {
  const mat = document.getElementById('v-mat').value.trim().toUpperCase();
  const marca = document.getElementById('v-marca').value.trim();
  const modelo = document.getElementById('v-modelo').value.trim();
  if (!mat || !marca || !modelo) { toast('Matrícula, marca e modelo obrigatórios.', 'e'); return; }
  const vehicles = LS.g(K.vehicles) || [];
  const cfg = LS.g(K.cfg) || {};
  const vId = window._veicId;
  if (vId) {
    const v = vehicles.find(x => x.id === vId);
    Object.assign(v, { marca, modelo, ano: parseInt(document.getElementById('v-ano').value)||new Date().getFullYear(), cor: document.getElementById('v-cor').value.trim(), chassi: document.getElementById('v-chassi').value.trim() });
  } else {
    // Check unique mat
    if (vehicles.find(v => v.mat === mat)) { toast('Matrícula já existe no sistema.', 'e'); return; }
    cfg.lastV = (cfg.lastV||0) + 1;
    vehicles.push({ id: cfg.lastV, clienteId: window._veicCliId, mat, marca, modelo, ano: parseInt(document.getElementById('v-ano').value)||new Date().getFullYear(), cor: document.getElementById('v-cor').value.trim(), chassi: document.getElementById('v-chassi').value.trim() });
    LS.s(K.cfg, cfg);
  }
  LS.s(K.vehicles, vehicles);
  document.getElementById('vform')?.remove();
  toast('Veículo guardado!', 's');
  openClienteModal(window._veicCliId);
}

function deleteVeiculo(id) {
  if (!isAdmin()) { toast('Ação restrita ao administrador.', 'e'); return; }
  const os = LS.g(K.os)||[];
  const inUse = os.some(o => o.veiculoId === id && ['aberta','andamento'].includes(o.status));
  if (inUse) { toast('Veículo tem OS ativa.', 'e'); return; }
  LS.s(K.vehicles, (LS.g(K.vehicles)||[]).filter(v => v.id !== id));
  toast('Veículo removido.', 's');
  openClienteModal(window._veicCliId);
}

// ══════════════════════════════════════════════════════
// ORDENS DE SERVIÇO
// ══════════════════════════════════════════════════════
function renderOS() {
  const os = LS.g(K.os) || [];
  const clients = LS.g(K.clients) || [];
  const filtro = document.getElementById('os-filter').value;

  const act = document.getElementById('os-actions');
  act.innerHTML = canCreate() ? '<button class="btn btn-gold" onclick="openOSModal()">➕ Nova OS</button>' : '';

  const filtered = filtro ? os.filter(o => o.status === filtro) : os;
  document.getElementById('os-count').textContent = `${filtered.length} OS(s)`;

  const tb = document.getElementById('os-tb');
  if (!filtered.length) { tb.innerHTML = '<tr><td colspan="7"><div class="empty"><div class="ei">📋</div><p>Sem OS encontradas</p></div></td></tr>'; return; }
  tb.innerHTML = [...filtered].sort((a,b) => b.id-a.id).map(o => {
    const c = clients.find(x => x.id === o.clienteId);
    return `<tr>
      <td><strong>#${String(o.id).padStart(4,'0')}</strong></td>
      <td>${c?.nome||'—'}</td>
      <td><span class="vtag">🚗 ${o.mat}</span></td>
      <td><span style="font-size:12px">${o.entrada}</span></td>
      <td>${bStatus(o.status)}</td>
      <td>${canCreate() ? `<strong>Kz ${o.total.toFixed(2).replace('.',',')}</strong>` : '—'}</td>
      <td><div class="acts">${osActs(o)}</div></td>
    </tr>`;
  }).join('');
}

function osActs(o) {
  let b = `<button class="btn btn-ghost btn-xs" onclick="viewOS(${o.id})">👁</button>`;
  if (o.status === 'aberta') {
    if (isMec()) b += `<button class="btn btn-orange btn-xs" onclick="changeOSStatus(${o.id},'andamento')">▶ Iniciar</button>`;
    if (isAdmin()) { b += `<button class="btn btn-blue btn-xs" onclick="openOSModal(${o.id})">✏️</button>`; b += `<button class="btn btn-red btn-xs" onclick="cancelOS(${o.id})">✕</button>`; }
  }
  if (o.status === 'andamento') {
    if (isMec()) {
      b += `<button class="btn btn-green btn-xs" onclick="openConcluir(${o.id})">✔ Concluir</button>`;
      b += `<button class="btn btn-teal btn-xs" onclick="openWorkModal(${o.id})">🔩 Trabalho</button>`;
    }
    if (isAdmin()) { b += `<button class="btn btn-blue btn-xs" onclick="openOSModal(${o.id})">✏️</button>`; b += `<button class="btn btn-red btn-xs" onclick="cancelOS(${o.id})">✕</button>`; }
  }
  if (o.status === 'concluida' && (isAdmin() || isRec())) {
    b += `<button class="btn btn-purple btn-xs" onclick="gerarFat(${o.id})">🧾 Faturar</button>`;
  }
  return b;
}

function openConcluir(id) {
  // Show confirm with inspection checkbox
  document.getElementById('confirm-msg').innerHTML = `
    <div style="margin-bottom:14px">Concluir a OS <strong>#${String(id).padStart(4,'0')}</strong>?</div>
    <label style="display:flex;align-items:center;gap:8px;cursor:pointer;padding:10px;background:var(--bg3);border-radius:var(--radius)">
      <input type="checkbox" id="insp-check" style="width:16px;height:16px;accent-color:var(--green)">
      <span style="font-size:13px">Confirmo que a <strong>inspeção final</strong> foi realizada e o veículo está pronto.</span>
    </label>
  `;
  window._confirmedAction = () => {
    if (!document.getElementById('insp-check').checked) { toast('A inspeção final é obrigatória.', 'e'); return; }
    const os = LS.g(K.os)||[];
    const o = os.find(x => x.id === id);
    o.status = 'concluida'; o.saida = new Date().toISOString().split('T')[0]; o.inspFinal = true;
    LS.s(K.os, os);
    closeOV('ov-confirm');
    toast(`OS #${String(id).padStart(4,'0')} concluída!`, 's');
    if (currentPage === 'os') renderOS();
    if (currentPage === 'dashboard') renderDash();
  };
  document.getElementById('confirm-ok').onclick = () => window._confirmedAction();
  openOV('ov-confirm');
}

function changeOSStatus(id, status) {
  if (!isMec() && !isAdmin()) { toast('Apenas mecânicos podem iniciar OS.', 'e'); return; }
  const os = LS.g(K.os)||[];
  const o = os.find(x => x.id === id);
  if (!o) return;
  o.status = status;
  if (status === 'andamento') o.mec = CU.u;
  LS.s(K.os, os);
  toast(`OS → ${status}`, 's');
  if (currentPage === 'os') renderOS();
  if (currentPage === 'dashboard') renderDash();
}

function cancelOS(id) {
  if (!isAdmin()) { toast('Ação restrita ao administrador.', 'e'); return; }
  confirmAction(`Cancelar OS #${String(id).padStart(4,'0')}? As peças serão devolvidas ao stock.`, () => {
    const os = LS.g(K.os)||[];
    const stock = LS.g(K.stock)||[];
    const idx = os.findIndex(o => o.id === id);
    if (idx < 0) return;
    os[idx].pecas.forEach(p => {
      const sp = stock.find(s => s.id === p.id);
      if (sp) sp.qtd += p.qtd;
    });
    os[idx].status = 'cancelada';
    LS.s(K.os, os); LS.s(K.stock, stock);
    toast('OS cancelada. Peças devolvidas.', 's');
    if (currentPage === 'os') renderOS();
    if (currentPage === 'dashboard') renderDash();
  });
}

// ── OPEN OS MODAL ──
function openOSModal(id = null) {
  if (!canCreate()) { toast('Acesso restrito.', 'e'); return; }
  const clients = LS.g(K.clients)||[];
  const os = LS.g(K.os)||[];
  const stock = LS.g(K.stock)||[];
  const o = id ? os.find(x => x.id === id) : null;
  window._osEditId = id;

  document.getElementById('mos-title').textContent = id ? `✏️ Editar OS #${String(id).padStart(4,'0')}` : '➕ Nova Ordem de Serviço';

  if (id && o) {
    // Edit mode — only editable fields (not pieces)
    document.getElementById('mos-body').innerHTML = `
      <div class="fr">
        <div class="fg"><label>Cliente</label><input type="text" value="${clients.find(c=>c.id===o.clienteId)?.nome||'—'}" readonly style="opacity:.7"></div>
        <div class="fg"><label>Matrícula</label><input type="text" value="${o.mat}" readonly style="opacity:.7"></div>
      </div>
      <div class="fg fc"><label>Descrição *</label><textarea id="os-desc">${o.desc}</textarea></div>
      <div class="fr">
        <div class="fg"><label>Data de Entrada</label><input type="date" id="os-entrada" value="${o.entrada}"></div>
      </div>
      <div class="hdiv"></div>
      <div class="slbl">🔧 Serviços (mão-de-obra)</div>
      <div id="svc-container">
        ${o.servicos.map((s,i) => svcRowHTML(i, s.nome, s.valor)).join('')}
      </div>
      <button class="btn btn-ghost btn-sm" onclick="addSvcRow()">➕ Serviço</button>
      <div class="tl big" style="margin-top:10px">
        <span>Total Geral:</span><strong id="os-total" style="color:var(--accent)">Kz ${o.total.toFixed(2).replace('.',',')}</strong>
      </div>
    `;
  } else {
    // New OS
    document.getElementById('mos-body').innerHTML = `
      <div class="fr">
        <div class="fg fc"><label>Cliente *</label>
          <select id="os-cli" onchange="loadVeiculos()">
            <option value="">— Selecionar —</option>
            ${clients.map(c => `<option value="${c.id}">${c.nome}</option>`).join('')}
          </select>
        </div>
      </div>
      <div class="fg" id="veic-group" style="display:none">
        <label>Veículo *</label>
        <select id="os-veic"></select>
      </div>
      <div class="fg fc"><label>Descrição / Motivo *</label><textarea id="os-desc" placeholder="Descreva o motivo da OS..."></textarea></div>
      <div class="fg"><label>Data de Entrada</label><input type="date" id="os-entrada" value="${new Date().toISOString().split('T')[0]}"></div>
      <div class="hdiv"></div>
      <div class="slbl">🔧 Serviços (mão-de-obra)</div>
      <div id="svc-container"></div>
      <button class="btn btn-ghost btn-sm" onclick="addSvcRow()">➕ Serviço</button>
      <div class="hdiv"></div>
      <div class="slbl">🔩 Peças</div>
      <div id="pec-container"></div>
      <button class="btn btn-ghost btn-sm" onclick="addPecRow()">➕ Peça</button>
      <div class="tl"><span style="color:var(--text2)">Total Peças:</span><strong id="os-tp">Kz 0,00</strong></div>
      <div class="tl"><span style="color:var(--text2)">Total Serviços:</span><strong id="os-ts">Kz 0,00</strong></div>
      <div class="tl big"><span>Total Geral:</span><strong id="os-total" style="color:var(--accent)">Kz 0,00</strong></div>
    `;
    window._svcRows = []; window._pecRows = [];
  }

  document.getElementById('mos-foot').innerHTML = `
    <button class="btn btn-ghost" onclick="closeOV('ov-os')">Cancelar</button>
    <button class="btn btn-gold" onclick="saveOS()">Guardar OS</button>
  `;
  openOV('ov-os');
}

function loadVeiculos() {
  const cid = parseInt(document.getElementById('os-cli').value);
  const vehicles = LS.g(K.vehicles)||[];
  const vg = document.getElementById('veic-group');
  const vsel = document.getElementById('os-veic');
  if (!cid) { vg.style.display = 'none'; return; }
  const cvs = vehicles.filter(v => v.clienteId === cid);
  if (!cvs.length) { toast('Este cliente não tem veículos.', 'w'); vg.style.display='none'; return; }
  vsel.innerHTML = cvs.map(v => `<option value="${v.id}" data-mat="${v.mat}">${v.mat} – ${v.marca} ${v.modelo} ${v.ano}</option>`).join('');
  vg.style.display = '';
}

// SVC rows
let _svcIdx = 0, _pecIdx = 0;
function svcRowHTML(idx, nome='', val=0) {
  return `<div class="pr" id="sr-${idx}" style="grid-template-columns:2fr 1fr auto">
    <div class="fg" style="margin:0"><label>Serviço</label><input type="text" id="svc-nome-${idx}" value="${nome}" placeholder="ex: Troca de óleo" oninput="calcOSTotal()"></div>
    <div class="fg" style="margin:0"><label>Valor (Kz)</label><input type="number" id="svc-val-${idx}" value="${val}" min="0" step="0.01" oninput="calcOSTotal()"></div>
    <button class="btn btn-red btn-icon" style="margin-top:18px" onclick="document.getElementById('sr-${idx}').remove();calcOSTotal()">✕</button>
  </div>`;
}
function addSvcRow() {
  _svcIdx++;
  document.getElementById('svc-container').insertAdjacentHTML('beforeend', svcRowHTML(_svcIdx));
  calcOSTotal();
}
function pecRowHTML(idx) {
  const stock = LS.g(K.stock)||[];
  const opts = stock.map(p => `<option value="${p.id}" data-pu="${p.venda}">${p.nome} (${p.qtd} em stock) – Kz ${p.venda.toFixed(2).replace('.',',')}</option>`).join('');
  return `<div class="pr" id="pr-${idx}">
    <div class="fg" style="margin:0"><label>Peça</label><select id="pec-id-${idx}" onchange="onPecChange(${idx})">${opts}</select></div>
    <div class="fg" style="margin:0"><label>Qtd</label><input type="number" id="pec-qtd-${idx}" min="1" value="1" oninput="calcOSTotal()"></div>
    <div class="fg" style="margin:0"><label>P. Unitário</label><input type="number" id="pec-pu-${idx}" step="0.01" value="${stock[0]?.venda||0}" oninput="calcOSTotal()"></div>
    <button class="btn btn-red btn-icon" style="margin-top:18px" onclick="document.getElementById('pr-${idx}').remove();calcOSTotal()">✕</button>
  </div>`;
}
function addPecRow() {
  _pecIdx++;
  document.getElementById('pec-container').insertAdjacentHTML('beforeend', pecRowHTML(_pecIdx));
  calcOSTotal();
}
function onPecChange(idx) {
  const sel = document.getElementById('pec-id-' + idx);
  const pu = sel.selectedOptions[0]?.dataset.pu || 0;
  document.getElementById('pec-pu-' + idx).value = parseFloat(pu).toFixed(2);
  calcOSTotal();
}
function getFormSvcs() {
  return [...document.querySelectorAll('[id^="sr-"]')].map(row => {
    const idx = row.id.replace('sr-','');
    return { nome: document.getElementById('svc-nome-'+idx)?.value.trim()||'', valor: parseFloat(document.getElementById('svc-val-'+idx)?.value)||0 };
  }).filter(s => s.nome);
}
function getFormPecs() {
  return [...document.querySelectorAll('[id^="pr-"]')].map(row => {
    const idx = row.id.replace('pr-','');
    const sel = document.getElementById('pec-id-'+idx);
    if (!sel) return null;
    return { id: sel.value, nome: sel.selectedOptions[0]?.text.split('(')[0].trim()||'', qtd: parseInt(document.getElementById('pec-qtd-'+idx)?.value)||1, pu: parseFloat(document.getElementById('pec-pu-'+idx)?.value)||0 };
  }).filter(Boolean);
}
function calcOSTotal() {
  const svcs = getFormSvcs(); const pecs = getFormPecs();
  const ts = svcs.reduce((s,x) => s + x.valor, 0);
  const tp = pecs.reduce((s,x) => s + x.qtd * x.pu, 0);
  const el = id => document.getElementById(id);
  if (el('os-ts')) el('os-ts').textContent = `Kz ${ts.toFixed(2).replace('.',',')}`;
  if (el('os-tp')) el('os-tp').textContent = `Kz ${tp.toFixed(2).replace('.',',')}`;
  if (el('os-total')) el('os-total').textContent = `Kz ${(ts+tp).toFixed(2).replace('.',',')}`;
}

function saveOS() {
  const osAll = LS.g(K.os)||[];
  const stock = LS.g(K.stock)||[];
  const id = window._osEditId;

  if (id) {
    // Edit
    const o = osAll.find(x => x.id === id);
    o.desc = document.getElementById('os-desc').value.trim();
    o.entrada = document.getElementById('os-entrada').value;
    const svcs = getFormSvcs();
    o.servicos = svcs; o.totalServicos = svcs.reduce((s,x)=>s+x.valor,0);
    o.total = o.totalServicos + o.totalPecas;
    LS.s(K.os, osAll);
    closeOV('ov-os'); toast('OS atualizada!', 's'); renderOS(); return;
  }

  // New
  const cid = parseInt(document.getElementById('os-cli').value);
  const vsel = document.getElementById('os-veic');
  const vid = vsel ? parseInt(vsel.value) : 0;
  const mat = vsel ? (vsel.selectedOptions[0]?.dataset.mat || '') : '';
  const desc = document.getElementById('os-desc').value.trim();
  const entrada = document.getElementById('os-entrada').value;

  if (!cid || !vid) { toast('Selecione cliente e veículo.', 'e'); return; }
  if (!desc) { toast('Descreva o motivo da OS.', 'e'); return; }

  // Rule: no 2 active OS for same vehicle
  const active = osAll.find(o => o.veiculoId === vid && ['aberta','andamento'].includes(o.status));
  if (active) { toast(`Já existe uma OS ativa (#${String(active.id).padStart(4,'0')}) para este veículo!`, 'e'); return; }

  const svcs = getFormSvcs();
  const pecs = getFormPecs();

  // Validate stock
  for (const p of pecs) {
    const sp = stock.find(s => s.id === p.id);
    if (!sp || sp.qtd < p.qtd) { toast(`Stock insuficiente: ${p.nome}`, 'e'); return; }
  }

  const cfg = LS.g(K.cfg)||{};
  cfg.lastOS = (cfg.lastOS||0) + 1;
  const totalServicos = svcs.reduce((s,x)=>s+x.valor,0);
  const totalPecas = pecs.reduce((s,x)=>s+x.qtd*x.pu,0);

  osAll.push({
    id: cfg.lastOS, clienteId: cid, veiculoId: vid, mat, desc, entrada,
    saida: null, status: 'aberta',
    servicos: svcs, pecas: pecs,
    totalServicos, totalPecas, total: totalServicos + totalPecas,
    inspFinal: false, fatId: null, mec: null,
  });

  // Deduct stock
  pecs.forEach(p => { const sp = stock.find(s => s.id === p.id); if (sp) sp.qtd -= p.qtd; });
  LS.s(K.stock, stock); LS.s(K.os, osAll); LS.s(K.cfg, cfg);
  closeOV('ov-os'); toast(`OS #${String(cfg.lastOS).padStart(4,'0')} criada!`, 's'); renderOS();
}

// ── VIEW OS ──
function viewOS(id) {
  const os = LS.g(K.os)||[];
  const clients = LS.g(K.clients)||[];
  const fat = LS.g(K.fat)||[];
  const o = os.find(x => x.id === id);
  if (!o) return;
  const c = clients.find(x => x.id === o.clienteId);
  const f = o.fatId ? fat.find(x => x.id === o.fatId) : null;
  const showVals = canCreate();

  document.getElementById('mvos-title').textContent = `OS #${String(id).padStart(4,'0')} — ${bStatus(o.status)}`;
  document.getElementById('mvos-body').innerHTML = `
    <div class="ig">
      <div class="ii"><label>Cliente</label><span>${c?.nome||'—'}</span></div>
      <div class="ii"><label>Telefone</label><span>${c?.tel||'—'}</span></div>
      <div class="ii"><label>Matrícula</label><span><span class="vtag">🚗 ${o.mat}</span></span></div>
      <div class="ii"><label>Entrada</label><span>${o.entrada}</span></div>
      <div class="ii"><label>Saída</label><span>${o.saida||'—'}</span></div>
      <div class="ii"><label>Mecânico</label><span>${o.mec||'—'}</span></div>
      <div class="ii"><label>Inspeção Final</label><span>${o.inspFinal ? '✅ Realizada' : '⏳ Pendente'}</span></div>
    </div>
    <div class="fg"><label style="font-size:11px;color:var(--text3);text-transform:uppercase;letter-spacing:.5px">Descrição</label><p style="font-size:14px;color:var(--text2);line-height:1.6">${o.desc}</p></div>
    <div class="hdiv"></div>
    <div class="slbl">🔧 Serviços</div>
    ${o.servicos.length ? o.servicos.map(s=>`<div style="display:flex;justify-content:space-between;padding:7px 0;border-bottom:1px solid var(--border);font-size:13px"><span>${s.nome}</span>${showVals?`<strong>Kz ${s.valor.toFixed(2).replace('.',',')}</strong>`:'<span style="color:var(--text3)">—</span>'}</div>`).join('') : '<p style="color:var(--text3);font-size:13px">Sem serviços.</p>'}
    <div class="hdiv"></div>
    <div class="slbl">🔩 Peças</div>
    ${o.pecas.length ? o.pecas.map(p=>`<div style="display:flex;justify-content:space-between;padding:7px 0;border-bottom:1px solid var(--border);font-size:13px"><span>${p.nome} <span style="color:var(--text3)">×${p.qtd}</span></span>${showVals?`<strong>Kz ${(p.qtd*p.pu).toFixed(2).replace('.',',')}</strong>`:'<span style="color:var(--text3)">—</span>'}</div>`).join('') : '<p style="color:var(--text3);font-size:13px">Sem peças.</p>'}
    ${showVals ? `
      <div class="tl"><span style="color:var(--text2)">Serviços:</span><span>Kz ${o.totalServicos.toFixed(2).replace('.',',')}</span></div>
      <div class="tl"><span style="color:var(--text2)">Peças:</span><span>Kz ${o.totalPecas.toFixed(2).replace('.',',')}</span></div>
      <div class="tl big"><span>Total:</span><strong style="color:var(--accent)">Kz ${o.total.toFixed(2).replace('.',',')}</strong></div>
    ` : ''}
    ${f && canCreate() ? `<div class="hdiv"></div><div style="background:rgba(168,85,247,.1);border:1px solid rgba(168,85,247,.3);border-radius:var(--radius);padding:12px;font-size:13px"><strong>🧾 Fatura:</strong> ${f.num} · ${f.data} · ${f.status==='paga'?'✅ Paga':'⏳ Pendente'}</div>` : ''}
  `;
  openOV('ov-vos');
}

// ── WORK MODAL (mecânico adiciona peças/serviços durante execução) ──
function openWorkModal(id) {
  if (!isMec() && !isAdmin()) { toast('Acesso restrito.', 'e'); return; }
  const os = LS.g(K.os)||[];
  const stock = LS.g(K.stock)||[];
  const o = os.find(x => x.id === id);
  if (!o) return;
  window._workOSId = id;
  document.getElementById('mwork-title').textContent = `🔩 Registar Trabalho – OS #${String(id).padStart(4,'0')}`;
  document.getElementById('mwork-body').innerHTML = `
    <p style="color:var(--text2);font-size:13px;margin-bottom:14px">Adicione serviços ou peças consumidas durante a reparação.</p>
    <div class="slbl">🔧 Adicionar Serviço</div>
    <div class="pr" style="grid-template-columns:2fr 1fr auto;margin-bottom:0">
      <div class="fg" style="margin:0"><label>Serviço</label><input id="w-svc" type="text" placeholder="Nome do serviço"></div>
      <div class="fg" style="margin:0"><label>Valor (Kz)</label><input id="w-svc-val" type="number" min="0" step="0.01" value="0"></div>
      <button class="btn btn-teal btn-icon" style="margin-top:18px" onclick="addWorkSvc(${id})">➕</button>
    </div>
    <div class="hdiv"></div>
    <div class="slbl">🔩 Adicionar Peça</div>
    <div class="pr" style="grid-template-columns:2fr 1fr 1fr auto;margin-bottom:0">
      <div class="fg" style="margin:0"><label>Peça</label>
        <select id="w-pec">
          ${stock.filter(p=>p.qtd>0).map(p=>`<option value="${p.id}" data-pu="${p.venda}" data-qtd="${p.qtd}">${p.nome} (${p.qtd}) – Kz ${p.venda.toFixed(2).replace('.',',')}</option>`).join('')}
        </select>
      </div>
      <div class="fg" style="margin:0"><label>Qtd</label><input id="w-pec-qtd" type="number" min="1" value="1"></div>
      <div class="fg" style="margin:0"><label>P.Unit.</label><input id="w-pec-pu" type="number" step="0.01" value="${stock.find(p=>p.qtd>0)?.venda||0}"></div>
      <button class="btn btn-teal btn-icon" style="margin-top:18px" onclick="addWorkPec(${id})">➕</button>
    </div>
    <script>
      document.getElementById('w-pec').addEventListener('change',function(){
        const opt=this.selectedOptions[0];
        document.getElementById('w-pec-pu').value=parseFloat(opt.dataset.pu).toFixed(2);
      });
    <\/script>
  `;
  document.getElementById('mwork-foot').innerHTML = `<button class="btn btn-ghost" onclick="closeOV('ov-work')">Fechar</button>`;
  openOV('ov-work');
}

function addWorkSvc(id) {
  const nome = document.getElementById('w-svc').value.trim();
  const val = parseFloat(document.getElementById('w-svc-val').value)||0;
  if (!nome) { toast('Nome do serviço obrigatório.', 'e'); return; }
  const os = LS.g(K.os)||[];
  const o = os.find(x => x.id === id);
  o.servicos.push({nome, valor:val});
  o.totalServicos += val; o.total += val;
  LS.s(K.os, os);
  document.getElementById('w-svc').value = '';
  document.getElementById('w-svc-val').value = '0';
  toast('Serviço adicionado!', 's');
}

function addWorkPec(id) {
  const sel = document.getElementById('w-pec');
  if (!sel) { toast('Sem peças disponíveis.', 'w'); return; }
  const pid = sel.value;
  const nome = sel.selectedOptions[0].text.split('(')[0].trim();
  const qtd = parseInt(document.getElementById('w-pec-qtd').value)||1;
  const pu = parseFloat(document.getElementById('w-pec-pu').value)||0;
  const stock = LS.g(K.stock)||[];
  const sp = stock.find(s => s.id === pid);
  if (!sp || sp.qtd < qtd) { toast('Stock insuficiente.', 'e'); return; }
  sp.qtd -= qtd;
  LS.s(K.stock, stock);
  const os = LS.g(K.os)||[];
  const o = os.find(x => x.id === id);
  const existing = o.pecas.find(p => p.id === pid);
  if (existing) existing.qtd += qtd; else o.pecas.push({id:pid, nome, qtd, pu});
  const sub = qtd * pu;
  o.totalPecas += sub; o.total += sub;
  LS.s(K.os, os);
  toast('Peça adicionada!', 's');
}

// ══════════════════════════════════════════════════════
// STOCK
// ══════════════════════════════════════════════════════
function renderStock() {
  const stock = LS.g(K.stock)||[];
  const act = document.getElementById('stock-actions');
  act.innerHTML = isAdmin() ? '<button class="btn btn-gold" onclick="openStockModal()">➕ Nova Peça</button>' : '';

  const showPrice = isAdmin() || isRec();
  document.getElementById('stock-th').innerHTML = `<th>Código</th><th>Nome</th><th>Categoria</th><th>Qtd</th><th>Mín.</th>${showPrice?'<th>P. Custo</th><th>P. Venda</th>':''}<th>Status</th>${isAdmin()?'<th>Ações</th>':''}`;

  const tb = document.getElementById('stock-tb');
  if (!stock.length) { tb.innerHTML = '<tr><td colspan="9"><div class="empty"><div class="ei">📦</div><p>Sem peças</p></div></td></tr>'; return; }
  tb.innerHTML = stock.map(p => {
    const crit = p.qtd <= p.min;
    return `<tr>
      <td><code style="background:var(--bg3);padding:2px 7px;border-radius:4px;font-size:11px">${p.id}</code></td>
      <td><strong>${p.nome}</strong></td>
      <td><span style="color:var(--text3)">${p.cat}</span></td>
      <td><strong style="color:${crit?'var(--red2)':'var(--text)'}">${p.qtd}</strong></td>
      <td style="color:var(--text3)">${p.min}</td>
      ${showPrice ? `<td>Kz ${p.custo.toFixed(2).replace('.',',')}</td><td><strong>Kz ${p.venda.toFixed(2).replace('.',',')}</strong></td>` : ''}
      <td>${crit ? '<span class="bdg baixo">⚠️ Crítico</span>' : '<span class="bdg ok">✅ OK</span>'}</td>
      ${isAdmin() ? `<td><div class="acts">
        <button class="btn btn-ghost btn-xs" onclick="openStockModal('${p.id}')">✏️</button>
        <button class="btn btn-teal btn-xs" onclick="ajustStock('${p.id}')">📊</button>
        <button class="btn btn-red btn-xs" onclick="removeStock('${p.id}')">🗑</button>
      </div></td>` : ''}
    </tr>`;
  }).join('');
}

function openStockModal(id = null) {
  if (!isAdmin()) { toast('Apenas o administrador pode gerir peças.', 'e'); return; }
  const stock = LS.g(K.stock)||[];
  const p = id ? stock.find(x => x.id === id) : null;
  window._stockEditId = id;
  document.getElementById('mst-title').textContent = id ? '✏️ Editar Peça' : '➕ Nova Peça';
  document.getElementById('mst-body').innerHTML = `
    <div class="fg"><label>Código *</label><input id="st-id" type="text" value="${p?.id||''}" placeholder="P011" ${id?'readonly':''}></div>
    <div class="fg"><label>Nome *</label><input id="st-nome" type="text" value="${p?.nome||''}" placeholder="Nome da peça"></div>
    <div class="fg"><label>Categoria</label><input id="st-cat" type="text" value="${p?.cat||''}" placeholder="ex: Filtros"></div>
    <div class="fr">
      <div class="fg"><label>Qtd Inicial</label><input id="st-qtd" type="number" value="${p?.qtd||0}" min="0"></div>
      <div class="fg"><label>Qtd Mínima</label><input id="st-min" type="number" value="${p?.min||1}" min="0"></div>
    </div>
    <div class="fr">
      <div class="fg"><label>Preço Custo (Kz)</label><input id="st-custo" type="number" value="${p?.custo||0}" step="0.01" min="0"></div>
      <div class="fg"><label>Preço Venda (Kz)</label><input id="st-venda" type="number" value="${p?.venda||0}" step="0.01" min="0"></div>
    </div>
  `;
  document.getElementById('mst-foot').innerHTML = `
    <button class="btn btn-ghost" onclick="closeOV('ov-stock')">Cancelar</button>
    <button class="btn btn-gold" onclick="savePeca()">Guardar</button>
  `;
  openOV('ov-stock');
}

function savePeca() {
  const id = document.getElementById('st-id').value.trim();
  const nome = document.getElementById('st-nome').value.trim();
  if (!id || !nome) { toast('Código e nome obrigatórios.', 'e'); return; }
  const stock = LS.g(K.stock)||[];
  const editId = window._stockEditId;
  if (!editId) {
    if (stock.find(p => p.id === id)) { toast('Código já existe.', 'e'); return; }
    stock.push({ id, nome, cat: document.getElementById('st-cat').value.trim(), qtd: parseInt(document.getElementById('st-qtd').value)||0, min: parseInt(document.getElementById('st-min').value)||0, custo: parseFloat(document.getElementById('st-custo').value)||0, venda: parseFloat(document.getElementById('st-venda').value)||0 });
  } else {
    const p = stock.find(x => x.id === editId);
    Object.assign(p, { nome, cat: document.getElementById('st-cat').value.trim(), min: parseInt(document.getElementById('st-min').value)||0, custo: parseFloat(document.getElementById('st-custo').value)||0, venda: parseFloat(document.getElementById('st-venda').value)||0 });
  }
  LS.s(K.stock, stock);
  closeOV('ov-stock'); toast('Peça guardada!', 's'); renderStock();
}

function ajustStock(id) {
  if (!isAdmin()) { toast('Ação restrita ao administrador.', 'e'); return; }
  const stock = LS.g(K.stock)||[];
  const p = stock.find(x => x.id === id);
  const n = prompt(`Ajustar stock de "${p.nome}"\nAtual: ${p.qtd}\nNova quantidade:`, p.qtd);
  if (n === null) return;
  const v = parseInt(n);
  if (isNaN(v) || v < 0) { toast('Valor inválido.', 'e'); return; }
  p.qtd = v; LS.s(K.stock, stock); toast('Stock ajustado!', 's'); renderStock();
}

function removeStock(id) {
  if (!isAdmin()) { toast('Ação restrita.', 'e'); return; }
  const os = LS.g(K.os)||[];
  const inUse = os.some(o => ['aberta','andamento'].includes(o.status) && o.pecas.some(p => p.id === id));
  if (inUse) { toast('Peça em uso em OS ativa.', 'e'); return; }
  confirmAction('Remover esta peça permanentemente?', () => {
    LS.s(K.stock, (LS.g(K.stock)||[]).filter(p => p.id !== id));
    toast('Peça removida.', 's'); renderStock();
  });
}

// ══════════════════════════════════════════════════════
// FATURAÇÃO
// ══════════════════════════════════════════════════════
function renderFat() {
  if (!canCreate()) { toast('Acesso restrito.', 'e'); navigateTo('dashboard'); return; }
  const fat = LS.g(K.fat)||[];
  const tb = document.getElementById('fat-tb');
  if (!fat.length) { tb.innerHTML = '<tr><td colspan="8"><div class="empty"><div class="ei">🧾</div><p>Sem faturas</p></div></td></tr>'; return; }
  tb.innerHTML = [...fat].sort((a,b) => b.id-a.id).map(f => `
    <tr>
      <td><strong>${f.num}</strong></td>
      <td>${f.data}</td>
      <td>${(LS.g(K.clients)||[]).find(c=>c.id===f.clienteId)?.nome||'—'}</td>
      <td><span class="vtag">🚗 ${f.mat}</span></td>
      <td><a href="#" onclick="viewOS(${f.osId});return false" style="color:var(--blue2)">#${String(f.osId).padStart(4,'0')}</a></td>
      <td><strong>Kz ${f.valor.toFixed(2).replace('.',',')}</strong></td>
      <td>${f.status==='paga'?'<span class="bdg paga">✅ Paga</span>':'<span class="bdg pendente">⏳ Pendente</span>'}</td>
      <td>${f.status==='pendente'?`<button class="btn btn-green btn-xs" onclick="markPago(${f.id})">✔ Paga</button>`:'—'}</td>
    </tr>
  `).join('');
}

function gerarFat(osId) {
  if (!canCreate()) { toast('Acesso restrito.', 'e'); return; }
  const os = LS.g(K.os)||[];
  const fat = LS.g(K.fat)||[];
  const cfg = LS.g(K.cfg)||{};
  const o = os.find(x => x.id === osId);
  if (!o || o.status !== 'concluida') { toast('OS não está concluída.', 'e'); return; }
  cfg.lastFat = (cfg.lastFat||0) + 1;
  const num = `FAT-${new Date().getFullYear()}-${String(cfg.lastFat).padStart(3,'0')}`;
  fat.push({ id: cfg.lastFat, num, osId, clienteId: o.clienteId, mat: o.mat, valor: o.total, data: new Date().toISOString().split('T')[0], status: 'pendente' });
  o.status = 'faturada'; o.fatId = cfg.lastFat;
  LS.s(K.fat, fat); LS.s(K.os, os); LS.s(K.cfg, cfg);
  toast(`Fatura ${num} gerada!`, 's');
  if (currentPage === 'os') renderOS();
  if (currentPage === 'fat') renderFat();
  if (currentPage === 'dashboard') renderDash();
}

function markPago(id) {
  const fat = LS.g(K.fat)||[];
  const f = fat.find(x => x.id === id);
  if (!f) return;
  f.status = 'paga'; LS.s(K.fat, fat);
  toast(`Fatura ${f.num} marcada como paga!`, 's'); renderFat();
}

// ══════════════════════════════════════════════════════
// HISTÓRICO
// ══════════════════════════════════════════════════════
function searchHist() {
  const q = document.getElementById('hist-q').value.trim().toUpperCase();
  if (!q) { toast('Digite uma matrícula.', 'w'); return; }
  const os = LS.g(K.os)||[];
  const clients = LS.g(K.clients)||[];
  const vehicles = LS.g(K.vehicles)||[];
  const results = os.filter(o => o.mat.toUpperCase().includes(q));
  const out = document.getElementById('hist-out');
  if (!results.length) { out.innerHTML = `<div class="sbox"><div class="empty"><div class="ei">🚗</div><p>Sem resultados para "${q}"</p></div></div>`; return; }
  const v = vehicles.find(x => x.mat.toUpperCase().includes(q));
  const c = v ? clients.find(x => x.id === v.clienteId) : null;
  const totalGasto = results.reduce((s,o)=>s+o.total,0);
  out.innerHTML = `
    ${v ? `<div class="sbox" style="margin-bottom:14px">
      <div class="sbox-head"><span class="sbox-title">🚗 Viatura: ${v.mat}</span></div>
      <div style="padding:14px 18px;display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:12px">
        <div><div style="font-size:11px;color:var(--text3);text-transform:uppercase;letter-spacing:.5px">Veículo</div><div style="font-weight:600">${v.marca} ${v.modelo} ${v.ano}</div></div>
        <div><div style="font-size:11px;color:var(--text3);text-transform:uppercase;letter-spacing:.5px">Cor</div><div style="font-weight:600">${v.cor}</div></div>
        <div><div style="font-size:11px;color:var(--text3);text-transform:uppercase;letter-spacing:.5px">Proprietário</div><div style="font-weight:600">${c?.nome||'—'}</div></div>
        <div><div style="font-size:11px;color:var(--text3);text-transform:uppercase;letter-spacing:.5px">Total Histórico</div><div style="font-weight:700;color:var(--accent)">${canCreate()?`Kz ${totalGasto.toFixed(2).replace('.',',')}`:'—'}</div></div>
      </div>
    </div>` : ''}
    <div class="sbox">
      <div class="sbox-head"><span class="sbox-title">📋 ${results.length} OS(s) encontrada(s)</span></div>
      <div class="tw"><table>
        <thead><tr><th>#OS</th><th>Entrada</th><th>Saída</th><th>Descrição</th><th>Status</th>${canCreate()?'<th>Total</th>':''}<th>Ação</th></tr></thead>
        <tbody>
          ${[...results].sort((a,b)=>b.id-a.id).map(o=>`<tr>
            <td><strong>#${String(o.id).padStart(4,'0')}</strong></td>
            <td>${o.entrada}</td>
            <td>${o.saida||'—'}</td>
            <td style="max-width:160px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${o.desc}</td>
            <td>${bStatus(o.status)}</td>
            ${canCreate()?`<td><strong>Kz ${o.total.toFixed(2).replace('.',',')}</strong></td>`:''}
            <td><button class="btn btn-ghost btn-xs" onclick="viewOS(${o.id})">👁 Ver</button></td>
          </tr>`).join('')}
        </tbody>
      </table></div>
    </div>
  `;
}

// ══════════════════════════════════════════════════════
// UTILIZADORES
// ══════════════════════════════════════════════════════
function renderUsers() {
  if (!isAdmin()) return;
  const users = LS.g(K.users)||[];
  document.getElementById('users-tb').innerHTML = users.map(u => `
    <tr>
      <td><div style="display:flex;align-items:center;gap:10px">
        <div class="av ${ROLE_CLASS[u.role]}" style="width:30px;height:30px;font-size:11px">${u.u.slice(0,2).toUpperCase()}</div>
        <strong>${u.u}</strong>
      </div></td>
      <td><span class="bdg ${ROLE_CLASS[u.role]}">${u.role==='admin'?'🔑 Admin':u.role==='rececionista'?'📋 Rececionista':'🔧 Mecânico'}</span></td>
      <td><span class="bdg ok">✅ Ativo</span></td>
    </tr>
  `).join('');
}

function openUserModal() {
  document.getElementById('nu-name').value='';
  document.getElementById('nu-pass').value='';
  document.getElementById('nu-role').value='mecanico';
  openOV('ov-user');
}

function saveUser() {
  const name = document.getElementById('nu-name').value.trim();
  const pass = document.getElementById('nu-pass').value;
  const role = document.getElementById('nu-role').value;
  if (!name||!pass) { toast('Preencha todos os campos.', 'e'); return; }
  const users = LS.g(K.users)||[];
  if (users.find(u=>u.u===name)) { toast('Utilizador já existe.', 'e'); return; }
  users.push({u:name,p:pass,role});
  LS.s(K.users,users);
  closeOV('ov-user'); toast(`Utilizador "${name}" criado!`, 's'); renderUsers();
}

// ══════════════════════════════════════════════════════
// GLOBAL SEARCH
// ══════════════════════════════════════════════════════
function gSearch() {
  const q = document.getElementById('gsearch').value.trim().toUpperCase();
  if (!q) return;
  navigateTo('hist');
  setTimeout(() => { document.getElementById('hist-q').value = q; searchHist(); }, 100);
  document.getElementById('gsearch').value = '';
}

// ══════════════════════════════════════════════════════
// UTILITIES
// ══════════════════════════════════════════════════════
function bStatus(s) {
  const m = { aberta:'🔵 Aberta', andamento:'🟠 Andamento', concluida:'🟢 Concluída', faturada:'🟣 Faturada', cancelada:'🔴 Cancelada' };
  return `<span class="bdg ${s}">${m[s]||s}</span>`;
}

function toast(msg, type='i') {
  const icons = { s:'✅', e:'❌', w:'⚠️', i:'ℹ️' };
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.innerHTML = `<span>${icons[type]}</span><span>${msg}</span>`;
  document.getElementById('tc').appendChild(el);
  setTimeout(() => { el.style.opacity='0'; el.style.transform='translateX(110%)'; el.style.transition='.3s ease'; setTimeout(()=>el.remove(),300); }, 3500);
}

function openOV(id) { document.getElementById(id).classList.add('on'); }
function closeOV(id) { document.getElementById(id).classList.remove('on'); }
function closeOVIf(e, id) { if (e.target.id === id) closeOV(id); }

let _cAct = null;
function confirmAction(msg, cb) {
  document.getElementById('confirm-msg').textContent = msg;
  _cAct = cb;
  document.getElementById('confirm-ok').onclick = () => { closeOV('ov-confirm'); if(_cAct)_cAct(); _cAct=null; };
  openOV('ov-confirm');
}

function openSB() { document.getElementById('sidebar').classList.add('open'); document.getElementById('sb-ov').classList.add('on'); }
function closeSB() { document.getElementById('sidebar').classList.remove('open'); document.getElementById('sb-ov').classList.remove('on'); }

// ══════════════════════════════════════════════════════
// BOOT
// ══════════════════════════════════════════════════════
initData();
const saved = LS.g(K.active);
if (saved?.u) { CU = saved; startApp(); }
else document.getElementById('login-screen').style.display = 'flex';