'use strict';

/* ============================================================
   NUB Cover Studio — Assignment & Lab Report Cover Maker
   Pure HTML/CSS/JS. Works on GitHub Pages (free hosting).
   ============================================================ */

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[c]));

const DOC_TYPES = [
  'Assignment', 'Lab Report', 'Project Report', 'Presentation',
  'Thesis Report', 'Internship Report', 'Seminar Report', 'Term Paper',
  'Case Study', 'Proposal', 'Viva / Practical', 'Field Report'
];

const THEMES = [
  { id: 'classic',   name: 'Standard Classic',    c1: '#1b2a6b', c2: '#0a8a4b' },
  { id: 'gradient',  name: 'Gradient Frame', c1: '#5b2ee5', c2: '#d63384' },
  { id: 'minimal',   name: 'Minimal Academic',   c1: '#22223a', c2: '#8a8aa3' },
  { id: 'emerald',   name: 'Emerald Frame',         c1: '#065f46', c2: '#0ea968' },
  { id: 'royal',     name: 'Royal Frame',    c1: '#4c1d95', c2: '#b45309' },
  { id: 'crimson',   name: 'Maroon Academic',c1: '#8f1220', c2: '#c98a1b' },
  { id: 'geometric', name: 'Blue Corner',  c1: '#0b4f8a', c2: '#00a6a6' },
  { id: 'serif',     name: 'Formal Serif',   c1: '#3d2c1e', c2: '#9a6b2f' },
  { id: 'teal',      name: 'Teal Lab',       c1: '#0f766e', c2: '#14b8a6' },
  { id: 'golden',    name: 'Golden Crest',   c1: '#92400e', c2: '#d97706' },
  { id: 'split',     name: 'Split Sidebar',  c1: '#1e3a8a', c2: '#38bdf8' },
  { id: 'bw',        name: 'B&W Ink-Saver',  c1: '#111111', c2: '#555555' },
  { id: 'modernblue',name: 'Modern Blue',    c1: '#1d4ed8', c2: '#38bdf8' },
  { id: 'geometric2',name: 'Geometric',      c1: '#0e7490', c2: '#f59e0b' },
  { id: 'academic',  name: 'Academic Serif', c1: '#44403c', c2: '#a16207' },
  { id: 'crimson2',  name: 'Crimson Maroon', c1: '#7f1d1d', c2: '#b91c1c' },
  { id: 'minimalclean',name:'Minimal Clean', c1: '#334155', c2: '#94a3b8' },
  { id: 'royalpurple',name:'Royal Purple',   c1: '#581c87', c2: '#c026d3' }
];

const ACCENTS = ['#1b2a6b', '#5b2ee5', '#0a8a4b', '#065f46', '#8f1220',
                 '#0b4f8a', '#d63384', '#b45309', '#111827', '#0f766e'];

const LOGOS = window.NUB_LOGOS || {
  emblem: 'assets/nub-logo.png',
  horizontal: 'assets/nub-logo-horizontal.png',
  banner: 'assets/nub-logo-banner.png'
};

const todayISO = () => {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
};

const SAMPLE = {
  docType: 'Assignment', theme: 'royal', accent: '', logoStyle: 'emblem',
  docNumber: '01',
  topic: 'Design and Analysis of Sorting Algorithms',
  courseTitle: 'Data Structures and Algorithms', courseCode: 'CSE 2101',
  university: 'Northern University Bangladesh',
  motto: 'Knowledge for Innovation and Change',
  department: 'Computer Science and Engineering',
  semester: '6th', section: 'A', batch: '',
  toName: 'Teacher Name', toDesignation: 'Lecturer',
  toDepartment: '', toUniversity: 'Northern University Bangladesh',
  mode: 'individual',
  byName: 'MD Naimul Islam', byId: 'CSE 22103000',
  groupName: 'Group 03',
  members: [
    { name: 'MD Naimul Islam', id: 'CSE 22103000' },
    { name: 'Member Two', id: 'CSE 22103001' },
    { name: 'Member Three', id: 'CSE 22103002' },
    { name: 'Member Four', id: 'CSE 22103003' }
  ],
  submissionDate: todayISO(), dateFormat: 'long',
  showMotto: true, showCourse: true, showBatch: true,
  coverFont: 'modern', headingColor: '', textColor: '', coverBg: '',
  logoSize: 100, showLogo: true, showFrame: true, customLogo: '', formStyle: 'auto'
};

