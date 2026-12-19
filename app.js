'use strict';

// ===== 定数 =====

const TACHIE_KEYS = ['通常', '戦闘', '負傷', '真剣必殺', '内番', '軽装', '祝装'];
const TACHIE_TOTAL = TACHIE_KEYS.length;

const PRESET_NAMES = [
  '厚藤四郎', '秋田藤四郎', '信濃藤四郎', '前田藤四郎', '包丁藤四郎',
  '後藤藤四郎', '平野藤四郎', '乱藤四郎', '五虎退', '薬研藤四郎',
  '不動行光', '愛染国俊', '小夜左文字', '毛利藤四郎', '博多藤四郎', '日向正宗',
  '小狐丸', '太鼓鐘貞宗', '浦島虎徹', '地蔵行平', '鯰尾藤四郎', '骨喰藤四郎',
  '物吉貞宗', 'にっかり青江',
  '加州清光', '陸奥守吉行', '大和守安定', '蜂須賀虎徹', '長曽禰虎徹',
  '堀川国広', '和泉守兼定', '山姥切国広', '歌仙兼定', '肥前忠弘',
  '明石国行', '桑名江', '豊前江', '源清麿', '山姥切長義', '鳴狐', '村雲江',
  '石切丸', '燭台切光忠', '大倶利伽羅', '小竜景光', '山鳥毛',
  '長船光忠', '長船景光', '鶴丸国永', '一期一振', '三日月宗近', '鶯丸',
  '謙信景光', '宗三左文字', '江雪左文字', '小烏丸', 'へし切長谷部',
  '千子村正', '江', '太閤左文字',
  '蛍丸', '太郎太刀', '次郎太刀',
  '巴形薙刀', '千代金丸',
  '日本号', '御手杵', '蜻蛉切', '泛塵',
];

const TYPES = ['短刀', '脇差', '打刀', '太刀', '大太刀', '薙刀', '槍'];

const TYPE_STYLE = {
  '短刀':  { color: '#c03070', bg: 'rgba(192,48,112,0.09)',  border: 'rgba(192,48,112,0.4)' },
  '脇差':  { color: '#8030c8', bg: 'rgba(128,48,200,0.09)',  border: 'rgba(128,48,200,0.4)' },
  '打刀':  { color: '#1878c0', bg: 'rgba(24,120,192,0.09)',  border: 'rgba(24,120,192,0.4)' },
  '太刀':  { color: '#1a7a3a', bg: 'rgba(26,122,58,0.09)',   border: 'rgba(26,122,58,0.4)'  },
  '大太刀': { color: '#c87820', bg: 'rgba(200,120,32,0.09)', border: 'rgba(200,120,32,0.4)' },
  '薙刀':  { color: '#c05010', bg: 'rgba(192,80,16,0.09)',   border: 'rgba(192,80,16,0.4)'  },
  '槍':    { color: '#c82030', bg: 'rgba(200,32,48,0.09)',   border: 'rgba(200,32,48,0.4)'  },
};

// ===== ストレージ =====

function loadSwords() {
  try { return JSON.parse(localStorage.getItem('swords') || '[]'); }
  catch { return []; }
}
function saveSwords(list) { localStorage.setItem('swords', JSON.stringify(list)); }

function loadKaiso() {
  try { return JSON.parse(localStorage.getItem('kaiso') || '[]'); }
  catch { return []; }
}
function saveKaiso(list) { localStorage.setItem('kaiso', JSON.stringify(list)); }

function loadMissions() {
  try { return JSON.parse(localStorage.getItem('missions') || '[]'); }
  catch { return []; }
}
function saveMissions(list) { localStorage.setItem('missions', JSON.stringify(list)); }

function loadShugyo() {
  try { return JSON.parse(localStorage.getItem('shugyo') || '[]'); }
  catch { return []; }
}
function saveShugyo(list) { localStorage.setItem('shugyo', JSON.stringify(list)); }

function todayStr() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
}
function loadSanpo() {
  try {
    const data = JSON.parse(localStorage.getItem('sanpo') || 'null');
    if (data && data.date === todayStr()) return data;
  } catch {}
  return { count: 0, date: todayStr() };
}
function saveSanpo(data) { localStorage.setItem('sanpo', JSON.stringify(data)); }

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}
function emptyTachie() {
  const t = {};
  TACHIE_KEYS.forEach(k => t[k] = false);
  return t;
}

// ===== 状態 =====

let swords   = loadSwords();
let kaiso    = loadKaiso();
let missions = loadMissions();
let shugyo   = loadShugyo();
let sanpo    = loadSanpo();
let currentTab = 'swords';

// 刀剣用
let filterType    = 'all';
let searchQuery   = '';
let sortKey       = 'level-desc';
let showUnowned   = false;
let editingId     = null;
let selectedType  = '';
let selectedOwned = true;
let editingTachie = { initial: emptyTachie(), kiwame: emptyTachie() };

// 回想用
let kaisoFilter     = 'all';
let editingKaisoId  = null;
let kaisoFormSwords = [];

// 任務用
let missionFilter    = 'all';
let editingMissionId = null;

// 修行用
let editingShugyoId = null;

// ===== ユーティリティ =====

