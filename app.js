const STAGE_LABELS = {
  PRE_LITIGATION: '1. Tiền tố tụng',
  FIRST_INSTANCE: '2. Sơ thẩm',
  APPEAL: '3. Phúc thẩm',
  ENFORCEMENT: '4. Thi hành án',
  CLOSED: '5. Đã đóng'
};
const STAGE_ORDER = Object.keys(STAGE_LABELS);

let allCases = [];
let selectedProvince = null;
let selectedStage = null;
let activeCaseId = null;
let provinceChartInst = null;
let stageChartInst = null;

function fmtVND(val) {
  const n = Number(val || 0);
  if (n >= 1e9) return (n / 1e9).toFixed(2) + ' tỷ';
  if (n >= 1e6) return (n / 1e6).toFixed(1) + ' tr';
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
  const enfCases = filtered.filter(c => c.stage === 'ENFORCEMENT');
  const enfAmt = enfCases.reduce((s, c) => s + Number(c.total_claim_amount || 0), 0);

  const today = new Date();
  const in14 = new Date(); in14.setDate(today.getDate() + 14);
  const urgent = filtered.filter(c => {
    if (!c.next_deadline || c.stage === 'CLOSED') return false;
    const d = new Date(c.next_deadline);
    return d <= in14;
  });

  document.getElementById('kpiTotalClaim').textContent = fmtVND(totalClaim);
  document.getElementById('kpiActiveCount').textContent = `${activeCases.length} vụ`;
  document.getElementById('kpiEnforcement').textContent = `${enfCases.length} vụ`;
  document.getElementById('kpiEnforcementAmt').textContent = fmtVND(enfAmt);
  document.getElementById('kpiUrgent').textContent = `${urgent.length} sự kiện`;
  document.getElementById('overdueBadge').textContent = `${urgent.length} mốc pháp lý cần xử lý`;

  document.getElementById('activeProvincePill').textContent = selectedProvince || 'Tất cả';
  document.getElementById('activeStagePill').textContent = selectedStage ? STAGE_LABELS[selectedStage] : 'Tất cả';
  document.getElementById('btnResetFilter').style.display = (selectedProvince || selectedStage) ? 'inline-block' : 'none';

  renderCharts();
  renderDeadlines(urgent);
  renderTable();
}

function renderCharts() {
  // 1. Province Bar Chart
  const provMap = {};
  allCases.forEach(c => {
    provMap[c.court_province] = (provMap[c.court_province] || 0) + Number(c.total_claim_amount || 0);
  });
  const provEntries = Object.entries(provMap).sort((a, b) => b[1] - a[1]);

  if (provinceChartInst) provinceChartInst.destroy();
  provinceChartInst = new Chart(document.getElementById('provinceChart'), {
    type: 'bar',
    data: {
      labels: provEntries.map(e => e[0]),
      datasets: [{
        label: 'Dư nợ kiện (tỷ đ)',
        data: provEntries.map(e => +(e[1] / 1e9).toFixed(2)),
        backgroundColor: provEntries.map(e => e[0] === selectedProvince ? '#1d4ed8' : '#93c5fd'),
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
        const prov = provEntries[els[0].index][0];
        selectedProvince = (selectedProvince === prov) ? null : prov;
        renderDashboard();
      }
    }
  });

  // 2. 5 Stages Bar Chart
  const stageSums = STAGE_ORDER.map(st =>
    allCases.filter(c => c.stage === st).reduce((s, c) => s + Number(c.total_claim_amount || 0), 0)
  );
  if (stageChartInst) stageChartInst.destroy();
  stageChartInst = new Chart(document.getElementById('stageChart'), {
    type: 'bar',
    data: {
      labels: STAGE_ORDER.map(st => STAGE_LABELS[st]),
      datasets: [{
        label: 'Giá trị (tỷ đ)',
        data: stageSums.map(v => +(v / 1e9).toFixed(2)),
        backgroundColor: STAGE_ORDER.map(st => st === selectedStage ? '#0f172a' : ['#f59e0b', '#3b82f6', '#8b5cf6', '#ef4444', '#22c55e'][STAGE_ORDER.indexOf(st)]),
        borderRadius: 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      onClick: (_, els) => {
        if (!els.length) return;
        const st = STAGE_ORDER[els[0].index];
        selectedStage = (selectedStage === st) ? null : st;
        renderDashboard();
      }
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
      <div class="deadline-date">${c.next_deadline} • ${c.court_province}</div>
      <div class="deadline-title">${c.next_deadline_note || c.status_label || 'Theo dõi tiến độ'}</div>
      <div class="deadline-sub">${c.case_code} — ${c.customer_name}</div>
    </div>
  `).join('');
}

function renderTable() {
  const rows = getFilteredCases();
  const tbody = document.getElementById('casesTableBody');
  tbody.innerHTML = rows.map(c => `
    <tr onclick="openDrawer('${c.id}')">
      <td><strong>${c.case_code}</strong></td>
      <td>${c.customer_name}</td>
      <td>${c.court_province}<div class="card-sub">${c.court_name || ''}</div></td>
      <td class="text-right"><strong>${fmtVND(c.total_claim_amount)}</strong></td>
      <td><span class="stage-badge st-${c.stage}">${STAGE_LABELS[c.stage]}</span></td>
      <td>
        <div class="progress-bar"><div class="progress-fill" style="width:${c.readiness_pct}%"></div></div>
        <span>${c.readiness_pct}%</span>
      </td>
      <td>${c.next_deadline || '—'}</td>
    </tr>
  `).join('');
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
    .from('legal_checklist_items')
    .select('*')
    .eq('case_id', caseId)
    .order('is_required', { ascending: false });

  document.getElementById('dChecklistContainer').innerHTML = (data || []).map(item => `
    <div class="chk-row">
      <div>
        <strong>${item.doc_type}</strong>
        <div class="card-sub">${item.note || ''}</div>
      </div>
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
    .from('legal_checklist_items')
    .update({ status: newStatus, updated_at: new Date().toISOString() })
    .eq('id', itemId);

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
    .from('legal_events')
    .select('*')
    .eq('case_id', caseId)
    .order('event_date', { ascending: false });

  document.getElementById('dTimelineContainer').innerHTML = (data && data.length)
    ? data.map(ev => `
        <div class="tl-item">
          <div class="tl-date">${ev.event_date} • ${ev.doc_number || ''}</div>
          <div class="tl-title">${ev.event_title}</div>
          <div class="card-sub">${ev.summary || ''}</div>
        </div>
      `).join('')
    : '<p class="card-sub">Chưa có sự kiện tố tụng nào.</p>';
}

async function loadROI(caseId) {
  const { data } = await supabaseClient
    .from('legal_costs_recoveries')
    .select('*')
    .eq('case_id', caseId)
    .order('tx_date', { ascending: false });

  document.getElementById('dRoiList').innerHTML = (data && data.length)
    ? data.map(tx => `
        <div class="chk-row">
          <div>
            <strong>${tx.category || tx.tx_type}</strong>
            <div class="card-sub">${tx.tx_date} — ${tx.note || ''}</div>
          </div>
          <strong class="${tx.tx_type === 'COST' ? 'text-danger' : 'text-success'}">
            ${tx.tx_type === 'COST' ? '-' : '+'}${fmtVND(tx.amount)}
          </strong>
        </div>
      `).join('')
    : '<p class="card-sub">Chưa ghi nhận chi phí hoặc tiền thu hồi.</p>';
}

window.addEventListener('DOMContentLoaded', loadAllData);