const BLANK = {
  ...SAMPLE,
  docNumber: '', topic: '', courseTitle: '', courseCode: '',
  semester: '', section: '', batch: '',
  toName: '', toDesignation: 'Lecturer', toDepartment: '',
  byName: '', byId: '', groupName: '',
  members: [{ name: '', id: '' }, { name: '', id: '' }, { name: '', id: '' }],
  submissionDate: todayISO()
};

let state = loadState();
let zoom = null; // null = fit

function loadState() {
  try {
    const raw = localStorage.getItem('nub-cover-studio-v1');
    if (raw) {
      const s = { ...SAMPLE, ...JSON.parse(raw) };
      if (!Array.isArray(s.members) || !s.members.length) s.members = SAMPLE.members;
      return s;
    }
  } catch (e) { /* ignore */ }
  return structuredClone(SAMPLE);
}

function saveState() {
  try {
    localStorage.setItem('nub-cover-studio-v1', JSON.stringify(state));
    $('savedNote').textContent = 'Auto-saved in this browser';
  } catch (e) { /* storage unavailable */ }
}

/* ---------------- Build pickers ---------------- */
function buildChips() {
  $('docTypeChips').innerHTML = DOC_TYPES.map((t) =>
    `<button type="button" class="chip${t === state.docType ? ' active' : ''}" data-type="${esc(t)}">${esc(t)}</button>`
  ).join('');
  $('docTypeChips').querySelectorAll('.chip').forEach((b) =>
    b.addEventListener('click', () => { state.docType = b.dataset.type; syncAll(); }));
}

function buildTemplates() {
  $('templateGrid').innerHTML = THEMES.map((t) => `
    <button type="button" class="template-card${t.id === state.theme ? ' active' : ''}" data-theme="${t.id}"
      title="${esc(t.name)} — click to apply">
      <span class="mini" data-mini="${t.id}" style="--m1:${t.c1};--m2:${t.c2}">
        <img class="mini-logo" src="${LOGOS.emblem}" alt="">
        <span class="mini-uni">Northern University Bangladesh</span>
        <span class="mini-dept">Department of CSE</span>
        <span class="mini-doc">ASSIGNMENT</span>
        <span class="mini-no">Assignment No: 01</span>
        <span class="mini-topic">Assignment Topic Title</span>
        <span class="mini-course">Course: Data Structures</span>
        <span class="mini-cols">
          <span><b>Submitted To</b><i></i><i class="s"></i></span>
          <span><b>Submitted By</b><i></i><i class="s"></i></span>
        </span>
        <span class="mini-date">Date of Submission</span>
      </span>
      <span class="tname">${esc(t.name)}</span>
    </button>`).join('');
  $('templateGrid').querySelectorAll('.template-card').forEach((b) =>
    b.addEventListener('click', () => { state.theme = b.dataset.theme; state.accent = ''; syncAll(); }));
}

function buildSwatches() {
  if (!$('swatches')) return;
  $('swatches').innerHTML =
    `<button type="button" class="swatch none${!state.accent ? ' active' : ''}" data-accent="" title="Template colour">Auto</button>` +
    ACCENTS.map((c) =>
      `<button type="button" class="swatch${state.accent === c ? ' active' : ''}" data-accent="${c}" style="background:${c}" title="${c}"></button>`
    ).join('');
  $('swatches').querySelectorAll('.swatch').forEach((b) =>
    b.addEventListener('click', () => { state.accent = b.dataset.accent; syncAll(); }));
}

/* ---------------- Form <-> state ---------------- */
const TEXT_FIELDS = ['docNumber', 'topic', 'courseTitle', 'courseCode', 'university', 'motto',
  'department', 'semester', 'section', 'batch', 'toName', 'toDesignation', 'toDepartment',
  'toUniversity', 'byName', 'byId', 'groupName', 'submissionDate'];
const SELECT_FIELDS = ['logoStyle', 'dateFormat', 'coverFont', 'formStyle'];
const CHECK_FIELDS = ['showMotto', 'showCourse', 'showBatch', 'showLogo', 'showFrame'];

function fillForm() {
  TEXT_FIELDS.forEach((f) => { $(f).value = state[f] ?? ''; });
  SELECT_FIELDS.forEach((f) => { $(f).value = state[f]; });
  CHECK_FIELDS.forEach((f) => { $(f).checked = !!state[f]; });
  if ($('headingColor')) $('headingColor').value = state.headingColor || '#1b2a6b';
  if ($('textColor')) $('textColor').value = state.textColor || '#1a1a2e';
  if ($('accentColor')) $('accentColor').value = state.accent || '#0284c7';
  if ($('coverBg')) $('coverBg').value = state.coverBg || '#ffffff';
  $('logoSize').value = state.logoSize || 100;
  $('logoSizeVal').textContent = (state.logoSize || 100) + '%';
  renderMembers();
  updateModeUI();
}