function formatTs(ts) {
  if (!ts) return null;
  const d = new Date(ts);
  return `${d.getMonth() + 1}/${d.getDate()} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}
function formatExp(n) { return (n || 0).toLocaleString('ja-JP'); }

function getDisplayName(sword) {
  const dups = swords.filter(s => s.name === sword.name);
  if (dups.length <= 1) return sword.name;
  const nums = ['①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧', '⑨', '⑩'];
  return sword.name + (nums[(sword.instance || 1) - 1] || ` (${sword.instance})`);
}
function tachieCount(obj) { return TACHIE_KEYS.filter(k => obj && obj[k]).length; }

function esc(str) {
  return String(str)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// ===== タブ切り替え =====

function switchTab(tab) {
  currentTab = tab;
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === tab);
  });
  document.getElementById('swordContent').style.display   = tab === 'swords'   ? '' : 'none';
  document.getElementById('kaisoContent').style.display   = tab === 'kaiso'    ? '' : 'none';
  document.getElementById('missionContent').style.display = tab === 'missions' ? '' : 'none';
  document.getElementById('shugyoContent').style.display  = tab === 'shugyo'   ? '' : 'none';
  document.getElementById('sanpoContent').style.display   = tab === 'sanpo'    ? '' : 'none';
  document.getElementById('addBtn').style.display = tab === 'sanpo' ? 'none' : '';
  if (tab === 'sanpo') renderSanpo();
  updateHeader();
}

function updateHeader() {
  const title = document.getElementById('headerTitle');
  const count = document.getElementById('totalCount');
  if (currentTab === 'swords') {
    title.textContent = '⚔ 刀剣管理帳';
    count.textContent = swords.filter(s => s.owned !== false).length + '振';
  } else if (currentTab === 'kaiso') {
    title.textContent = '💭 回想管理';
    const col = kaiso.filter(k => k.collected).length;
    count.textContent = col + '/' + kaiso.length + ' 回収';
  } else if (currentTab === 'missions') {
    title.textContent = '🗒 任務管理';
    const done = missions.filter(m => m.completed).length;
    count.textContent = done + '/' + missions.length + ' 達成';
  } else if (currentTab === 'shugyo') {
    title.textContent = '⛩ 修行管理';
    count.textContent = shugyo.length + '件 修行中';
  } else {
    title.textContent = '🐾 散歩';
    count.textContent = sanpo.count + '本';
  }
}

// ===== 刀剣: フィルタリング =====

function getFiltered() {
  let list = [...swords];
  if (!showUnowned) list = list.filter(s => s.owned !== false);
  if (filterType !== 'all') list = list.filter(s => s.type === filterType);
  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    list = list.filter(s => s.name.toLowerCase().includes(q));
  }
  list.sort((a, b) => {
    if (a.favorite && !b.favorite) return -1;
    if (!a.favorite && b.favorite) return 1;
    switch (sortKey) {
      case 'kiwame':
        if (a.kiwame && !b.kiwame) return -1;
        if (!a.kiwame && b.kiwame) return 1;
        return (b.level || 1) - (a.level || 1);
      case 'initial':
        if (!a.kiwame && b.kiwame) return -1;
        if (a.kiwame && !b.kiwame) return 1;
        return (b.level || 1) - (a.level || 1);
      case 'shugyo':
        if (a.shugyoCandidate && !b.shugyoCandidate) return -1;
        if (!a.shugyoCandidate && b.shugyoCandidate) return 1;
        return (b.level || 1) - (a.level || 1);
      case 'level-desc': return (b.level || 1) - (a.level || 1);
      case 'level-asc':  return (a.level || 1) - (b.level || 1);
      case 'added':      return (b.addedAt || 0) - (a.addedAt || 0);
      default:           return a.name.localeCompare(b.name, 'ja');
    }
  });
  return list;
}

// ===== 刀剣: 統計・レンダリング =====

function renderStats() {
  const bar = document.getElementById('statsBar');
  const owned = swords.filter(s => s.owned !== false);
  const chips = TYPES.map(t => {
    const n = owned.filter(s => s.type === t).length;
    if (n === 0) return '';
    const st = TYPE_STYLE[t] || {};
    return `<span class="stat-chip">
      <span class="stat-type" style="color:${st.color}">${t}</span>
      <span class="stat-num">${n}</span>
    </span>`;
  }).join('');
  bar.innerHTML = chips || '<span class="stat-chip"><span class="stat-type">所持なし</span></span>';
}

function renderSwords() {
  const list   = document.getElementById('swordList');
  const empty  = document.getElementById('emptyState');
  const count  = document.getElementById('resultCount');
  updateHeader();
  renderStats();

  const filtered = getFiltered();
  count.textContent = filtered.length + '振';

  if (filtered.length === 0) {
    list.style.display = 'none';
    empty.style.display = 'flex';
    return;
  }
  list.style.display = 'grid';
  empty.style.display = 'none';

  list.innerHTML = filtered.map(s => {
    const st      = TYPE_STYLE[s.type] || {};
    const owned   = s.owned !== false;
    const iCount  = tachieCount(s.tachie?.initial);
    const kCount  = tachieCount(s.tachie?.kiwame);
    const tsLevel = formatTs(s.levelUpdatedAt);
    const tsExp   = formatTs(s.expUpdatedAt);
    const showExp = s.exp > 0 || s.expUpdatedAt;

    return `
    <div class="sword-card${s.favorite ? ' is-favorite' : ''}${!owned ? ' is-unowned' : ''}${s.shugyoCandidate ? ' is-shugyo-card' : ''}"
      data-id="${s.id}" role="button" tabindex="0">
      <div class="card-top">
        <div class="card-badges">
          <span class="badge badge-type" style="background:${st.bg};color:${st.color};border:1px solid ${st.border}">${s.type}</span>
          ${s.kiwame ? '<span class="badge badge-kiwame">極</span>' : ''}
          ${s.shugyoCandidate ? '<span class="badge badge-shugyo">修行</span>' : ''}
        </div>
        ${s.favorite ? '<span class="badge-fav">⭐</span>' : ''}
      </div>
      <div class="card-name">${esc(getDisplayName(s))}${!owned ? '<span class="unowned-tag">未入手</span>' : ''}</div>
      <div class="card-level">Lv.<strong>${s.level || 1}</strong>${tsLevel ? `<span class="ts">${tsLevel}</span>` : ''}</div>
      ${showExp ? `<div class="card-exp">Exp <strong>${formatExp(s.exp)}</strong>${tsExp ? `<span class="ts">${tsExp}</span>` : ''}</div>` : ''}
      ${s.ranbuLevel != null ? `<div class="card-ranbu">乱舞 Lv.<strong>${s.ranbuLevel}</strong></div>` : ''}
      <div class="card-tachie">
        <span class="tachie-pill${iCount === TACHIE_TOTAL ? ' is-complete' : ''}">初 ${iCount}/${TACHIE_TOTAL}</span>
        ${s.kiwame ? `<span class="tachie-pill${kCount === TACHIE_TOTAL ? ' is-complete' : ''}">極 ${kCount}/${TACHIE_TOTAL}</span>` : ''}
      </div>
      ${s.note ? `<div class="card-note">${esc(s.note)}</div>` : ''}
    </div>`;
  }).join('');

  list.querySelectorAll('.sword-card').forEach(card => {
    card.addEventListener('click', () => openEdit(card.dataset.id));
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') openEdit(card.dataset.id);
    });
  });
}

// ===== 刀剣: 立ち絵ボタン =====

function buildTachieButtons() {
  ['Initial', 'Kiwame'].forEach(Group => {
    const container = document.getElementById('tachie' + Group);
    container.innerHTML = TACHIE_KEYS.map(k =>
      `<button type="button" class="tachie-btn" data-group="${Group.toLowerCase()}" data-key="${k}">${k}</button>`
    ).join('');
    container.querySelectorAll('.tachie-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        editingTachie[btn.dataset.group][btn.dataset.key] = !editingTachie[btn.dataset.group][btn.dataset.key];
        btn.classList.toggle('is-collected', editingTachie[btn.dataset.group][btn.dataset.key]);
        updateTachieCount();
      });
    });
  });
}

function syncTachieButtons() {
  ['initial', 'kiwame'].forEach(g => {
    const Group = g === 'initial' ? 'Initial' : 'Kiwame';
    document.querySelectorAll(`#tachie${Group} .tachie-btn`).forEach(btn => {
      btn.classList.toggle('is-collected', editingTachie[g][btn.dataset.key] === true);
    });
  });
  updateTachieCount();
}

