/* ASU Investor v2 — demo logic
   Datos comerciales FICTICIOS para demostración. */

const FALLBACK_RATE = 7850; // USD -> PYG simulado
let rate = FALLBACK_RATE;
let rateLive = false;
let lang = 'es';

/* ---------- CONFIGURACIÓN DE COBROS ----------
   Cuando tengas tu cuenta de MercadoPago/PayPal, pegá acá los links.
   Con los links vacíos, todo sigue 100% gratis y no se muestra nada. */
const PAY = {
  advisorUrl: '',          // link de pago del sello "Verificado" para asesores
  advisorPrice: 'USD 10',
  featuredUrl: '',         // link de pago para destacar fichas
  featuredPrice: 'USD 5 / semana'
};

const TYPE_LABEL = {
  es: { office: 'Oficinas', residential: 'Residencial', retail: 'Comercial', mixed: 'Mixto', industrial: 'Industrial / logística' },
  en: { office: 'Offices', residential: 'Residential', retail: 'Retail', mixed: 'Mixed use', industrial: 'Industrial / logistics' }
};
const STATUS_LABEL = {
  es: { disponible: 'Disponible', reservado: 'Reservado', vendido: 'Vendido' },
  en: { disponible: 'Available', reservado: 'Reserved', vendido: 'Sold' }
};

const properties = [
  {
    id: 'ASU-001', name: 'Torres del River Park', district: 'Costa del Río',
    address: 'Costa del Río, Asunción', coords: '-25.2905,-57.6240',
    year: 2021, price: 385000, area: 1450, rooms: 3, floors: 18, units: 42,
    type: 'mixed', status: 'disponible', score: 88, googleId: 'DEMO-GOOGLE-001',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=80',
    desc: {
      es: 'Torre mixta de 18 pisos frente al río, con oficinas, departamentos y amenities: rooftop, gimnasio y coworking.',
      en: '18-floor mixed riverfront tower with offices, apartments and amenities: rooftop, gym and coworking.'
    }
  },
  {
    id: 'ASU-002', name: 'Mariscal López Corporate', district: 'Mariscal López',
    address: 'Av. Mariscal López 2850, Asunción', coords: '-25.3000,-57.5850',
    year: 2019, price: 520000, area: 2200, rooms: 4, floors: 14, units: 0,
    type: 'office', status: 'disponible', score: 84, googleId: 'DEMO-GOOGLE-002',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=80',
    desc: {
      es: 'Edificio corporativo AAA sobre la Av. Mariscal López: estacionamiento medido, fibra redundante y seguridad 24/7.',
      en: 'AAA corporate building on Mariscal López Ave.: metered parking, redundant fiber and 24/7 security.'
    }
  },
  {
    id: 'ASU-003', name: 'Residencial Los Cedrales', district: 'Barrio Jockey',
    address: 'Calle Los Cedrales 1230, Barrio Jockey', coords: '-25.3090,-57.5990',
    year: 2017, price: 165000, area: 980, rooms: 2, floors: 8, units: 24,
    type: 'residential', status: 'disponible', score: 76, googleId: 'DEMO-GOOGLE-003',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1000&q=80',
    desc: {
      es: 'Conjunto residencial de 24 unidades con pileta, parrilla y dos cocheras por unidad en Barrio Jockey.',
      en: '24-unit residential complex with pool, barbecue area and two parking spots per unit in Barrio Jockey.'
    }
  },
  {
    id: 'ASU-004', name: 'España Financial Center', district: 'Centro',
    address: 'Av. España 1420, Asunción', coords: '-25.2870,-57.6390',
    year: 2014, price: 295000, area: 1650, rooms: 3, floors: 11, units: 0,
    type: 'office', status: 'reservado', score: 71, googleId: 'DEMO-GOOGLE-004',
    image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1000&q=80',
    desc: {
      es: 'Planta offices en el corazón financiero de la Av. España, a pasos de bancos y transporte público.',
      en: 'Office floors in the financial heart of España Ave., steps from banks and public transport.'
    }
  },
  {
    id: 'ASU-005', name: 'Villa Morra Loft Apartments', district: 'Villa Morra',
    address: 'Calle Chile 1450, Villa Morra', coords: '-25.3040,-57.5760',
    year: 2022, price: 410000, area: 1200, rooms: 3, floors: 10, units: 18,
    type: 'residential', status: 'disponible', score: 90, googleId: 'DEMO-GOOGLE-005',
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1000&q=80',
    desc: {
      es: 'Lofts de diseño en Villa Morra: techos altos, domótica y a cuadras de la mejor vida nocturna y gastronómica.',
      en: 'Design lofts in Villa Morra: high ceilings, smart home and blocks from the best nightlife and dining.'
    }
  },
  {
    id: 'ASU-006', name: 'San Bernardino Plaza', district: 'San Bernardino',
    address: 'Ruta 2 Transchaco, San Bernardino', coords: '-25.3150,-57.5150',
    year: 2010, price: 98000, area: 2600, rooms: 1, floors: 3, units: 12,
    type: 'retail', status: 'disponible', score: 62, googleId: 'DEMO-GOOGLE-006',
    image: 'https://images.unsplash.com/photo-1555636222-cae831e670b3?auto=format&fit=crop&w=1000&q=80',
    desc: {
      es: 'Galería comercial de 12 locales sobre la Transchaco, con alto flujo vehicular y estacionamiento amplio.',
      en: '12-unit retail gallery on the Transchaco route, with heavy traffic flow and ample parking.'
    }
  },
  {
    id: 'ASU-007', name: 'Logistics Park Fernando', district: 'Fernando de la Mora',
    address: 'Ruta 3 Mariscal Francisco Solano López, FdLA', coords: '-25.3260,-57.5500',
    year: 2016, price: 240000, area: 4800, rooms: 0, floors: 1, units: 4,
    type: 'industrial', status: 'vendido', score: 58, googleId: 'DEMO-GOOGLE-007',
    image: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1000&q=80',
    desc: {
      es: 'Centro logístico de 4 galpones con muelles, oficinas anexas y acceso a ruta 2. Operación de ejemplo vendida.',
      en: 'Logistics hub with 4 warehouses, docks, on-site offices and Route 2 access. Sample sold operation.'
    }
  },
  {
    id: 'ASU-008', name: 'Historic Center Building', district: 'Centro Histórico',
    address: 'Calle Palma 567, Centro Histórico', coords: '-25.2820,-57.6350',
    year: 1936, price: 210000, area: 1350, rooms: 2, floors: 4, units: 8,
    type: 'mixed', status: 'disponible', score: 79, googleId: 'DEMO-GOOGLE-008',
    image: 'https://images.unsplash.com/photo-1520440229-6469a149ac59?auto=format&fit=crop&w=1000&q=80',
    desc: {
      es: 'Edificio modernista restaurado de 1936: fachada protegida, departamentos con balcón y locales en planta baja.',
      en: 'Restored 1936 modernist building: protected facade, balcony apartments and ground-floor shops.'
    }
  }
];