function bindForm() {
  TEXT_FIELDS.forEach((f) => $(f).addEventListener('input', () => { state[f] = $(f).value; render(); saveState(); }));
  SELECT_FIELDS.forEach((f) => $(f).addEventListener('change', () => { state[f] = $(f).value; render(); saveState(); }));
  CHECK_FIELDS.forEach((f) => $(f).addEventListener('change', () => { state[f] = $(f).checked; render(); saveState(); }));
  $('modeToggle').querySelectorAll('button').forEach((b) =>
    b.addEventListener('click', () => { state.mode = b.dataset.mode; updateModeUI(); render(); saveState(); }));
  $('addMember').addEventListener('click', () => {
    if (state.members.length >= 10) { toast('Maximum 10 members ek page-e sundor kore dhore.'); return; }
    state.members.push({ name: '', id: '' });
    renderMembers(); render(); saveState();
  });

  // Customize: colours, logo size, custom logo upload
  const colorMap = { headingColor: 'headingColor', textColor: 'textColor', coverBg: 'coverBg', accentColor: 'accent' };
  Object.entries(colorMap).forEach(([inputId, key]) => {
    if (!$(inputId)) return;
    $(inputId).addEventListener('input', () => {
      state[key] = $(inputId).value;
      if (key === 'accent') buildSwatches();
      render(); saveState();
    });
  });
  document.querySelectorAll('[data-reset-color]').forEach((b) =>
    b.addEventListener('click', () => {
      const key = colorMap[b.dataset.resetColor];
      state[key] = '';
      fillForm(); buildSwatches(); render(); saveState();
    }));
  $('logoSize').addEventListener('input', () => {
    state.logoSize = +$('logoSize').value;
    $('logoSizeVal').textContent = state.logoSize + '%';
    render(); saveState();
  });
  $('logoUpload').addEventListener('change', () => {
    const file = $('logoUpload').files[0];
    if (!file) return;
    const img = new Image();
    img.onload = () => {
      const max = 700;
      const scale = Math.min(1, max / Math.max(img.width, img.height));
      const c = document.createElement('canvas');
      c.width = Math.round(img.width * scale);
      c.height = Math.round(img.height * scale);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      state.customLogo = c.toDataURL('image/png');
      URL.revokeObjectURL(img.src);
      render();
      try { saveState(); } catch (e) { /* large logo: session only */ }
      toast('Tomar logo bosano hoyeche.');
    };
    img.onerror = () => toast('Logo image ta pora jay ni.');
    img.src = URL.createObjectURL(file);
  });
  $('btnResetLogo').addEventListener('click', () => {
    state.customLogo = '';
    $('logoUpload').value = '';
    render(); saveState();
    toast('Northern University Bangladesh-er logo fire esheche.');
  });
}

function updateModeUI() {
  $('modeToggle').querySelectorAll('button').forEach((b) =>
    b.classList.toggle('active', b.dataset.mode === state.mode));
  $('individualFields').hidden = state.mode !== 'individual';
  $('groupFields').hidden = state.mode !== 'group';
}

function renderMembers() {
  $('memberList').innerHTML = state.members.map((m, i) => `
    <div class="member-row">
      <span class="mnum">${i + 1}</span>
      <label class="field"><span>Member Name</span>
        <input type="text" data-mi="${i}" data-mk="name" value="${esc(m.name)}" placeholder="Full name"></label>
      <label class="field"><span>Student ID</span>
        <input type="text" data-mi="${i}" data-mk="id" value="${esc(m.id)}" placeholder="Student ID"></label>
      <button type="button" class="member-del" data-del="${i}" title="Remove member" aria-label="Remove member ${i + 1}">×</button>
    </div>`).join('');
  $('memberList').querySelectorAll('input').forEach((inp) =>
    inp.addEventListener('input', () => {
      state.members[+inp.dataset.mi][inp.dataset.mk] = inp.value;
      render(); saveState();
    }));
  $('memberList').querySelectorAll('[data-del]').forEach((b) =>
    b.addEventListener('click', () => {
      if (state.members.length <= 1) { toast('Kom pokkhe 1 jon member lagbe.'); return; }
      state.members.splice(+b.dataset.del, 1);
      renderMembers(); render(); saveState();
    }));
}