function updateTachieCount() {
  const ic = tachieCount(editingTachie.initial);
  const kc = tachieCount(editingTachie.kiwame);
  const el = document.getElementById('tachieTotal');
  if (el) el.textContent = ` ${ic + kc}/${TACHIE_TOTAL * 2}`;
}

function syncOwnedButtons() {
  document.querySelectorAll('.owned-btn').forEach(btn => {
    btn.classList.toggle('is-selected', (btn.dataset.value === 'true') === selectedOwned);
  });
}

// ===== 刀剣: モーダル =====

function openAdd() {
  editingId = null;
  selectedType = '';
  selectedOwned = true;
  editingTachie = { initial: emptyTachie(), kiwame: emptyTachie() };
  document.getElementById('modalTitle').textContent = '刀剣を追加';
  document.getElementById('swordForm').reset();
  document.getElementById('inputLevel').value = 1;
  document.getElementById('inputExp').value   = 0;
  document.getElementById('levelTs').textContent = '';
  document.getElementById('expTs').textContent   = '';
  document.getElementById('inputRanbu').value         = 1;
  document.getElementById('deleteBtn').style.display = 'none';
  syncTypeButtons();
  syncOwnedButtons();
  syncTachieButtons();
  showSwordModal();
}

function openEdit(id) {
  const s = swords.find(x => x.id === id);
  if (!s) return;
  editingId     = id;
  selectedType  = s.type;
  selectedOwned = s.owned !== false;
  editingTachie = {
    initial: { ...emptyTachie(), ...(s.tachie?.initial || {}) },
    kiwame:  { ...emptyTachie(), ...(s.tachie?.kiwame  || {}) },
  };
  document.getElementById('modalTitle').textContent   = '刀剣を編集';
  document.getElementById('inputName').value          = s.name;
  document.getElementById('inputType').value          = s.type;
  document.getElementById('inputLevel').value         = s.level || 1;
  document.getElementById('inputExp').value           = s.exp   || 0;
  document.getElementById('levelTs').textContent      = formatTs(s.levelUpdatedAt) ? `更新: ${formatTs(s.levelUpdatedAt)}` : '';
  document.getElementById('expTs').textContent        = formatTs(s.expUpdatedAt)   ? `更新: ${formatTs(s.expUpdatedAt)}`   : '';
  document.getElementById('inputRanbu').value          = s.ranbuLevel      || 1;
  document.getElementById('inputKiwame').checked      = s.kiwame          || false;
  document.getElementById('inputShugyo').checked      = s.shugyoCandidate || false;
  document.getElementById('inputFavorite').checked    = s.favorite        || false;
  document.getElementById('inputNote').value          = s.note            || '';
  document.getElementById('deleteBtn').style.display  = 'block';
  syncTypeButtons();
  syncOwnedButtons();
  syncTachieButtons();
  showSwordModal();
}