const banks = [
  { name: 'Banco Central del Paraguay (ref.)', buy: 7100, sell: 7200 },
  { name: 'Banco Itaú', buy: 7120, sell: 7190 },
  { name: 'BBVA Paraguay', buy: 7110, sell: 7200 },
  { name: 'Banco Nacional de Fomento', buy: 7130, sell: 7180 },
  { name: 'Banco Sudameris', buy: 7115, sell: 7195 }
];

/* ---------- helpers ---------- */
const $ = (sel) => document.querySelector(sel);
const fmtUSD = (n) => 'USD ' + n.toLocaleString(lang === 'es' ? 'es-PY' : 'en-US');
const fmtPYG = (n) => 'Gs ' + Math.round(n).toLocaleString('es-PY');

function t(es, en) { return lang === 'es' ? es : en; }

/* ---------- i18n ---------- */
function applyLang() {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-es]').forEach((el) => {
    const v = el.getAttribute('data-' + lang);
    if (v !== null) el.textContent = v;
  });
  document.querySelectorAll('[data-es-placeholder]').forEach((el) => {
    const v = el.getAttribute('data-' + lang + '-placeholder');
    if (v !== null) el.placeholder = v;
  });
  document.querySelectorAll('[data-es-alt]').forEach((el) => {
    const v = el.getAttribute('data-' + lang + '-alt');
    if (v !== null) el.alt = v;
  });
  $('#langToggle').textContent = lang === 'es' ? 'EN' : 'ES';
  renderAll();
  updateCommunityMore();
}

/* ---------- rate (live with fallback) ---------- */
async function fetchRate() {
  const note = $('#rateSourceNote');
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 6000);
    const res = await fetch('https://open.er-api.com/v6/latest/USD', { signal: ctrl.signal });
    clearTimeout(timer);
    const data = await res.json();
    if (data && data.rates && data.rates.PYG > 0) {
      rate = data.rates.PYG;
      rateLive = true;
    } else { throw new Error('no PYG'); }
  } catch {
    rateLive = false; // fallback simulado
  }
  renderRate();
  renderConverter();
  renderSales();
  renderGrid();
}

function renderRate() {
  const dot = document.querySelector('.status-dot');
  const pill = $('#ratePill');
  const text = $('#rateText');
  const note = $('#rateSourceNote');
  if (rateLive) {
    dot.classList.remove('offline');
    pill.textContent = t('EN VIVO', 'LIVE');
    text.textContent = t(
      'USD/PYG en vivo: ' + rate.toLocaleString('es-PY') + ' (open.er-api.com)',
      'Live USD/PYG: ' + rate.toLocaleString('en-US') + ' (open.er-api.com)');
    note.textContent = t('Cotización obtenida en vivo de open.er-api.com. Verificá antes de usar en producción.',
      'Rate fetched live from open.er-api.com. Verify before production use.');
  } else {
    dot.classList.add('offline');
    pill.textContent = t('SIMULADO', 'SIMULATED');
    text.textContent = t(
      'USD/PYG demo (sin conexión): ' + FALLBACK_RATE.toLocaleString('es-PY'),
      'Demo USD/PYG (offline): ' + FALLBACK_RATE.toLocaleString('en-US'));
    note.textContent = t('No se pudo obtener la cotización en vivo; se usa un valor simulado de referencia.',
      'Could not fetch the live rate; a simulated reference value is used.');
  }
}

