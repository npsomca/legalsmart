const STAGES = [
  { key: 'PRE_LITIGATION', label: '1. Tiền tố tụng', color: '#f59e0b' },
  { key: 'FIRST_INSTANCE', label: '2. Sơ thẩm / First Instance', color: '#3b82f6' },
  { key: 'APPEAL',         label: '3. Phúc thẩm / Appeal', color: '#6366f1' },
  { key: 'ENFORCEMENT',    label: '4. Thi hành án / Enforcement', color: '#2563eb' },
  { key: 'CLOSED',         label: '5. Thu hồi / Đóng', color: '#e11d48' }
];
const STAGE_MAP = Object.fromEntries(STAGES.map(s => [s.key, s]));

// Tọa độ GPS thật [lat, lng]
const PROVINCE_GPS = {
  'Hà Nội':          [21.0285, 105.8542],
  'Đà Nẵng':         [16.0544, 108.2022],
  'Đắk Lắk':         [12.6667, 108.0378],
  'Bình Dương':      [11.3254, 106.4770],
  'Đồng Nai':        [10.9574, 106.8427],
  'TP. Hồ Chí Minh': [10.8231, 106.6297],
  'Cần Thơ':         [10.0452, 105.7469],
  'An Giang':        [10.5216, 105.1259]
};

let allCases = [];
let selectedProvince = null;
let selectedStage = null;
let activeCaseId = null;
let vnMap = null;
let vnMarkersLayer = null;
let provinceChartInst = null;
let donutChartInst = null;

function fmtVND(val) {
  const n = Number(val || 0);
  if (n >= 1e9) return (n / 1e9).toFixed(1) + ' tỷ';
  if (n >= 1e6) return (n / 1e6).toFixed(0) + ' tr';
  return n.toLocaleString('vi-VN') + ' đ';
}

