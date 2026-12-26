const STAGES = [
  { key: 'PRE_LITIGATION', label: '1. Tiền tố tụng', color: '#f59e0b' },
  { key: 'FIRST_INSTANCE', label: '2. Sơ thẩm / First Instance', color: '#3b82f6' },
  { key: 'APPEAL',         label: '3. Phúc thẩm / Appeal', color: '#6366f1' },
  { key: 'ENFORCEMENT',    label: '4. Thi hành án / Enforcement', color: '#2563eb' },
  { key: 'CLOSED',         label: '5. Thu hồi / Đóng', color: '#e11d48' }
];
const STAGE_MAP = Object.fromEntries(STAGES.map(s => [s.key, s]));

// Tọa độ tương đối các tỉnh/thành trên bản đồ SVG (380x430)
const PROVINCE_COORDS = {
  'Hà Nội':          { x: 168, y: 74,  dx: 12, dy: 4 },
  'Đà Nẵng':         { x: 215, y: 196, dx: 10, dy: 4 },
  'Đắk Lắk':         { x: 218, y: 266, dx: 10, dy: 4 },
  'Bình Dương':      { x: 186, y: 314, dx: 10, dy: -2 },
  'Đồng Nai':        { x: 198, y: 326, dx: 10, dy: 8 },
  'TP. Hồ Chí Minh': { x: 180, y: 332, dx: -102, dy: 4 },
  'Cần Thơ':         { x: 164, y: 356, dx: -52, dy: 12 },
  'An Giang':        { x: 148, y: 348, dx: -60, dy: -2 }
};

let allCases = [];
let selectedProvince = null;
let selectedStage = null;
let activeCaseId = null;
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
  document.getElementById('mapViewWrap').style.display = isMap ? 'flex' : 'none';
  document.getElementById('barViewWrap').style.display = isMap ? 'none' : 'block';
  document.getElementById('btnViewMap').classList.toggle('active', isMap);
  document.getElementById('btnViewBar').classList.toggle('active', !isMap);
}

function renderVietnamMap() {
  const container = document.getElementById('vnHotspots');
  const tooltip = document.getElementById('mapTooltip');
  const provStats = {};

  allCases.forEach(c => {
    const p = c.court_province;
    if (!provStats[p]) provStats[p] = { count: 0, amount: 0, first: 0, enf: 0 };
    provStats[p].count += 1;
    provStats[p].amount += Number(c.total_claim_amount || 0);
    if (c.stage === 'FIRST_INSTANCE') provStats[p].first += 1;
    if (c.stage === 'ENFORCEMENT') provStats[p].enf += 1;
  });

  container.innerHTML = Object.entries(provStats).map(([prov, st]) => {
    const pt = PROVINCE_COORDS[prov] || { x: 190, y: 240, dx: 10, dy: 4 };
    const r = Math.min(24, 9 + st.count * 4);
    const isSel = selectedProvince === prov;
    return `
      <g class="hotspot-group" data-prov="${prov}">
        <circle cx="${pt.x}" cy="${pt.y}" r="${r}" fill="${isSel ? '#1d4ed8' : '#ef4444'}" class="hotspot-pulse"/>
        <circle cx="${pt.x}" cy="${pt.y}" r="5.5" fill="${isSel ? '#1d4ed8' : '#dc2626'}" stroke="#fff" stroke-width="1.5"/>
        <text x="${pt.x + pt.dx}" y="${pt.y + pt.dy}" font-size="10" font-weight="700" fill="#1e293b">${prov}</text>
      </g>
    `;
  }).join('');

  container.querySelectorAll('.hotspot-group').forEach(g => {
    const prov = g.dataset.prov;
    const st = provStats[prov];
    g.addEventListener('mouseenter', (e) => {
      tooltip.style.display = 'block';
      tooltip.innerHTML = `
        <strong>${prov}</strong>
        <div>${st.count} vụ (${fmtVND(st.amount)})</div>
        <div style="color:#64748b;margin-top:3px;">• ${st.first} Sơ thẩm &nbsp; • ${st.enf} Thi hành án</div>
      `;
    });
    g.addEventListener('mousemove', (e) => {
      const rect = document.getElementById('mapViewWrap').getBoundingClientRect();
      tooltip.style.left = Math.min(rect.width - 180, e.clientX - rect.left + 12) + 'px';
      tooltip.style.top = Math.max(8, e.clientY - rect.top - 20) + 'px';
    });
    g.addEventListener('mouseleave', () => { tooltip.style.display = 'none'; });
    g.addEventListener('click', () => {
      selectedProvince = (selectedProvince === prov) ? null : prov;
      renderDashboard();
    });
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

window.addEventListener('DOMContentLoaded', loadAllData);