/* ---------- renderers ---------- */
function currentList() {
  const q = $('#searchInput').value.trim().toLowerCase();
  const type = $('#typeFilter').value;
  const status = $('#statusFilter').value;
  let list = properties.filter((p) => {
    if (type !== 'all' && p.type !== type) return false;
    if (status !== 'all' && p.status !== status) return false;
    if (q) {
      const hay = (p.name + ' ' + p.district + ' ' + p.address + ' ' + p.id).toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
  const sort = $('#sortSelect').value;
  list.sort((a, b) => {
    if (sort === 'price-asc') return a.price - b.price;
    if (sort === 'price-desc') return b.price - a.price;
    if (sort === 'year-desc') return b.year - a.year;
    if (sort === 'area-desc') return b.area - a.area;
    return 0;
  });
  return list;
}

function renderGrid() {
  const list = currentList();
  const grid = $('#propertyGrid');
  $('#resultsCount').textContent = list.length === 1
    ? t('1 propiedad encontrada', '1 property found')
    : t(list.length + ' propiedades encontradas', list.length + ' properties found');
  if (!list.length) {
    grid.innerHTML = '<p class="empty-note">' + t('Sin resultados. Probá limpiar los filtros.', 'No results. Try clearing the filters.') + '</p>';
    return;
  }
  grid.innerHTML = list.map((p) => `
    <article class="property-card">
      <div class="photo">
        <img src="${p.image}" alt="${p.name}" loading="lazy">
        <span class="badge ${p.status}">${STATUS_LABEL[lang][p.status]}</span>
      </div>
      <div class="property-body">
        <h3>${p.name}</h3>
        <p class="property-meta">${p.district} · ${TYPE_LABEL[lang][p.type]} · ${p.year}</p>
        <p class="property-price">${fmtUSD(p.price)} <small>· ${fmtPYG(p.price * rate)}</small></p>
        <div class="property-facts">
          <span>📐 <b>${p.area.toLocaleString('es-PY')} m²</b></span>
          ${p.units ? `<span>🏢 <b>${p.units}</b> ${t('unid.', 'units')}</span>` : ''}
          <span>📍 <b>${p.id}</b></span>
        </div>
        <div class="property-actions">
          <button class="button btn-ghost" data-detail="${p.id}">${t('Ver ficha', 'View sheet')}</button>
          <button class="button btn-map" data-map="${p.id}">${t('Ver en el mapa', 'Show on map')}</button>
        </div>
      </div>
    </article>`).join('');
}

function renderMapDetails(p) {
  $('#mapDetails').innerHTML = p ? `
    <h3>${p.name}</h3>
    <p class="muted">${p.address}</p>
    <p class="muted">${TYPE_LABEL[lang][p.type]} · ${t('Año', 'Year')} ${p.year} · ${p.area.toLocaleString('es-PY')} m²</p>
    <p class="property-price">${fmtUSD(p.price)}</p>
    <p class="muted">${t('ID Google (demo):', 'Google ID (demo):')} ${p.googleId}</p>
    <a class="text-link" target="_blank" rel="noopener"
       href="https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(p.address + ', Asuncion, Paraguay')}">${t('Cómo llegar →', 'Directions →')}</a>
  ` : `<h3>${t('Seleccioná una propiedad', 'Select a property')}</h3>
      <p class="muted">${t('Tocá “Ver en el mapa” en una tarjeta para actualizar.', 'Tap “Show on map” on a card to update.')}</p>`;
}

function showOnMap(id) {
  const p = properties.find((x) => x.id === id);
  if (!p) return;
  $('#mapFrame').src = `https://www.google.com/maps?q=${p.coords}&z=16&output=embed`;
  renderMapDetails(p);
  $('#mapa').scrollIntoView({ behavior: 'smooth' });
}

function openModal(id) {
  const p = properties.find((x) => x.id === id);
  if (!p) return;
  $('#modalContent').innerHTML = `
    <img class="modal-hero" src="${p.image}" alt="${p.name}">
    <div class="modal-body">
      <span class="badge ${p.status}" style="position:static;width:max-content">${STATUS_LABEL[lang][p.status]}</span>
      <h2 id="modalTitle">${p.name}</h2>
      <p class="property-meta">${p.address} · ${p.district}</p>
      <p class="modal-price">${fmtUSD(p.price)} <small style="font-size:.85rem;color:var(--muted)">≈ ${fmtPYG(p.price * rate)}</small></p>
      <div class="modal-facts">
        <div><b>${p.year}</b><span>${t('Año de construcción', 'Year built')}</span></div>
        <div><b>${p.area.toLocaleString('es-PY')} m²</b><span>${t('Superficie total', 'Total area')}</span></div>
        <div><b>${p.floors}</b><span>${t('Pisos', 'Floors')}</span></div>
        ${p.units ? `<div><b>${p.units}</b><span>${t('Unidades', 'Units')}</span></div>` : ''}
        <div><b>${p.score}/100</b><span>${t('Índice demo', 'Demo score')}</span></div>
        <div><b>${p.id}</b><span>${t('ID interno', 'Internal ID')}</span></div>
      </div>
      <p>${p.desc[lang]}</p>
      <div class="modal-actions">
        <button class="button button-primary" data-map="${p.id}">${t('Ver en el mapa', 'Show on map')}</button>
        <button class="button btn-ghost" data-inquire="${p.id}">${t('Consultar por esta propiedad', 'Inquire about this property')}</button>
      </div>
      <p class="modal-note">${t('Foto de referencia (Unsplash). Datos ficticios de demostración.', 'Reference photo (Unsplash). Fictitious demo data.')}</p>
    </div>`;
  $('#modal').hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  $('#modal').hidden = true;
  document.body.style.overflow = '';
}

function renderConverter() {
  const amount = parseFloat($('#usdAmount').value) || 0;
  $('#conversionResult').innerHTML = fmtPYG(amount * rate) +
    `<small>${t('Con tasa', 'At rate')} ${rate.toLocaleString('es-PY')} ${rateLive ? t('(en vivo)', '(live)') : t('(simulada)', '(simulated)')}</small>`;
}

function renderBanks() {
  $('#bankTable').innerHTML = banks.map((b) =>
    `<tr><td>${b.name}</td><td class="num">${b.buy.toLocaleString('es-PY')}</td><td class="num">${b.sell.toLocaleString('es-PY')}</td></tr>`).join('');
}

function renderSales() {
  $('#salesTable').innerHTML = properties.map((p) => `
    <tr>
      <td>${p.name}</td>
      <td>${p.district}</td>
      <td><span class="badge ${p.status}" style="position:static">${STATUS_LABEL[lang][p.status]}</span></td>
      <td class="num">${fmtUSD(p.price)}</td>
      <td class="num">${fmtPYG(p.price * rate)}</td>
      <td class="num">${p.score}</td>
    </tr>`).join('');
}

function renderFormOptions() {
  const sel = $('#formPropertySelect');
  const current = sel.value;
  sel.innerHTML = `<option value="">${t('Sin preferencia', 'No preference')}</option>` +
    properties.map((p) => `<option value="${p.id}">${p.name} (${p.id})</option>`).join('');
  sel.value = current;
}

function renderStats() {
  const min = Math.min(...properties.map((p) => p.price));
  $('#statMinPrice').textContent = 'USD ' + min.toLocaleString('es-PY');
}

function renderAll() {
  renderRate();
  renderGrid();
  renderConverter();
  renderBanks();
  renderSales();
  renderFormOptions();
  renderStats();
  renderAdvisors();
  const details = $('#mapDetails');
  if (details && !details.querySelector('h3')) renderMapDetails(null);
}

/* ---------- publicar gratis (backend gratuito anónimo: textdb.online) ----------
   Sin cuentas ni correos del dueño del sitio. Clave de índice fija y aleatoria.
   Límites del servicio: 500 escrituras/IP/día, 200k caracteres por registro,
   borrado a los 30 días sin visitas. Solo para demo. */
const IDX_KEY = 'asuInvIdxX9k2Qp7Lm4Zt8Wq1';
const DB_WRITE = 'https://textdb.online/update';
const DB_READ = 'https://textdb.online/';
const MAX_COMMUNITY = 300;  /* máximo de fichas activas en el índice */
const PAGE_SIZE = 12;       /* fichas por página en la grilla ("Ver más") */

function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function randKey(prefix) {
  const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let s = '';
  const rnd = new Uint32Array(18);
  crypto.getRandomValues(rnd);
  for (const n of rnd) s += chars[n % chars.length];
  return prefix + s;
}

async function dbRead(key) {
  const res = await fetch(DB_READ + key, { cache: 'no-store' });
  const text = await res.text();
  if (!text) return null;
  try { return JSON.parse(text); } catch { return null; }
}

async function dbWrite(key, value) {
  const body = new URLSearchParams({ key, value });
  const res = await fetch(DB_WRITE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: body.toString()
  });
  const data = await res.json().catch(() => null);
  if (!data || data.status !== 1) throw new Error((data && data.error) || 'write failed');
  return data;
}

/* Comprime una imagen a JPEG base64 (máx ~maxPx px, calidad q) */
function compressImage(file, maxPx = 800, q = 0.55) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      URL.revokeObjectURL(url);
      const scale = Math.min(1, maxPx / Math.max(img.width, img.height));
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(img.width * scale));
      canvas.height = Math.max(1, Math.round(img.height * scale));
      canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
      resolve(canvas.toDataURL('image/jpeg', q));
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('image load failed')); };
    img.src = url;
  });
}