/* ---------------- Render cover ---------------- */
function formatDate(iso, fmt) {
  if (!iso) return '—';
  const [y, m, d] = iso.split('-').map(Number);
  const date = new Date(y, (m || 1) - 1, d || 1);
  if (fmt === 'numeric') return `${String(d).padStart(2, '0')}/${String(m).padStart(2, '0')}/${y}`;
  if (fmt === 'short') return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}

const orDash = (v, fallback) => (v && String(v).trim()) ? String(v).trim() : fallback;

function render() {
  const cover = $('cover');
  cover.dataset.theme = state.theme;
  const FORM_BY_THEME = { classic: 'plain', gradient: 'card', minimal: 'divider',
    emerald: 'accent', royal: 'bar', crimson: 'accent', geometric: 'card', serif: 'centered',
    teal: 'card', golden: 'bar', split: 'accent', bw: 'plain',
    modernblue: 'card', geometric2: 'accent', academic: 'centered',
    crimson2: 'bar', minimalclean: 'divider', royalpurple: 'bar' };
  cover.dataset.form = (!state.formStyle || state.formStyle === 'auto')
    ? (FORM_BY_THEME[state.theme] || 'plain') : state.formStyle;
  cover.dataset.logo = state.logoStyle;
  if (state.accent) {
    cover.style.setProperty('--c1', state.accent);
  } else {
    cover.style.removeProperty('--c1');
  }
  cover.dataset.font = state.coverFont || 'modern';
  cover.style.removeProperty('--head');
  cover.style.removeProperty('--ink');
  cover.style.background = '';
  cover.style.setProperty('--logo-scale', (state.logoSize || 100) / 100);
  cover.classList.toggle('no-frame', !state.showFrame);
  document.querySelector('.logo-badge').style.display = state.showLogo ? '' : 'none';
  $('coverLogo').src = state.customLogo || LOGOS[state.logoStyle] || LOGOS.emblem;

  $('pUniversity').textContent = orDash(state.university, 'Northern University Bangladesh');
  $('pMotto').textContent = state.motto || '';
  $('pMotto').style.display = state.showMotto && state.motto ? '' : 'none';
  $('pDepartment').textContent = 'Department of ' + orDash(state.department, 'Computer Science and Engineering');

  $('docNumberLabel').textContent = state.docType + ' No.';
  $('pDocType').textContent = state.docType;
  $('pDocNo').textContent = state.docNumber
    ? `${state.docType} No: ${state.docNumber}` : state.docType;
  $('pDocNo').style.display = state.docNumber ? '' : 'none';
  $('pTopic').textContent = orDash(state.topic, 'Your topic / title will appear here');

  const showCourse = state.showCourse && (state.courseTitle || state.courseCode);
  $('courseTable').style.display = showCourse ? '' : 'none';
  $('rowCourseTitle').style.display = state.courseTitle ? '' : 'none';
  $('rowCourseCode').style.display = state.courseCode ? '' : 'none';
  $('pCourseTitle').textContent = state.courseTitle || '—';
  $('pCourseCode').textContent = state.courseCode || '—';

  // Submitted To
  $('pToName').textContent = orDash(state.toName, 'Teacher Name');
  $('rowToDesignation').style.display = state.toDesignation ? '' : 'none';
  $('pToDesignation').textContent = state.toDesignation || '—';
  $('pToDepartment').textContent = orDash(state.toDepartment, orDash(state.department, '—'));
  $('pToUniversity').textContent = orDash(state.toUniversity, orDash(state.university, '—'));

  // Submitted By
  const isGroup = state.mode === 'group';
  $('byCard').hidden = isGroup;
  $('groupCard').hidden = !isGroup;
  $('toCard').style.gridColumn = isGroup ? '1 / -1' : '';

  if (!isGroup) {
    $('pByName').textContent = orDash(state.byName, 'Student Name');
    $('pById').textContent = orDash(state.byId, '—');
    $('pByDepartment').textContent = orDash(state.department, '—');
    $('pBySemester').textContent = orDash(state.semester, '—');
    $('pBySection').textContent = orDash(state.section, '—');
    $('rowByBatch').style.display = state.showBatch && state.batch ? '' : 'none';
    $('pByBatch').textContent = state.batch || '—';
  } else {
    $('pGroupTitle').textContent = state.groupName
      ? `Submitted By — ${state.groupName}` : 'Submitted By — Group Members';
    const meta = [
      'Department of ' + orDash(state.department, '—'),
      state.semester ? `Semester: ${state.semester}` : '',
      state.section ? `Section: ${state.section}` : '',
      state.showBatch && state.batch ? `Batch: ${state.batch}` : ''
    ].filter(Boolean).join('   ·   ');
    $('pGroupMeta').textContent = meta;
    $('pMemberBody').innerHTML = state.members.map((m, i) => `
      <tr><td>${i + 1}</td><td>${esc(orDash(m.name, 'Member Name'))}</td><td>${esc(orDash(m.id, '—'))}</td></tr>
    `).join('');
  }

  $('pDate').textContent = formatDate(state.submissionDate, state.dateFormat);

  const longTopic = (state.topic || '').length > 90;
  cover.classList.toggle('group-mode', isGroup);
  cover.classList.toggle('compact', (isGroup && state.members.length > 4) || longTopic);
  fitCover();
  const idx = THEMES.findIndex((t) => t.id === state.theme);
  const lbl = $('layoutLabel');
  if (lbl && idx >= 0) lbl.textContent = `${idx + 1} / ${THEMES.length} · ${THEMES[idx].name}`;
}