function showSwordModal() {
  document.getElementById('modalOverlay').classList.add('is-open');
  setTimeout(() => document.getElementById('inputName').focus(), 300);
}
function hideSwordModal() {
  document.getElementById('modalOverlay').classList.remove('is-open');
}

function syncTypeButtons() {
  document.querySelectorAll('.type-btn').forEach(btn => {
    btn.classList.toggle('is-selected', btn.dataset.value === selectedType);
  });
  document.getElementById('inputType').value = selectedType;
}

// ===== 刀剣: 保存・削除 =====

function onSwordSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('inputName').value.trim();
  const type = document.getElementById('inputType').value;
  if (!name) { alert('刀剣名を入力してください'); return; }
  if (!type) { alert('刀種を選択してください'); return; }

  const newLevel = parseInt(document.getElementById('inputLevel').value) || 1;
  const newExp   = parseInt(document.getElementById('inputExp').value)   || 0;

  let levelUpdatedAt, expUpdatedAt, instance;
  if (editingId) {
    const orig = swords.find(s => s.id === editingId);
    levelUpdatedAt = newLevel !== (orig.level || 1) ? Date.now() : (orig.levelUpdatedAt || null);
    expUpdatedAt   = newExp   !== (orig.exp   || 0) ? Date.now() : (orig.expUpdatedAt   || null);
    instance = orig.instance || 1;
  } else {
    levelUpdatedAt = Date.now();
    expUpdatedAt   = Date.now();
    instance = swords.filter(s => s.name === name).length + 1;
  }

  const data = {
    name, type, instance,
    owned: selectedOwned,
    level: newLevel, levelUpdatedAt,
    exp:   newExp,   expUpdatedAt,
    ranbuLevel:      parseInt(document.getElementById('inputRanbu').value) || 1,
    kiwame:          document.getElementById('inputKiwame').checked,
    shugyoCandidate: document.getElementById('inputShugyo').checked,
    favorite:        document.getElementById('inputFavorite').checked,
    tachie: {
      initial: { ...editingTachie.initial },
      kiwame:  { ...editingTachie.kiwame  },
    },
    note: document.getElementById('inputNote').value.trim(),
  };

  if (editingId) {
    const idx = swords.findIndex(s => s.id === editingId);
    if (idx !== -1) swords[idx] = { ...swords[idx], ...data };
  } else {
    swords.push({ id: uid(), addedAt: Date.now(), ...data });
  }
  saveSwords(swords);
  renderSwords();
  hideSwordModal();
}

function onSwordDelete() {
  if (!editingId) return;
  const s = swords.find(x => x.id === editingId);
  if (!s) return;
  if (confirm(`「${s.name}」を削除しますか？`)) {
    swords = swords.filter(x => x.id !== editingId);
    saveSwords(swords);
    renderSwords();
    hideSwordModal();
  }
}

// ===== 回想: フィルタリング・レンダリング =====

function getKaisoFiltered() {
  let list = [...kaiso];
  if (kaisoFilter === 'uncollected') list = list.filter(k => !k.collected);
  if (kaisoFilter === 'collected')   list = list.filter(k =>  k.collected);
  return list;
}