async function readCompressedPhotos(fileList) {
  const files = Array.from(fileList || []).slice(0, 3);
  const out = [];
  for (const f of files) {
    if (!f.type.startsWith('image/')) continue;
    try {
      let data = await compressImage(f);
      // si quedó muy grande, reintentar más comprimida
      if (data.length > 70000) data = await compressImage(f, 560, 0.45);
      out.push(data);
    } catch { /* saltar imagen invalida */ }
    if (out.join('').length > 130000) break; // margen seguro bajo el límite de 200k del registro
  }
  return out;
}

const KIND_LABEL = {
  es: { departamento: 'Departamento', casa: 'Casa', terreno: 'Terreno', edificio: 'Edificio', local: 'Local comercial', quinta: 'Quinta / chacra', otro: 'Otro' },
  en: { departamento: 'Apartment', casa: 'House', terreno: 'Land', edificio: 'Building', local: 'Commercial space', quinta: 'Country house / farm', otro: 'Other' }
};

let communityIndex = [];   /* claves del índice, más nuevas primero */
let communityShown = 0;    /* cuántas entradas ya renderizamos */

function communityCardHTML(L) {
  const photo = (L.photos && L.photos[0]) || '';
  const price = L.price ? fmtUSD(L.price) + (L.price * rate ? ` <small>· ${fmtPYG(L.price * rate)}</small>` : '') : t('Consultar', 'Inquire');
  const contact = [];
  if (L.phone) contact.push(`<a class="button btn-ghost" href="tel:${esc(L.phone)}">📞 ${t('Llamar', 'Call')}</a>`);
  if (L.email) contact.push(`<a class="button btn-ghost" href="mailto:${esc(L.email)}?subject=${encodeURIComponent('Consulta: ' + L.title)}">✉️ ${t('Correo', 'Email')}</a>`);
  if (L.video) contact.push(`<a class="button btn-ghost" href="${esc(L.video)}" target="_blank" rel="noopener">🎬 ${t('Video', 'Video')}</a>`);
  contact.push(`<a class="button btn-map" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(L.address + ', Asuncion, Paraguay')}">📍 ${t('Mapa', 'Map')}</a>`);
  const date = L.ts ? new Date(L.ts).toLocaleDateString(lang === 'es' ? 'es-PY' : 'en-US') : '';
  return `
  <article class="property-card community-card">
    <div class="photo">
      ${photo ? `<img src="${photo}" alt="${esc(L.title)}" loading="lazy">` : `<div class="photo-placeholder">🏠</div>`}
      <span class="badge disponible" style="top:auto;bottom:10px;left:10px">${KIND_LABEL[lang][L.kind] || esc(L.kind)}</span>
      ${L.featured ? `<span class="badge destacado">★ ${t('Destacada', 'Featured')}</span>` : ''}
    </div>
    <div class="property-body">
      <h3>${esc(L.title)}</h3>
      <p class="property-meta">${esc(L.address)}${date ? ' · ' + date : ''}</p>
      <p class="property-price">${price}</p>
      ${L.desc ? `<p class="muted community-desc">${esc(L.desc)}</p>` : ''}
      <p class="property-meta">${t('Publicado por', 'Listed by')} ${esc(L.owner)}</p>
      <div class="property-actions">${contact.join('')}</div>
    </div>
  </article>`;
}