/* Auto-fit: if content would push the submission date out of the frame
   (many group members, long topic/names, big logo), shrink in steps
   until everything fits inside the A4 page again. */
function fitCover() {
  const cover = $('cover');
  const people = $('coverPeople');
  const foot = document.querySelector('.cover-foot');
  const frame = document.querySelector('.cover-frame');
  cover.classList.remove('compact-2', 'compact-3');
  const overflow = () =>
    foot.offsetTop + foot.offsetHeight > frame.clientHeight - 18 ||
    people.offsetTop + people.offsetHeight > foot.offsetTop - 6;
  if (overflow()) cover.classList.add('compact-2');
  if (overflow()) cover.classList.add('compact-3');
}

function syncAll() {
  buildChips(); buildTemplates(); buildSwatches();
  render(); saveState();
}

/* ---------------- Preview scaling ---------------- */
function fitPreview() {
  const scroll = $('previewScroll');
  const stage = $('previewStage');
  const cover = $('cover');
  if (!scroll.clientWidth) { requestAnimationFrame(fitPreview); return; }
  const avail = Math.max(160, scroll.clientWidth - 24);
  // Fit by width AND height so the whole cover (incl. date) shows without scrolling
  const availH = Math.max(320, Math.min(window.innerHeight - 300, 900));
  const scale = zoom === null ? Math.min(1, avail / 794, availH / 1123) : zoom;
  cover.style.transform = `scale(${scale})`;
  stage.style.width = Math.floor(794 * scale) + 'px';
  stage.style.height = Math.floor(1123 * scale) + 'px';
  if (zoom === null) { scroll.scrollLeft = 0; scroll.scrollTop = 0; }
  $('zoomLabel').textContent = zoom === null ? 'Fit' : Math.round(scale * 100) + '%';
}

function cycleLayout(dir) {
  const idx = THEMES.findIndex((t) => t.id === state.theme);
  const next = THEMES[(idx + dir + THEMES.length) % THEMES.length];
  state.theme = next.id;
  state.accent = '';
  syncAll();
}

function bindZoom() {
  const cur = () => zoom === null
    ? Math.min(1, ($('previewScroll').clientWidth - 20) / 794) : zoom;
  $('zoomIn').addEventListener('click', () => { zoom = Math.min(1.6, cur() + 0.1); fitPreview(); });
  $('zoomOut').addEventListener('click', () => { zoom = Math.max(0.25, cur() - 0.1); fitPreview(); });
  $('zoomFit').addEventListener('click', () => { zoom = null; fitPreview(); });
  $('layoutNext').addEventListener('click', () => cycleLayout(1));
  $('layoutPrev').addEventListener('click', () => cycleLayout(-1));
  document.addEventListener('keydown', (e) => {
    if (/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) return;
    if (e.key === 'ArrowRight') cycleLayout(1);
    if (e.key === 'ArrowLeft') cycleLayout(-1);
  });
  window.addEventListener('resize', fitPreview);
  window.addEventListener('orientationchange', () => setTimeout(fitPreview, 150));
  if (window.ResizeObserver) new ResizeObserver(() => fitPreview()).observe($('previewScroll'));
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitPreview);
}