function renderKaiso() {
  const list     = document.getElementById('kaisoList');
  const empty    = document.getElementById('kaisoEmpty');
  const progress = document.getElementById('kaisoProgress');

  updateHeader();

  const collected = kaiso.filter(k => k.collected).length;
  progress.textContent = `${collected} / ${kaiso.length} 回収済み`;

  const filtered = getKaisoFiltered();

  if (filtered.length === 0) {
    list.style.display = 'none';
    empty.style.display = 'flex';
    return;
  }
  list.style.display = 'block';
  empty.style.display = 'none';

  list.innerHTML = filtered.map(k => {
    const hasSwords = k.swords && k.swords.length > 0;
    return `
    <div class="kaiso-card${k.collected ? ' is-collected' : ''}" data-id="${k.id}" role="button" tabindex="0">
      <div class="kaiso-card-body">
        <div class="kaiso-num">回想${k.number ? ` #${esc(k.number)}` : ''}</div>
        ${hasSwords ? `
        <div class="kaiso-swords">
          ${k.swords.map(s => `<span class="kaiso-sword-chip">${esc(s)}</span>`).join('')}
        </div>` : ''}
        ${k.battlefield ? `
        <div class="kaiso-info">
          <span class="kaiso-info-label">戦場</span>${esc(k.battlefield)}
        </div>` : ''}
        ${k.otherConditions ? `
        <div class="kaiso-info">
          <span class="kaiso-info-label">条件</span>${esc(k.otherConditions)}
        </div>` : ''}
      </div>
      <button class="kaiso-check-btn${k.collected ? ' is-collected' : ''}"
        data-id="${k.id}" aria-label="回収状態を切り替え" type="button">
        ${k.collected ? '✓' : ''}
      </button>
    </div>`;
  }).join('');

  list.querySelectorAll('.kaiso-card').forEach(card => {
    card.addEventListener('click', e => {
      if (e.target.closest('.kaiso-check-btn')) return;
      openKaisoEdit(card.dataset.id);
    });
  });

  list.querySelectorAll('.kaiso-check-btn').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      toggleKaisoCollected(btn.dataset.id);
    });
  });
}

function toggleKaisoCollected(id) {
  const idx = kaiso.findIndex(k => k.id === id);
  if (idx !== -1) {
    kaiso[idx].collected = !kaiso[idx].collected;
    saveKaiso(kaiso);
    renderKaiso();
  }
}

// ===== 回想: 刀剣タグ入力 =====

function renderKaisoSwordTags() {
  const container = document.getElementById('kaisoSwordTags');
  if (kaisoFormSwords.length === 0) {
    container.innerHTML = '';
    return;
  }
  container.innerHTML = kaisoFormSwords.map(name => `
    <span class="sword-tag">
      ${esc(name)}
      <button type="button" class="tag-remove" data-name="${esc(name)}" aria-label="${esc(name)}を削除">×</button>
    </span>
  `).join('');
  container.querySelectorAll('.tag-remove').forEach(btn => {
    btn.addEventListener('click', () => {
      kaisoFormSwords = kaisoFormSwords.filter(n => n !== btn.dataset.name);
      renderKaisoSwordTags();
    });
  });
}

function addKaisoSword() {
  const input = document.getElementById('kaisoSwordInput');
  const name  = input.value.trim();
  if (name && !kaisoFormSwords.includes(name)) {
    kaisoFormSwords.push(name);
    renderKaisoSwordTags();
  }
  input.value = '';
  input.focus();
}

// ===== 回想: モーダル =====

function openKaisoAdd() {
  editingKaisoId = null;
  kaisoFormSwords = [];
  document.getElementById('kaisoModalTitle').textContent = '回想を追加';
  document.getElementById('kaisoForm').reset();
  document.getElementById('kaisoDeleteBtn').style.display = 'none';
  renderKaisoSwordTags();
  showKaisoModal();
}

function openKaisoEdit(id) {
  const k = kaiso.find(x => x.id === id);
  if (!k) return;
  editingKaisoId  = id;
  kaisoFormSwords = [...(k.swords || [])];
  document.getElementById('kaisoModalTitle').textContent    = '回想を編集';
  document.getElementById('kaisoNumber').value              = k.number           || '';
  document.getElementById('kaisoBattlefield').value         = k.battlefield       || '';
  document.getElementById('kaisoOther').value               = k.otherConditions   || '';
  document.getElementById('kaisoCollected').checked         = k.collected         || false;
  document.getElementById('kaisoDeleteBtn').style.display   = 'block';
  renderKaisoSwordTags();
  showKaisoModal();
}

function showKaisoModal() {
  document.getElementById('kaisoModalOverlay').classList.add('is-open');
  setTimeout(() => document.getElementById('kaisoNumber').focus(), 300);
}
function hideKaisoModal() {
  document.getElementById('kaisoModalOverlay').classList.remove('is-open');
}

// ===== 回想: 保存・削除 =====

function onKaisoSubmit(e) {
  e.preventDefault();
  const data = {
    number:          document.getElementById('kaisoNumber').value.trim(),
    swords:          [...kaisoFormSwords],
    battlefield:     document.getElementById('kaisoBattlefield').value.trim(),
    otherConditions: document.getElementById('kaisoOther').value.trim(),
    collected:       document.getElementById('kaisoCollected').checked,
  };

  if (editingKaisoId) {
    const idx = kaiso.findIndex(k => k.id === editingKaisoId);
    if (idx !== -1) kaiso[idx] = { ...kaiso[idx], ...data };
  } else {
    kaiso.push({ id: uid(), addedAt: Date.now(), ...data });
  }
  saveKaiso(kaiso);
  renderKaiso();
  hideKaisoModal();
}

function onKaisoDelete() {
  if (!editingKaisoId) return;
  const k = kaiso.find(x => x.id === editingKaisoId);
  if (!k) return;
  const label = k.number ? `回想 #${k.number}` : '回想';
  if (confirm(`「${label}」を削除しますか？`)) {
    kaiso = kaiso.filter(x => x.id !== editingKaisoId);
    saveKaiso(kaiso);
    renderKaiso();
    hideKaisoModal();
  }
}

// ===== 修行: ユーティリティ =====

function toDatetimeLocal(ts) {
  if (!ts) return '';
  const d = new Date(ts);
  const p = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`;
}

function formatCountdown(returnAt) {
  const diff = returnAt - Date.now();
  if (diff <= 0) return null;
  const days    = Math.floor(diff / 864e5);
  const hours   = Math.floor((diff % 864e5) / 36e5);
  const minutes = Math.floor((diff % 36e5) / 6e4);
  if (days > 0)  return `あと ${days}日 ${hours}時間`;
  if (hours > 0) return `あと ${hours}時間 ${minutes}分`;
  return `あと ${minutes}分`;
}

function countdownCls(returnAt) {
  const diff = returnAt - Date.now();
  if (diff <= 0)        return 'countdown-done';
  if (diff < 864e5)     return 'countdown-urgent'; // 1日未満
  if (diff < 3 * 864e5) return 'countdown-warn';   // 3日未満
  return 'countdown-ok';
}

// ===== 修行: レンダリング =====

function renderShugyo() {
  const list  = document.getElementById('shugyoList');
  const empty = document.getElementById('shugyoEmpty');
  const bar   = document.getElementById('shugyoHeaderBar');

  updateHeader();

  // 帰還予定が早い順
  const sorted = [...shugyo].sort((a, b) => a.returnAt - b.returnAt);

  // ヘッダーバー（帰還済みがいれば警告）
  const returned = sorted.filter(s => !formatCountdown(s.returnAt));
  bar.innerHTML = returned.length
    ? `<div class="shugyo-alert">帰還済みが ${returned.length}件 あります</div>`
    : '';

  if (sorted.length === 0) {
    list.style.display = 'none';
    empty.style.display = 'flex';
    return;
  }
  list.style.display = 'block';
  empty.style.display = 'none';

  list.innerHTML = sorted.map(s => {
    const countdown = formatCountdown(s.returnAt);
    const cls       = countdownCls(s.returnAt);
    const letters   = s.letters || [false, false, false];
    const letterBtns = ['一', '二', '三'].map((label, i) =>
      `<button class="letter-btn${letters[i] ? ' is-received' : ''}"
        data-id="${s.id}" data-idx="${i}" type="button">${label}</button>`
    ).join('');

    return `
    <div class="shugyo-card${!countdown ? ' is-returned' : ''}" data-id="${s.id}" role="button" tabindex="0">
      <div class="shugyo-name">${esc(s.swordName)}</div>
      <div class="shugyo-countdown ${cls}">${countdown || '帰還しました！'}</div>
      <div class="shugyo-dates">
        <span>帰還予定 ${formatTs(s.returnAt)}</span>
        <span>出発 ${formatTs(s.departureAt)}</span>
      </div>
      <div class="letter-row">
        <span class="letter-label">手紙</span>
        ${letterBtns}
      </div>
    </div>`;
  }).join('');

  list.querySelectorAll('.shugyo-card').forEach(card => {
    card.addEventListener('click', e => {
      if (e.target.closest('.letter-btn')) return;
      openShugyoEdit(card.dataset.id);
    });
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') openShugyoEdit(card.dataset.id);
    });
  });

  list.querySelectorAll('.letter-btn').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      toggleLetter(btn.dataset.id, parseInt(btn.dataset.idx));
    });
  });
}

function toggleLetter(id, idx) {
  const s = shugyo.find(x => x.id === id);
  if (!s) return;
  if (!s.letters) s.letters = [false, false, false];
  s.letters[idx] = !s.letters[idx];
  saveShugyo(shugyo);
  renderShugyo();
}

// ===== 修行: モーダル =====

function openShugyoAdd() {
  editingShugyoId = null;
  document.getElementById('shugyoModalTitle').textContent = '修行を追加';
  document.getElementById('shugyoForm').reset();
  document.getElementById('shugyoDeparture').value = toDatetimeLocal(Date.now());
  document.getElementById('shugyoReturn').value    = '';
  document.getElementById('shugyoDeleteBtn').style.display = 'none';
  showShugyoModal();
}

function openShugyoEdit(id) {
  const s = shugyo.find(x => x.id === id);
  if (!s) return;
  editingShugyoId = id;
  const letters = s.letters || [false, false, false];
  document.getElementById('shugyoModalTitle').textContent = '修行を編集';
  document.getElementById('shugyoSwordName').value        = s.swordName || '';
  document.getElementById('shugyoDeparture').value        = toDatetimeLocal(s.departureAt);
  document.getElementById('shugyoReturn').value           = toDatetimeLocal(s.returnAt);
  for (let i = 0; i < 3; i++) {
    document.getElementById(`shugyoLetter${i}`).checked = letters[i];
  }
  document.getElementById('shugyoDeleteBtn').style.display = 'block';
  showShugyoModal();
}

function showShugyoModal() {
  document.getElementById('shugyoModalOverlay').classList.add('is-open');
  setTimeout(() => document.getElementById('shugyoSwordName').focus(), 300);
}
function hideShugyoModal() {
  document.getElementById('shugyoModalOverlay').classList.remove('is-open');
}

// ===== 修行: 保存・削除 =====

function onShugyoSubmit(e) {
  e.preventDefault();
  const name   = document.getElementById('shugyoSwordName').value.trim();
  const depVal = document.getElementById('shugyoDeparture').value;
  const retVal = document.getElementById('shugyoReturn').value;
  if (!name)   { alert('刀剣名を入力してください'); return; }
  if (!depVal) { alert('出発日時を入力してください'); return; }
  if (!retVal) { alert('帰還予定日時を入力してください'); return; }

  const letters = [0, 1, 2].map(i => document.getElementById(`shugyoLetter${i}`).checked);
  const data = {
    swordName:   name,
    departureAt: new Date(depVal).getTime(),
    returnAt:    new Date(retVal).getTime(),
    letters,
  };

  if (editingShugyoId) {
    const idx = shugyo.findIndex(s => s.id === editingShugyoId);
    if (idx !== -1) shugyo[idx] = { ...shugyo[idx], ...data };
  } else {
    shugyo.push({ id: uid(), addedAt: Date.now(), ...data });
  }
  saveShugyo(shugyo);
  renderShugyo();
  hideShugyoModal();
}

function onShugyoDelete() {
  if (!editingShugyoId) return;
  const s = shugyo.find(x => x.id === editingShugyoId);
  if (!s) return;
  if (confirm(`「${s.swordName}」の修行記録を削除しますか？`)) {
    shugyo = shugyo.filter(x => x.id !== editingShugyoId);
    saveShugyo(shugyo);
    renderShugyo();
    hideShugyoModal();
  }
}

// ===== 散歩 =====

function renderSanpo() {
  sanpo = loadSanpo(); // 日付が変わっていればリセット済みの値を取得
  const d = new Date(sanpo.date);
  document.getElementById('sanpoDate').textContent =
    `${d.getFullYear()}年${d.getMonth()+1}月${d.getDate()}日`;
  document.getElementById('sanpoCount').textContent = sanpo.count;
  updateHeader();
}

function incrementSanpo() {
  sanpo = loadSanpo();
  sanpo.count++;
  saveSanpo(sanpo);
  document.getElementById('sanpoCount').textContent = sanpo.count;
  updateHeader();
}

function decrementSanpo() {
  sanpo = loadSanpo();
  if (sanpo.count <= 0) return;
  sanpo.count--;
  saveSanpo(sanpo);
  document.getElementById('sanpoCount').textContent = sanpo.count;
  updateHeader();
}

function resetSanpo() {
  sanpo.count = 0;
  saveSanpo(sanpo);
  document.getElementById('sanpoCount').textContent = 0;
  updateHeader();
}

// ===== 任務: フィルタリング・レンダリング =====

function getFilteredMissions() {
  let list = [...missions];
  if (missionFilter === 'incomplete') list = list.filter(m => !m.completed);
  if (missionFilter === 'completed')  list = list.filter(m =>  m.completed);
  return list;
}

function renderMissions() {
  const list     = document.getElementById('missionList');
  const empty    = document.getElementById('missionEmpty');
  const progress = document.getElementById('missionProgress');

  updateHeader();

  const done = missions.filter(m => m.completed).length;
  progress.textContent = `${done} / ${missions.length} 達成済み`;

  const filtered = getFilteredMissions();

  if (filtered.length === 0) {
    list.style.display = 'none';
    empty.style.display = 'flex';
    return;
  }
  list.style.display = 'block';
  empty.style.display = 'none';

  list.innerHTML = filtered.map(m => `
    <div class="item-card${m.completed ? ' is-done' : ''}" data-id="${m.id}" role="button" tabindex="0">
      <div class="item-card-body">
        <div class="item-name">${esc(m.name)}</div>
        ${m.conditions ? `<div class="item-info"><span class="item-info-label">条件</span>${esc(m.conditions)}</div>` : ''}
        ${m.rewards    ? `<div class="item-info"><span class="item-info-label">報酬</span>${esc(m.rewards)}</div>`    : ''}
      </div>
      <button class="item-check-btn${m.completed ? ' is-done' : ''}"
        data-id="${m.id}" aria-label="達成状態を切り替え" type="button">
        ${m.completed ? '✓' : ''}
      </button>
    </div>
  `).join('');

  list.querySelectorAll('.item-card').forEach(card => {
    card.addEventListener('click', e => {
      if (e.target.closest('.item-check-btn')) return;
      openMissionEdit(card.dataset.id);
    });
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') openMissionEdit(card.dataset.id);
    });
  });

  list.querySelectorAll('.item-check-btn').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      toggleMissionCompleted(btn.dataset.id);
    });
  });
}

function toggleMissionCompleted(id) {
  const idx = missions.findIndex(m => m.id === id);
  if (idx !== -1) {
    missions[idx].completed = !missions[idx].completed;
    saveMissions(missions);
    renderMissions();
  }
}

// ===== 任務: モーダル =====

function openMissionAdd() {
  editingMissionId = null;
  document.getElementById('missionModalTitle').textContent = '任務を追加';
  document.getElementById('missionForm').reset();
  document.getElementById('missionDeleteBtn').style.display = 'none';
  showMissionModal();
}

function openMissionEdit(id) {
  const m = missions.find(x => x.id === id);
  if (!m) return;
  editingMissionId = id;
  document.getElementById('missionModalTitle').textContent    = '任務を編集';
  document.getElementById('missionName').value                = m.name        || '';
  document.getElementById('missionConditions').value          = m.conditions  || '';
  document.getElementById('missionRewards').value             = m.rewards     || '';
  document.getElementById('missionCompleted').checked         = m.completed   || false;
  document.getElementById('missionDeleteBtn').style.display   = 'block';
  showMissionModal();
}

function showMissionModal() {
  document.getElementById('missionModalOverlay').classList.add('is-open');
  setTimeout(() => document.getElementById('missionName').focus(), 300);
}
function hideMissionModal() {
  document.getElementById('missionModalOverlay').classList.remove('is-open');
}

// ===== 任務: 保存・削除 =====

function onMissionSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('missionName').value.trim();
  if (!name) { alert('任務名を入力してください'); return; }

  const data = {
    name,
    conditions: document.getElementById('missionConditions').value.trim(),
    rewards:    document.getElementById('missionRewards').value.trim(),
    completed:  document.getElementById('missionCompleted').checked,
  };

  if (editingMissionId) {
    const idx = missions.findIndex(m => m.id === editingMissionId);
    if (idx !== -1) missions[idx] = { ...missions[idx], ...data };
  } else {
    missions.push({ id: uid(), addedAt: Date.now(), ...data });
  }
  saveMissions(missions);
  renderMissions();
  hideMissionModal();
}

function onMissionDelete() {
  if (!editingMissionId) return;
  const m = missions.find(x => x.id === editingMissionId);
  if (!m) return;
  if (confirm(`「${m.name}」を削除しますか？`)) {
    missions = missions.filter(x => x.id !== editingMissionId);
    saveMissions(missions);
    renderMissions();
    hideMissionModal();
  }
}

// ===== 初期化 =====

function init() {
  // datalist（刀剣名：両モーダルで共有）
  const dl = document.getElementById('swordNames');
  PRESET_NAMES.forEach(n => {
    const opt = document.createElement('option');
    opt.value = n;
    dl.appendChild(opt);
  });

  // 立ち絵ボタンを構築
  buildTachieButtons();

  // ---- タブ切り替え ----
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  // ---- FAB: 現在タブに応じたアクション ----
  document.getElementById('addBtn').addEventListener('click', () => {
    if      (currentTab === 'swords')   openAdd();
    else if (currentTab === 'kaiso')    openKaisoAdd();
    else if (currentTab === 'missions') openMissionAdd();
    else                                openShugyoAdd();
  });

  // ---- 刀剣: フィルター ----
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      filterType = btn.dataset.type;
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderSwords();
    });
  });
  document.getElementById('showUnowned').addEventListener('change', e => {
    showUnowned = e.target.checked;
    renderSwords();
  });
  document.getElementById('searchInput').addEventListener('input', e => {
    searchQuery = e.target.value;
    renderSwords();
  });
  document.getElementById('sortSelect').addEventListener('change', e => {
    sortKey = e.target.value;
    renderSwords();
  });

  // ---- 刀剣: モーダル ----
  document.getElementById('modalClose').addEventListener('click', hideSwordModal);
  document.getElementById('modalOverlay').addEventListener('click', e => {
    if (e.target === document.getElementById('modalOverlay')) hideSwordModal();
  });
  document.querySelectorAll('.type-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      selectedType = btn.dataset.value;
      syncTypeButtons();
    });
  });
  document.querySelectorAll('.owned-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      selectedOwned = btn.dataset.value === 'true';
      syncOwnedButtons();
    });
  });
  document.getElementById('swordForm').addEventListener('submit', onSwordSubmit);
  document.getElementById('deleteBtn').addEventListener('click', onSwordDelete);

  // ---- 回想: フィルター ----
  document.querySelectorAll('.kaiso-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      kaisoFilter = btn.dataset.filter;
      document.querySelectorAll('.kaiso-filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderKaiso();
    });
  });

  // ---- 回想: モーダル ----
  document.getElementById('kaisoModalClose').addEventListener('click', hideKaisoModal);
  document.getElementById('kaisoModalOverlay').addEventListener('click', e => {
    if (e.target === document.getElementById('kaisoModalOverlay')) hideKaisoModal();
  });
  document.getElementById('kaisoForm').addEventListener('submit', onKaisoSubmit);
  document.getElementById('kaisoDeleteBtn').addEventListener('click', onKaisoDelete);

  // 刀剣タグ追加
  document.getElementById('kaisoSwordAdd').addEventListener('click', addKaisoSword);
  document.getElementById('kaisoSwordInput').addEventListener('keydown', e => {
    if (e.key === 'Enter') { e.preventDefault(); addKaisoSword(); }
  });

  // ---- 任務: フィルター ----
  document.querySelectorAll('.toolbar-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      // 回想フィルターと任務フィルターを区別してタブごとに切り替え
      const parent = btn.closest('#kaisoContent, #missionContent');
      if (parent && parent.id === 'kaisoContent') {
        kaisoFilter = btn.dataset.filter;
        parent.querySelectorAll('.toolbar-filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderKaiso();
      } else {
        missionFilter = btn.dataset.filter;
        parent.querySelectorAll('.toolbar-filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderMissions();
      }
    });
  });

  // ---- 任務: モーダル ----
  document.getElementById('missionModalClose').addEventListener('click', hideMissionModal);
  document.getElementById('missionModalOverlay').addEventListener('click', e => {
    if (e.target === document.getElementById('missionModalOverlay')) hideMissionModal();
  });
  document.getElementById('missionForm').addEventListener('submit', onMissionSubmit);
  document.getElementById('missionDeleteBtn').addEventListener('click', onMissionDelete);

  // ---- 修行: モーダル ----
  document.getElementById('shugyoModalClose').addEventListener('click', hideShugyoModal);
  document.getElementById('shugyoModalOverlay').addEventListener('click', e => {
    if (e.target === document.getElementById('shugyoModalOverlay')) hideShugyoModal();
  });
  document.getElementById('shugyoForm').addEventListener('submit', onShugyoSubmit);
  document.getElementById('shugyoDeleteBtn').addEventListener('click', onShugyoDelete);

  // 修行カウントダウンを1分ごとに自動更新
  setInterval(() => {
    if (currentTab === 'shugyo') renderShugyo();
  }, 60000);

  // ---- 散歩: カウント ----
  document.getElementById('sanpoIncrBtn').addEventListener('click', incrementSanpo);
  document.getElementById('sanpoDecrBtn').addEventListener('click', decrementSanpo);
  document.getElementById('sanpoResetBtn').addEventListener('click', () => {
    if (confirm('今日のカウントをリセットしますか？')) resetSanpo();
  });

  // Service Worker
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  renderSwords();
  renderKaiso();
  renderMissions();
  renderShugyo();
  renderSanpo();
}

document.addEventListener('DOMContentLoaded', init);