function updateCommunityMore() {
  const btn = $('#communityMore');
  if (!btn) return;
  const left = Math.max(0, communityIndex.length - communityShown);
  btn.hidden = left === 0;
  btn.textContent = t(`Ver más (${left} restante${left === 1 ? '' : 's'})`, `Show more (${left} left)`);
}

async function renderCommunityPage() {
  const grid = $('#communityGrid');
  const next = communityIndex.slice(communityShown, communityShown + PAGE_SIZE);
  const items = await Promise.all(next.map(async (entry) => {
    try { return await dbRead(entry.k); } catch { return null; }
  }));
  communityShown += next.length;
  const list = items.filter(Boolean);
  if (!list.length && communityShown >= communityIndex.length) {
    grid.innerHTML = `<p class="empty-note">${t('No hay publicaciones disponibles.', 'No listings available.')}</p>`;
  } else if (list.length) {
    grid.insertAdjacentHTML('beforeend', list.map(communityCardHTML).join(''));
  }
  updateCommunityMore();
}

async function loadCommunity() {
  const grid = $('#communityGrid');
  if (!grid) return;
  communityShown = 0;
  grid.innerHTML = `<p class="empty-note">${t('Cargando publicaciones…', 'Loading listings…')}</p>`;
  try {
    const index = (await dbRead(IDX_KEY)) || [];
    communityIndex = (Array.isArray(index) ? index.filter((e) => e && e.k) : []).slice().reverse(); /* más nuevas primero */
    communityIndex.sort((a, b) => (b.f ? 1 : 0) - (a.f ? 1 : 0)); /* destacadas primero (orden estable) */
    if (!communityIndex.length) {
      grid.innerHTML = `<p class="empty-note">${t('Todavía no hay publicaciones. ¡Sé el primero en publicar gratis!', 'No listings yet. Be the first to list for free!')}</p>`;
      updateCommunityMore();
      return;
    }
    grid.innerHTML = '';
    await renderCommunityPage();
  } catch {
    grid.innerHTML = `<p class="empty-note">${t('No se pudieron cargar las publicaciones (servicio demo no disponible).', 'Could not load listings (demo service unavailable).')}</p>`;
    updateCommunityMore();
  }
}