/* ---------------- Downloads ---------------- */
function fileBase() {
  const who = state.mode === 'group'
    ? (state.groupName || 'Group')
    : (state.byName || 'Student');
  const raw = `${state.docType}${state.docNumber ? '-' + state.docNumber : ''}-${who}`;
  return raw.replace(/[^\w\- ]+/g, '').trim().replace(/\s+/g, '-') || 'NUB-Cover';
}

function downloadBlob(blob, filename) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 400);
}

async function renderCanvas() {
  if (typeof html2canvas === 'undefined') throw new Error('html2canvas not loaded');
  const cover = $('cover');
  const prev = cover.style.transform;
  cover.style.transform = 'none';
  cover.classList.add('capturing');
  try {
    await document.fonts.ready;
    await Promise.all([...cover.querySelectorAll('img')].map((img) =>
      img.complete ? Promise.resolve() : new Promise((r) => { img.onload = img.onerror = r; })));
    return await html2canvas(cover, {
      scale: 2, useCORS: true, backgroundColor: '#ffffff', logging: false,
      width: 794, height: 1123, windowWidth: 1200
    });
  } finally {
    cover.style.transform = prev;
    cover.classList.remove('capturing');
    fitPreview();
  }
}

async function downloadPDF(btn) {
  setBusy(btn, true);
  try {
    if (typeof window.jspdf === 'undefined') throw new Error('jsPDF not loaded');
    const canvas = await renderCanvas();
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF({ unit: 'mm', format: 'a4', orientation: 'portrait' });
    pdf.setProperties({ title: fileBase(), creator: 'NUB Cover Studio' });
    pdf.addImage(canvas.toDataURL('image/jpeg', 0.95), 'JPEG', 0, 0, 210, 297);
    pdf.save(fileBase() + '.pdf');
    toast('PDF download hoyeche.');
  } catch (e) {
    toast('PDF banano jay ni (' + (e.message || 'error') + ') — Print theke "Save as PDF" koro.');
    window.print();
  } finally { setBusy(btn, false); }
}

async function downloadPNG(btn) {
  setBusy(btn, true);
  try {
    const canvas = await renderCanvas();
    canvas.toBlob((b) => { downloadBlob(b, fileBase() + '.png'); toast('PNG download hoyeche.'); }, 'image/png');
  } catch (e) {
    toast('PNG banano jay ni. Internet connection check koro.');
  } finally { setBusy(btn, false); }
}

async function logoDataURL() {
  if (state.customLogo) return state.customLogo;
  const embedded = LOGOS[state.logoStyle] || LOGOS.emblem;
  if (embedded.startsWith('data:')) return embedded;
  try {
    const res = await fetch(LOGOS[state.logoStyle] || LOGOS.emblem);
    const blob = await res.blob();
    return await new Promise((resolve, reject) => {
      const r = new FileReader();
      r.onload = () => resolve(r.result);
      r.onerror = reject;
      r.readAsDataURL(blob);
    });
  } catch (e) {
    return new URL(LOGOS[state.logoStyle] || LOGOS.emblem, location.href).href;
  }
}