function getFilteredCases() {
  const q = (document.getElementById('searchInput').value || '').toLowerCase().trim();
  return allCases.filter(c => {
    if (selectedProvince && c.court_province !== selectedProvince) return false;
    if (selectedStage && c.stage !== selectedStage) return false;
    if (q) {
      const hay = `${c.case_code} ${c.customer_name} ${c.court_name || ''} ${c.court_province}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

async function loadAllData() {
  const { data, error } = await supabaseClient
    .from('legal_cases')
    .select('*')
    .order('next_deadline', { ascending: true, nullsFirst: false });

  if (error) {
    alert('Lỗi tải dữ liệu từ Supabase: ' + error.message);
    return;
  }
  allCases = data || [];
  renderDashboard();
}

function renderDashboard() {
  const filtered = getFilteredCases();
  const totalClaim = filtered.reduce((s, c) => s + Number(c.total_claim_amount || 0), 0);
  const activeCases = filtered.filter(c => c.stage !== 'CLOSED');
  const cntFirst = filtered.filter(c => c.stage === 'FIRST_INSTANCE').length;
  const cntAppeal = filtered.filter(c => c.stage === 'APPEAL').length;
  const cntEnf = filtered.filter(c => c.stage === 'ENFORCEMENT').length;
  const enfAmt = filtered.filter(c => c.stage === 'ENFORCEMENT').reduce((s, c) => s + Number(c.total_claim_amount || 0), 0);

  const in14 = new Date(); in14.setDate(in14.getDate() + 14);
  const urgent = filtered.filter(c => c.next_deadline && c.stage !== 'CLOSED' && new Date(c.next_deadline) <= in14);

  document.getElementById('kpiTotalClaim').textContent = fmtVND(totalClaim);
  document.getElementById('kpiActiveCount').textContent = `${activeCases.length} vụ việc`;
  document.getElementById('kpiStageBreakdown').textContent = `${cntFirst} Sơ thẩm, ${cntAppeal} Phúc thẩm, ${cntEnf} Thi hành án`;
  document.getElementById('kpiEnforcement').textContent = `${cntEnf} vụ | ${fmtVND(enfAmt)}`;
  document.getElementById('kpiUrgent').textContent = `${urgent.length} sự kiện khẩn cấp`;

  document.getElementById('activeProvincePill').textContent = selectedProvince || 'Tất cả khu vực';
  document.getElementById('activeStagePill').textContent = selectedStage ? STAGE_MAP[selectedStage].label : 'Tất cả';
  document.getElementById('stageQuickFilter').value = selectedStage || '';
  document.getElementById('btnResetFilter').style.display = (selectedProvince || selectedStage) ? 'inline-block' : 'none';

  renderVietnamMap();
  renderProvinceBarChart();
  renderChevrons();
  renderReadinessDonut(filtered);
  renderDeadlines(urgent);
  renderTable();
}

function switchMapView(mode) {
  const isMap = mode === 'map';
  document.getElementById('mapViewWrap').style.display = isMap ? 'block' : 'none';
  document.getElementById('barViewWrap').style.display = isMap ? 'none' : 'block';
  document.getElementById('btnViewMap').classList.toggle('active', isMap);
  document.getElementById('btnViewBar').classList.toggle('active', !isMap);
  if (isMap && vnMap) {
    setTimeout(() => vnMap.invalidateSize(), 100);
  }
}

function renderVietnamMap() {
  if (!vnMap) {
    vnMap = L.map('vnLeafletMap', {
      center: [15.8, 108.2],
      zoom: 5,
      scrollWheelZoom: false
    });

   L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}', {
    attribution: 'Tiles &copy; Esri',
    maxZoom: 16
    }).addTo(vnMap);

    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}', {
    maxZoom: 16
    }).addTo(vnMap);


    const islandLabel = (name) => L.divIcon({
      className: '',
      html: `<div style="white-space:nowrap;font-size:10px;font-weight:700;color:#475569;text-shadow:0 0 3px #fff;">🇻🇳 ${name}</div>`
    });
    L.marker([16.5, 111.6], { icon: islandLabel('Quần đảo Hoàng Sa'), interactive: false }).addTo(vnMap);
    L.marker([9.8, 113.8], { icon: islandLabel('Quần đảo Trường Sa'), interactive: false }).addTo(vnMap);

    vnMarkersLayer = L.layerGroup().addTo(vnMap);
  }

  vnMarkersLayer.clearLayers();

  const provStats = {};
  allCases.forEach(c => {
    const p = c.court_province;
    if (!provStats[p]) provStats[p] = { count: 0, amount: 0, first: 0, enf: 0 };
    provStats[p].count += 1;
    provStats[p].amount += Number(c.total_claim_amount || 0);
    if (c.stage === 'FIRST_INSTANCE') provStats[p].first += 1;
    if (c.stage === 'ENFORCEMENT') provStats[p].enf += 1;
  });

  Object.entries(provStats).forEach(([prov, st]) => {
    const coords = PROVINCE_GPS[prov];
    if (!coords) return;

    const isSel = selectedProvince === prov;
    const circle = L.circleMarker(coords, {
      radius: Math.min(20, 7 + st.count * 3.5),
      fillColor: isSel ? '#1d4ed8' : '#ef4444',
      color: '#ffffff',
      weight: 2,
      opacity: 1,
      fillOpacity: 0.78
    });

    circle.bindTooltip(`
      <div style="font-size:12px;line-height:1.4;">
        <strong>${prov}</strong><br/>
        ${st.count} vụ (${fmtVND(st.amount)})<br/>
        <span style="color:#64748b;">• ${st.first} Sơ thẩm &nbsp;• ${st.enf} THA</span>
      </div>
    `, { direction: 'top' });

    circle.on('click', () => {
      selectedProvince = (selectedProvince === prov) ? null : prov;
      renderDashboard();
    });

    circle.addTo(vnMarkersLayer);
  });
}

function renderProvinceBarChart() {
  const provMap = {};
  allCases.forEach(c => {
    provMap[c.court_province] = (provMap[c.court_province] || 0) + Number(c.total_claim_amount || 0);
  });
  const entries = Object.entries(provMap).sort((a, b) => b[1] - a[1]);

  if (provinceChartInst) provinceChartInst.destroy();
  provinceChartInst = new Chart(document.getElementById('provinceChart'), {
    type: 'bar',
    data: {
      labels: entries.map(e => e[0]),
      datasets: [{
        data: entries.map(e => +(e[1] / 1e9).toFixed(2)),
        backgroundColor: entries.map(e => e[0] === selectedProvince ? '#1d4ed8' : '#60a5fa'),
        borderRadius: 6
      }]
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      onClick: (_, els) => {
        if (!els.length) return;
        const prov = entries[els[0].index][0];
        selectedProvince = (selectedProvince === prov) ? null : prov;
        renderDashboard();
      }
    }
  });
}

function renderChevrons() {
  const wrap = document.getElementById('stageChevrons');
  wrap.innerHTML = STAGES.map(st => {
    const items = allCases.filter(c => c.stage === st.key);
    const amt = items.reduce((s, c) => s + Number(c.total_claim_amount || 0), 0);
    const activeCls = selectedStage === st.key ? 'active' : '';
    return `
      <div class="chev-col ${activeCls}" onclick="toggleStage('${st.key}')">
        <div class="chev-top">
          <div class="chev-cnt">${items.length} vụ</div>
          <div class="chev-amt">${fmtVND(amt)}</div>
        </div>
        <div class="chev-bar" style="background:${st.color}"></div>
        <div class="chev-lbl">${st.label}</div>
      </div>
    `;
  }).join('');
}

function toggleStage(stageKey) {
  selectedStage = (selectedStage === stageKey) ? null : stageKey;
  renderDashboard();
}
function onQuickStageChange(val) {
  selectedStage = val || null;
  renderDashboard();
}

function renderReadinessDonut(list) {
  const ready = list.filter(c => c.readiness_pct >= 85).length;
  const missing = list.length - ready;
  const avgPct = list.length ? (list.reduce((s, c) => s + Number(c.readiness_pct || 0), 0) / list.length).toFixed(1) : 0;

  document.getElementById('donutPct').textContent = `${avgPct}%`;
  document.getElementById('legMissingCount').textContent = `Thiếu chứng từ: ${missing} vụ`;
  document.getElementById('legReadyCount').textContent = `Đủ hồ sơ khởi kiện: ${ready} vụ`;

  if (donutChartInst) donutChartInst.destroy();
  donutChartInst = new Chart(document.getElementById('readinessDonut'), {
    type: 'doughnut',
    data: {
      labels: ['Đủ hồ sơ', 'Thiếu chứng từ'],
      datasets: [{
        data: [ready || 0.01, missing],
        backgroundColor: ['#2563eb', '#ef4444'],
        borderWidth: 2,
        borderColor: '#fff'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '72%',
      plugins: { legend: { display: false } }
    }
  });
}

function renderDeadlines(list) {
  const el = document.getElementById('deadlineList');
  if (!list.length) {
    el.innerHTML = '<p class="card-sub">Không có mốc khẩn cấp trong 14 ngày tới.</p>';
    return;
  }
  el.innerHTML = list.slice(0, 6).map(c => `
    <div class="deadline-item" onclick="openDrawer('${c.id}')">
      <div class="deadline-date">📅 ${c.next_deadline} — ${c.court_name || c.court_province}</div>
      <div class="deadline-title">${c.next_deadline_note || c.status_label || 'Theo dõi'}</div>
      <div class="deadline-sub">${c.customer_name}</div>
    </div>
  `).join('');
}

function renderTable() {
  const rows = getFilteredCases();
  document.getElementById('casesTableBody').innerHTML = rows.map(c => {
    const barColor = c.readiness_pct >= 85 ? '#16a34a' : (c.readiness_pct >= 65 ? '#f59e0b' : '#ef4444');
    return `
      <tr onclick="openDrawer('${c.id}')">
        <td><strong>${c.case_code}</strong></td>
        <td>${c.customer_name}</td>
        <td class="text-right"><strong>${fmtVND(c.total_claim_amount)}</strong></td>
        <td>${c.court_name || c.court_province}</td>
        <td>${STAGE_MAP[c.stage]?.label.replace(/^\d+\.\s*/, '') || c.stage}</td>
        <td>
          <div class="progress-bar"><div class="progress-fill" style="width:${c.readiness_pct}%;background:${barColor}"></div></div>
          <strong>${c.readiness_pct}%</strong>
          ${c.missing_docs_summary ? `<div class="card-sub" style="color:#dc2626">${c.missing_docs_summary}</div>` : ''}
        </td>
        <td>${c.next_deadline || '—'}</td>
        <td><span class="stage-badge st-${c.stage}">${c.status_label || STAGE_MAP[c.stage]?.label}</span></td>
      </tr>
    `;
  }).join('');
}

function resetFilters() {
  selectedProvince = null;
  selectedStage = null;
  renderDashboard();
}

// Slide-over Drawer
async function openDrawer(caseId) {
  activeCaseId = caseId;
  const c = allCases.find(x => x.id === caseId);
  if (!c) return;
  document.getElementById('dCode').textContent = c.case_code;
  document.getElementById('dCustomer').textContent = c.customer_name;
  document.getElementById('dCourt').textContent = `${c.court_name || ''} • ${c.court_province}`;
  document.getElementById('dReadiness').textContent = `${c.readiness_pct}%`;
  document.getElementById('dMissing').textContent = c.missing_docs_summary || 'Đã đủ 100% chứng từ bắt buộc';
  document.getElementById('dClaimAmt').textContent = fmtVND(c.total_claim_amount);
  document.getElementById('dCostAmt').textContent = fmtVND(c.total_cost);
  document.getElementById('dRecoveredAmt').textContent = fmtVND(c.total_recovered);

  document.getElementById('drawerOverlay').style.display = 'block';
  document.getElementById('caseDrawer').classList.add('open');
  await Promise.all([loadChecklist(caseId), loadTimeline(caseId), loadROI(caseId)]);
}
function closeDrawer() {
  document.getElementById('drawerOverlay').style.display = 'none';
  document.getElementById('caseDrawer').classList.remove('open');
}
function switchTab(name) {
  document.querySelectorAll('.tab').forEach(b => b.classList.toggle('active', b.dataset.tab === name));
  document.querySelectorAll('.tab-content').forEach(el => el.classList.toggle('active', el.id === `tab-${name}`));
}

async function loadChecklist(caseId) {
  const { data } = await supabaseClient
    .from('legal_checklist_items').select('*').eq('case_id', caseId).order('is_required', { ascending: false });
  document.getElementById('dChecklistContainer').innerHTML = (data || []).map(item => `
    <div class="chk-row">
      <div><strong>${item.doc_type}</strong><div class="card-sub">${item.note || ''}</div></div>
      <select onchange="updateChecklistStatus('${item.id}', this.value)">
        <option value="ORIGINAL" ${item.status === 'ORIGINAL' ? 'selected' : ''}>Đủ (Bản gốc)</option>
        <option value="COPY" ${item.status === 'COPY' ? 'selected' : ''}>Bản sao / Photo</option>
        <option value="MISSING" ${item.status === 'MISSING' ? 'selected' : ''}>Thiếu</option>
        <option value="NA" ${item.status === 'NA' ? 'selected' : ''}>Không áp dụng</option>
      </select>
    </div>
  `).join('');
}

async function updateChecklistStatus(itemId, newStatus) {
  const { error } = await supabaseClient
    .from('legal_checklist_items').update({ status: newStatus, updated_at: new Date().toISOString() }).eq('id', itemId);
  if (error) { alert('Lỗi cập nhật: ' + error.message); return; }
  await loadAllData();
  const updated = allCases.find(x => x.id === activeCaseId);
  if (updated) {
    document.getElementById('dReadiness').textContent = `${updated.readiness_pct}%`;
    document.getElementById('dMissing').textContent = updated.missing_docs_summary || 'Đã đủ 100% chứng từ bắt buộc';
  }
}

async function loadTimeline(caseId) {
  const { data } = await supabaseClient
    .from('legal_events').select('*').eq('case_id', caseId).order('event_date', { ascending: false });
  document.getElementById('dTimelineContainer').innerHTML = (data && data.length)
    ? data.map(ev => `<div class="tl-item"><div class="tl-date">${ev.event_date} • ${ev.doc_number || ''}</div><div class="tl-title">${ev.event_title}</div><div class="card-sub">${ev.summary || ''}</div></div>`).join('')
    : '<p class="card-sub">Chưa có sự kiện tố tụng nào.</p>';
}

async function loadROI(caseId) {
  const { data } = await supabaseClient
    .from('legal_costs_recoveries').select('*').eq('case_id', caseId).order('tx_date', { ascending: false });
  document.getElementById('dRoiList').innerHTML = (data && data.length)
    ? data.map(tx => `<div class="chk-row"><div><strong>${tx.category || tx.tx_type}</strong><div class="card-sub">${tx.tx_date} — ${tx.note || ''}</div></div><strong class="${tx.tx_type === 'COST' ? 'text-danger' : 'text-success'}">${tx.tx_type === 'COST' ? '-' : '+'}${fmtVND(tx.amount)}</strong></div>`).join('')
    : '<p class="card-sub">Chưa ghi nhận chi phí hoặc tiền thu hồi.</p>';
}

async function initLegalSmart() {
  // 1. Kiểm tra phiên đăng nhập chung từ Hub
  const { data: { session } } = await supabaseClient.auth.getSession();
  if (!session) {
    window.location.href = 'https://hub.financesmart-money.com';
    return;
  }

  // 2. Kiểm tra công ty đã kích hoạt phân hệ LegalSmart chưa
  const { data: profile } = await supabaseClient
    .from('profiles')
    .select('company_id')
    .eq('id', session.user.id)
    .single();

  if (profile?.company_id) {
    const { data: company } = await supabaseClient
      .from('companies')
      .select('enabled_modules')
      .eq('id', profile.company_id)
      .single();

    if (!company?.enabled_modules?.includes('legalsmart')) {
      alert('Công ty của bạn chưa kích hoạt phân hệ LegalSmart.');
      window.location.href = 'https://hub.financesmart-money.com';
      return;
    }
  }

  // 3. Hợp lệ thì mới tải dữ liệu Dashboard
  await loadAllData();
}

window.addEventListener('DOMContentLoaded', initLegalSmart);