async function submitListing(form) {
  const fd = new FormData(form);
  const photos = await readCompressedPhotos(fd.get('photos'));
  const listing = {
    k: null,
    ts: Date.now(),
    owner: String(fd.get('owner') || '').slice(0, 80),
    phone: String(fd.get('phone') || '').slice(0, 30),
    email: String(fd.get('email') || '').slice(0, 120),
    kind: String(fd.get('kind') || 'otro'),
    title: String(fd.get('title') || '').slice(0, 90),
    price: Math.max(0, parseInt(fd.get('price'), 10) || 0),
    address: String(fd.get('address') || '').slice(0, 160),
    desc: String(fd.get('desc') || '').slice(0, 600),
    video: /^https?:\/\//.test(fd.get('video') || '') ? String(fd.get('video')).slice(0, 300) : '',
    photos
  };
  const key = randKey('asuInvL');
  listing.k = key;
  await dbWrite(key, JSON.stringify(listing));
  // actualizar índice (lectura-escritura; suficiente para demo de bajo tráfico)
  let index = [];
  try { index = (await dbRead(IDX_KEY)) || []; } catch { index = []; }
  if (!Array.isArray(index)) index = [];
  index = index.filter((e) => e && e.k).slice(-(MAX_COMMUNITY - 1));
  index.push({ k: key, ts: listing.ts });
  await dbWrite(IDX_KEY, JSON.stringify(index));
  return listing;
}

/* ---------- asesores registrados (gratis por lanzamiento) ----------
   Mismo backend anónimo textdb.online que las publicaciones.
   El cobro por inscripción se habilitará más adelante. */
const ADV_IDX_KEY = 'asuInvAdvIdxQ7mK2pV9xR4tW6';
const MAX_ADVISORS = 100;

let advisors = []; /* registros cargados, más nuevos primero */

function advisorCardHTML(A) {
  const contact = [];
  if (A.phone) contact.push(`<a class="button btn-ghost" href="tel:${esc(A.phone)}">📞 ${t('Llamar', 'Call')}</a>`);
  if (A.email) contact.push(`<a class="button btn-ghost" href="mailto:${esc(A.email)}?subject=${encodeURIComponent('Consulta para ' + A.name)}">✉️ ${t('Correo', 'Email')}</a>`);
  return `
  <article class="property-card advisor-card">
    <div class="photo advisor-photo">
      ${A.photo ? `<img src="${A.photo}" alt="${esc(A.name)}" loading="lazy">` : `<div class="photo-placeholder">👤</div>`}
      ${A.verified ? `<span class="badge destacado">✓ ${t('Verificado', 'Verified')}</span>` : ''}
    </div>
    <div class="property-body">
      <h3>${esc(A.name)}</h3>
      ${A.agency ? `<p class="property-meta">${esc(A.agency)}</p>` : ''}
      <p class="property-facts">
        ${A.license ? `<span>🪪 <b>${esc(A.license)}</b></span>` : ''}
        ${A.zone ? `<span>📍 <b>${esc(A.zone)}</b></span>` : ''}
      </p>
      ${A.desc ? `<p class="muted community-desc">${esc(A.desc)}</p>` : ''}
      <div class="property-actions">${contact.join('') || `<span class="muted">${t('Sin contacto público', 'No public contact')}</span>`}</div>
    </div>
  </article>`;
}

function renderAdvisors() {
  const grid = $('#advisorGrid');
  if (!grid) return;
  if (!advisors.length) {
    grid.innerHTML = `<p class="empty-note">${t('Todavía no hay asesores registrados. ¡Sumate gratis!', 'No advisors registered yet. Join for free!')}</p>`;
    return;
  }
  grid.innerHTML = advisors.map(advisorCardHTML).join('');
}

async function loadAdvisors() {
  const grid = $('#advisorGrid');
  if (!grid) return;
  grid.innerHTML = `<p class="empty-note">${t('Cargando asesores…', 'Loading advisors…')}</p>`;
  try {
    const index = (await dbRead(ADV_IDX_KEY)) || [];
    const entries = (Array.isArray(index) ? index.filter((e) => e && e.k) : []).slice().reverse();
    const items = await Promise.all(entries.map(async (entry) => {
      try { return await dbRead(entry.k); } catch { return null; }
    }));
    advisors = items.filter(Boolean);
    renderAdvisors();
  } catch {
    grid.innerHTML = `<p class="empty-note">${t('No se pudieron cargar los asesores (servicio demo no disponible).', 'Could not load advisors (demo service unavailable).')}</p>`;
  }
}