async function downloadDOC(btn) {
  setBusy(btn, true);
  try {
    const theme = THEMES.find((t) => t.id === state.theme) || THEMES[0];
    const c1 = theme.c1;
    const c2 = theme.c2;
    const logo = await logoDataURL();
    const dept = orDash(state.department, 'Computer Science and Engineering');
    const date = formatDate(state.submissionDate, state.dateFormat);

    const infoRows = (pairs) => pairs.filter(([, v]) => v).map(([k, v]) =>
      `<tr><td style="padding:3px 10px 3px 0;font-weight:bold;color:#444;white-space:nowrap">${esc(k)}</td><td style="padding:3px 0">${esc(v)}</td></tr>`
    ).join('');

    const toBlock = `
      <p style="color:#111111;font-weight:bold;letter-spacing:2px;font-size:11pt;margin:0 0 6px">SUBMITTED TO</p>
      <p style="font-size:16pt;font-weight:bold;color:#111111;margin:0 0 8px">${esc(orDash(state.toName, 'Teacher Name'))}</p>
      <table cellspacing="0" cellpadding="0" style="font-size:12pt">${infoRows([
        ['Designation', state.toDesignation],
        ['Department', orDash(state.toDepartment, dept)],
        ['University', orDash(state.toUniversity, state.university)]
      ])}</table>`;

    let byBlock;
    if (state.mode === 'group') {
      const rows = state.members.map((m, i) => `
        <tr>
          <td style="border:1px solid #bbb;padding:7px 12px">${i + 1}</td>
          <td style="border:1px solid #bbb;padding:7px 12px">${esc(orDash(m.name, 'Member Name'))}</td>
          <td style="border:1px solid #bbb;padding:7px 12px">${esc(orDash(m.id, '—'))}</td>
        </tr>`).join('');
      byBlock = `
        <p style="color:#111111;font-weight:bold;letter-spacing:2px;font-size:11pt;margin:0 0 6px">
          SUBMITTED BY${state.groupName ? ' — ' + esc(state.groupName.toUpperCase()) : ' — GROUP MEMBERS'}</p>
        <p style="font-size:12pt;font-weight:bold;color:#111111;margin:0 0 10px">
          Department of ${esc(dept)}${state.semester ? ' &nbsp;·&nbsp; Semester: ' + esc(state.semester) : ''}${state.section ? ' &nbsp;·&nbsp; Section: ' + esc(state.section) : ''}${state.showBatch && state.batch ? ' &nbsp;·&nbsp; Batch: ' + esc(state.batch) : ''}</p>
        <table cellspacing="0" cellpadding="0" style="width:100%;border-collapse:collapse;font-size:12pt">
          <tr>
            <th style="background:#111111;color:#fff;border:1px solid #111111;padding:8px 12px;text-align:left;width:50px">SL</th>
            <th style="background:#111111;color:#fff;border:1px solid #111111;padding:8px 12px;text-align:left">Student Name</th>
            <th style="background:#111111;color:#fff;border:1px solid #111111;padding:8px 12px;text-align:left;width:190px">Student ID</th>
          </tr>${rows}
        </table>`;
    } else {
      byBlock = `
        <p style="color:#111111;font-weight:bold;letter-spacing:2px;font-size:11pt;margin:0 0 6px">SUBMITTED BY</p>
        <p style="font-size:16pt;font-weight:bold;color:#111111;margin:0 0 8px">${esc(orDash(state.byName, 'Student Name'))}</p>
        <table cellspacing="0" cellpadding="0" style="font-size:12pt">${infoRows([
          ['Student ID', orDash(state.byId, '—')],
          ['Department', dept],
          ['Semester', orDash(state.semester, '—')],
          ['Section', orDash(state.section, '—')],
          ['Batch', state.showBatch ? state.batch : '']
        ])}</table>`;
    }

    const courseBlock = state.showCourse && (state.courseTitle || state.courseCode) ? `
      <table cellspacing="0" cellpadding="0" align="center" style="border-collapse:collapse;font-size:12.5pt;margin:6px auto 0">
        ${state.courseTitle ? `<tr><td style="border:1px solid #bbb;background:#f3f4f6;padding:8px 16px;font-weight:bold;color:#111111">Course Title</td><td style="border:1px solid #bbb;padding:8px 16px">${esc(state.courseTitle)}</td></tr>` : ''}
        ${state.courseCode ? `<tr><td style="border:1px solid #bbb;background:#f3f4f6;padding:8px 16px;font-weight:bold;color:#111111">Course Code</td><td style="border:1px solid #bbb;padding:8px 16px">${esc(state.courseCode)}</td></tr>` : ''}
      </table>` : '';

    const html = `<!DOCTYPE html>
<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word">
<head><meta charset="utf-8"><title>${esc(fileBase())}</title>
<!--[if gte mso 9]><xml><w:WordDocument><w:View>Print</w:View></w:WordDocument></xml><![endif]-->
<style>
  @page { size: A4; margin: 1.6cm; }
  body { font-family: ${state.coverFont === 'times' || state.coverFont === 'serif' ? 'Georgia, Times New Roman, serif' : 'Calibri, Arial, sans-serif'}; color:${state.textColor || '#1a1a2e'}; }
</style></head>
<body>
<div style="border:2.5px solid ${c1};padding:34px 44px 28px">
  <div style="text-align:center">
    <img src="${logo}" style="height:${state.logoStyle === 'emblem' ? 120 : 84}px">
    <h1 style="font-family:Georgia,serif;font-size:28pt;color:#1b2a6b;margin:12px 0 2px">${esc(orDash(state.university, 'Northern University Bangladesh'))}</h1>
    ${state.showMotto && state.motto ? `<p style="font-style:italic;color:#0a8a4b;font-size:12.5pt;margin:0">${esc(state.motto)}</p>` : ''}
    <p style="font-weight:bold;color:#111111;font-size:13.5pt;margin:14px 0 0">Department of ${esc(dept)}</p>
  </div>

  <div style="text-align:center;margin-top:34px">
    <p style="font-family:Georgia,serif;font-size:34pt;font-weight:bold;color:#111111;margin:0;text-transform:uppercase">${esc(state.docType)}</p>
    ${state.docNumber ? `<p style="font-size:14pt;font-weight:bold;color:#111111;margin:10px 0 0">${esc(state.docType)} No: ${esc(state.docNumber)}</p>` : ''}
    <p style="font-size:11pt;letter-spacing:3px;color:#555555;font-weight:bold;margin:26px 0 6px">TOPIC</p>
    <p style="font-size:18pt;font-weight:bold;margin:0 30px;line-height:1.4">${esc(orDash(state.topic, 'Your topic / title'))}</p>
    ${courseBlock}
  </div>

  <div style="margin-top:44px">${toBlock}</div>
  <div style="margin-top:34px">${byBlock}</div>

  <div style="text-align:center;margin-top:52px">
    <p style="border-top:2px solid ${c1};width:300px;margin:0 auto 12px"></p>
    <p style="font-size:13.5pt;margin:0">Date of Submission: <b style="color:#111111">${esc(date)}</b></p>
  </div>
</div>
</body></html>`;

    downloadBlob(new Blob(['\ufeff', html], { type: 'application/msword' }), fileBase() + '.doc');
    toast('DOC download hoyeche — Word-e khule edit korte parba.');
  } catch (e) {
    toast('DOC banano jay ni, abar try koro.');
  } finally { setBusy(btn, false); }
}