async function submitAdvisor(form) {
  const fd = new FormData(form);
  let photo = '';
  const files = Array.from(fd.getAll('photo') || []).filter((f) => f && f.type && f.type.startsWith('image/'));
  if (files.length) {
    try {
      photo = await compressImage(files[0], 600, 0.5);
      if (photo.length > 70000) photo = await compressImage(files[0], 420, 0.42);
    } catch { photo = ''; }
  }
  const advisor = {
    k: null,
    ts: Date.now(),
    name: String(fd.get('name') || '').slice(0, 80),
    agency: String(fd.get('agency') || '').slice(0, 90),
    license: String(fd.get('license') || '').slice(0, 40),
    zone: String(fd.get('zone') || '').slice(0, 60),
    phone: String(fd.get('phone') || '').slice(0, 30),
    email: String(fd.get('email') || '').slice(0, 120),
    desc: String(fd.get('desc') || '').slice(0, 400),
    photo
  };
  const key = randKey('asuInvA');
  advisor.k = key;
  await dbWrite(key, JSON.stringify(advisor));
  let index = [];
  try { index = (await dbRead(ADV_IDX_KEY)) || []; } catch { index = []; }
  if (!Array.isArray(index)) index = [];
  index = index.filter((e) => e && e.k).slice(-(MAX_ADVISORS - 1));
  index.push({ k: key, ts: advisor.ts });
  await dbWrite(ADV_IDX_KEY, JSON.stringify(index));
  return advisor;
}

/* ---------- cobros: mostrar botones de pago solo si hay link configurado ---------- */
function applyPayConfig() {
  if (PAY.advisorUrl) {
    const w = $('#advPayWrap'); if (w) w.hidden = false;
    const b = $('#advPayBtn'); if (b) b.href = PAY.advisorUrl;
    const p = $('#advPayPrice'); if (p) p.textContent = PAY.advisorPrice;
  }
  if (PAY.featuredUrl) {
    const w = $('#featPayWrap'); if (w) w.hidden = false;
    const b = $('#featPayBtn'); if (b) b.href = PAY.featuredUrl;
    const p = $('#featPayPrice'); if (p) p.textContent = PAY.featuredPrice;
  }
}

/* ---------- herramienta privada del dueño (no aparece en el sitio) ----------
   Se usa DESPUÉS de confirmar el pago en el panel de MercadoPago/PayPal:
   • ?destacar=<clave>          → marca esa ficha como destacada (badge + orden arriba)
   • ?quitarDestacar=<clave>    → quita el destacado
   • ?verificarAsesor=<clave>   → pone el sello "Verificado" a un asesor
   Ejemplo: https://…github.io/asu-investor-demo/?destacar=asuInvLabc123 */
async function ownerAction() {
  const qs = new URLSearchParams(location.search);
  const featKey = qs.get('destacar');
  const unfKey = qs.get('quitarDestacar');
  const advKey = qs.get('verificarAsesor');
  if (!featKey && !unfKey && !advKey) return;
  try {
    if (featKey || unfKey) {
      const key = featKey || unfKey;
      const on = !!featKey;
      const L = await dbRead(key);
      if (!L) { alert('Ficha no encontrada: ' + key); return; }
      L.featured = on;
      await dbWrite(key, JSON.stringify(L));
      let index = (await dbRead(IDX_KEY)) || [];
      if (!Array.isArray(index)) index = [];
      const entry = index.find((x) => x && x.k === key);
      if (entry) {
        entry.f = on ? 1 : 0;
        await dbWrite(IDX_KEY, JSON.stringify(index));
      }
      alert(on ? '★ Ficha destacada: ' + key : 'Destacado quitado: ' + key);
    }
    if (advKey) {
      const A = await dbRead(advKey);
      if (!A) { alert('Asesor no encontrado: ' + advKey); return; }
      A.verified = true;
      await dbWrite(advKey, JSON.stringify(A));
      alert('✓ Asesor verificado: ' + (A.name || advKey));
    }
  } catch (e) {
    alert('Error: ' + e.message);
  }
}