function setBusy(btn, busy) {
  if (!btn) return;
  btn.disabled = busy;
  if (busy) { btn.dataset.label = btn.innerHTML; btn.textContent = 'Banano hocche…'; }
  else if (btn.dataset.label) { btn.innerHTML = btn.dataset.label; }
}

/* ---------------- Misc UI ---------------- */
let toastTimer;
function toast(msg) {
  const t = $('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 3400);
}

function bindActions() {
  $('btnPdf').addEventListener('click', (e) => downloadPDF(e.currentTarget));
  $('btnPdfTop').addEventListener('click', (e) => downloadPDF(e.currentTarget));
  $('btnDoc').addEventListener('click', (e) => downloadDOC(e.currentTarget));
  $('btnPng').addEventListener('click', (e) => downloadPNG(e.currentTarget));
  $('btnPrint').addEventListener('click', () => window.print());

  const loadSample = () => {
    state = structuredClone(SAMPLE);
    state.submissionDate = todayISO();
    fillForm(); syncAll();
    toast('Sample data load hoyeche — ekhon nijer info bosao.');
  };
  $('btnSample').addEventListener('click', loadSample);
  $('btnSampleTop').addEventListener('click', loadSample);
  $('btnClear').addEventListener('click', () => {
    const keep = { docType: state.docType, theme: state.theme, logoStyle: state.logoStyle,
      coverFont: state.coverFont, headingColor: state.headingColor, textColor: state.textColor,
      coverBg: state.coverBg, logoSize: state.logoSize, showLogo: state.showLogo,
      showFrame: state.showFrame, customLogo: state.customLogo, accent: state.accent, formStyle: state.formStyle };
    state = { ...structuredClone(BLANK), ...keep, submissionDate: todayISO() };
    fillForm(); syncAll();
    toast('Sob clear — date ajker tai ache.');
  });

  // dark mode
  const savedTheme = localStorage.getItem('nub-cover-ui-theme');
  if (savedTheme === 'dark') document.body.classList.add('dark');
  $('themeToggle').addEventListener('click', () => {
    document.body.classList.toggle('dark');
    localStorage.setItem('nub-cover-ui-theme',
      document.body.classList.contains('dark') ? 'dark' : 'light');
  });

  // mobile tabs
  document.body.dataset.mobileTab = 'form';
  document.querySelectorAll('.mtab').forEach((b) =>
    b.addEventListener('click', () => {
      document.querySelectorAll('.mtab').forEach((x) => x.classList.toggle('active', x === b));
      document.body.dataset.mobileTab = b.dataset.tab;
      if (b.dataset.tab === 'preview') requestAnimationFrame(() => {
        fitPreview();
        $('previewScroll').scrollLeft = 0;
        $('previewScroll').scrollTop = 0;
      });
    }));
}

/* ---------------- Init ---------------- */
buildChips();
buildTemplates();
buildSwatches();
fillForm();
bindForm();
bindZoom();
bindActions();
render();
requestAnimationFrame(fitPreview);
window.addEventListener('load', fitPreview);