/* ---------- events ---------- */
document.addEventListener('DOMContentLoaded', () => {
  $('#langToggle').addEventListener('click', () => { lang = lang === 'es' ? 'en' : 'es'; applyLang(); });
  ['searchInput', 'typeFilter', 'statusFilter', 'sortSelect'].forEach((id) => {
    $('#' + id).addEventListener('input', renderGrid);
    $('#' + id).addEventListener('change', renderGrid);
  });
  $('#resetFilter').addEventListener('click', () => {
    $('#searchInput').value = ''; $('#typeFilter').value = 'all';
    $('#statusFilter').value = 'all'; $('#sortSelect').value = 'price-asc';
    renderGrid();
  });
  $('#usdAmount').addEventListener('input', renderConverter);
  $('#rateRefresh').addEventListener('click', fetchRate);

  document.addEventListener('click', (e) => {
    const detail = e.target.closest('[data-detail]');
    const mapBtn = e.target.closest('[data-map]');
    const inquire = e.target.closest('[data-inquire]');
    const close = e.target.closest('[data-close]');
    if (detail) openModal(detail.dataset.detail);
    if (mapBtn) { closeModal(); showOnMap(mapBtn.dataset.map); }
    if (inquire) {
      const id = inquire.dataset.inquire;
      closeModal();
      $('#formPropertySelect').value = id;
      $('#inversionistas').scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => $('#investorForm').querySelector('input[name=name]').focus(), 600);
    }
    if (close) closeModal();
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

  $('#investorForm').addEventListener('submit', (e) => {
    e.preventDefault();
    $('#formMessage').textContent = t(
      '✓ Demo: tus datos fueron registrados localmente. En producción esto enviaría el formulario a un asesor.',
      '✓ Demo: your details were recorded locally. In production this would send the form to an advisor.');
    e.target.reset();
  });

  /* --- publicar gratis --- */
  const pubAddr = $('#pubAddress');
  let addrTimer = null;
  pubAddr.addEventListener('input', () => {
    clearTimeout(addrTimer);
    addrTimer = setTimeout(() => {
      const v = pubAddr.value.trim();
      $('#pubMap').src = 'https://www.google.com/maps?q=' +
        encodeURIComponent(v ? v + ', Asunción, Paraguay' : 'Asunción, Paraguay') + '&z=15&output=embed';
    }, 700);
  });

  const pubPhotos = $('#pubPhotos');
  pubPhotos.addEventListener('change', () => {
    const n = Math.min(pubPhotos.files.length, 3);
    $('#pubPhotoNote').textContent = n
      ? t(`${n} foto(s) seleccionada(s). Se comprimen automáticamente.`, `${n} photo(s) selected. They are auto-compressed.`)
      : '';
  });

  $('#publishForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = $('#pubSubmit');
    const msg = $('#pubMessage');
    btn.disabled = true;
    msg.textContent = t('Publicando…', 'Publishing…');
    try {
      await submitListing(e.target);
      msg.textContent = '✓ ' + t('¡Publicado! Tu ficha ya aparece abajo para todos.', '✓ Published! Your listing now appears below for everyone.');
      e.target.reset();
      $('#pubPhotoNote').textContent = '';
      $('#pubMap').src = 'https://www.google.com/maps?q=' + encodeURIComponent('Asunción, Paraguay') + '&z=12&output=embed';
      loadCommunity();
    } catch (err) {
      msg.textContent = '✗ ' + t('No se pudo publicar (servicio demo saturado o sin conexión). Probá de nuevo en unos minutos.',
        'Could not publish (demo service busy or offline). Try again in a few minutes.');
    } finally {
      btn.disabled = false;
    }
  });

  $('#communityRefresh').addEventListener('click', loadCommunity);
  $('#communityMore').addEventListener('click', renderCommunityPage);

  /* --- registrarse como asesor --- */
  const advPhoto = $('#advPhoto');
  advPhoto.addEventListener('change', () => {
    $('#advPhotoNote').textContent = advPhoto.files.length
      ? t('1 foto seleccionada. Se comprime automáticamente.', '1 photo selected. Auto-compressed.')
      : '';
  });

  $('#advForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = $('#advSubmit');
    const msg = $('#advMessage');
    btn.disabled = true;
    msg.textContent = t('Registrando…', 'Registering…');
    try {
      await submitAdvisor(e.target);
      msg.textContent = '✓ ' + t('¡Listo! Ya aparecés en el directorio de asesores.', '✓ Done! You now appear in the advisor directory.');
      e.target.reset();
      $('#advPhotoNote').textContent = '';
      loadAdvisors();
    } catch (err) {
      msg.textContent = '✗ ' + t('No se pudo registrar (servicio demo saturado o sin conexión). Probá de nuevo en unos minutos.',
        'Could not register (demo service busy or offline). Try again in a few minutes.');
    } finally {
      btn.disabled = false;
    }
  });

  /* Buscador del hero: sincroniza con el filtro de propiedades (patrón portal) */
  const heroForm = $('#heroSearchForm');
  if (heroForm) {
    heroForm.addEventListener('submit', (e) => {
      e.preventDefault();
      $('#searchInput').value = $('#heroSearchInput').value;
      renderGrid();
      $('#propiedades').scrollIntoView({ behavior: 'smooth' });
    });
  }

  /* Si el navegador del visitante está en inglés, arranca en EN (para extranjeros) */
  if (lang === 'es' && navigator.language && navigator.language.toLowerCase().startsWith('en')) {
    lang = 'en';
    applyLang();
  }

  applyPayConfig();
  renderAll();
  renderMapDetails(null);
  fetchRate();
  ownerAction().then(() => { loadCommunity(); loadAdvisors(); });
});