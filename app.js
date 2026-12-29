// ===== ĐA NGÔN NGỮ 6 THỨ TIẾNG (VI, EN, ZH, JA, KO, TH) =====
const I18N = {
  vi: {
    navHome: 'Trang chủ', navReports: 'Báo cáo', navCases: 'Vụ kiện',
    navCustomers: 'Khách hàng', navCalendar: 'Lịch pháp lý', navSettings: 'Cài đặt',
    searchPlaceholder: 'Tìm kiếm...', refreshTitle: 'Làm mới dữ liệu',
    filterAllSub: '(Theo dõi Khởi kiện & Thi hành án)',
    stageOpt1: '1. Tiền tố tụng', stageOpt2: '2. Sơ thẩm', stageOpt3: '3. Phúc thẩm',
    stageOpt4: '4. Thi hành án', stageOpt5: '5. Thu hồi / Đóng',
    resetFilter: '✕ Xóa bộ lọc',
    alertStrip: 'ⓘ Chiếm ~10.2% Tổng nợ AR | Trọng tâm rủi ro cao (Nợ xấu nhóm 5)',
    kpi1Label: 'Tổng giá trị khởi kiện', kpi1Sub: '10.2% tổng nợ quá hạn',
    kpi2Label: 'Số vụ kiện đang xử lý',
    kpi3Label: 'Đang Thi hành án (Enforcement)', kpi3Sub: 'Kê biên, thu hồi thực tế',
    kpi4Label: 'Cảnh báo mốc pháp lý', kpi4Sub: 'Hạn nộp án phí, ngày xử sơ thẩm, hạn kháng cáo',
    caseUnit: 'vụ việc', caseShort: 'vụ', urgentUnit: 'sự kiện khẩn cấp',
    mapTitle: 'Bản đồ phân bổ vụ kiện toàn quốc', mapSub: 'Vietnam Case Distribution',
    btnMap: '🗺 Bản đồ', btnBar: '📊 Top Tỉnh thành',
    stageTitle: 'Tiến độ 5 Giai đoạn Tố tụng', stageSub: '5 Litigation Stages (click vào từng bước để lọc)',
    all: 'Tất cả', allRegions: 'Tất cả khu vực',
    auditTitle: 'Tình trạng Hồ sơ & Chứng từ', auditSub: 'Audit Checklist',
    donutReadyLbl: 'Sẵn sàng',
    legMissingPrefix: 'Thiếu chứng từ:', legMissingSub: 'Thiếu PO / Đối chiếu công nợ',
    legReadyPrefix: 'Đủ hồ sơ khởi kiện:', legReadySub: 'Đạt từ 85% chứng từ bắt buộc',
    donutLabels: ['Đủ hồ sơ', 'Thiếu chứng từ'],
    deadlineTitle: 'Lịch xét xử & Mốc pháp lý tuần này',
    noDeadlines: 'Không có mốc khẩn cấp trong 14 ngày tới.',
    tableTitle: 'Danh sách vụ việc trọng điểm',
    tableSub: 'High-Priority Litigation Cases (nhấn vào dòng để mở Hồ sơ 360°)',
    thCode: 'Mã vụ việc', thCustomer: 'Khách hàng', thClaim: 'Dư nợ kiện',
    thCourt: 'Tòa án thụ lý', thStage: 'Giai đoạn', thReadiness: 'Tiến độ hồ sơ',
    thDeadline: 'Ngày mốc kế tiếp', thStatus: 'Trạng thái',
    tabChecklist: 'Checklist hồ sơ', tabTimeline: 'Timeline tố tụng', tabRoi: 'Chi phí & ROI',
    readinessBoxLbl: 'Mức độ sẵn sàng hồ sơ',
    allDocsReady: 'Đã đủ 100% chứng từ bắt buộc',
    roiClaim: 'Nợ khởi kiện', roiCost: 'Tổng chi phí', roiRecovered: 'Đã thu hồi',
    chkOriginal: 'Đủ (Bản gốc)', chkCopy: 'Bản sao / Photo', chkMissing: 'Thiếu', chkNA: 'Không áp dụng',
    noEvents: 'Chưa có sự kiện tố tụng nào.',
    noRoi: 'Chưa ghi nhận chi phí hoặc tiền thu hồi.',
    unitBillion: ' tỷ', unitMillion: ' tr',
    stages: {
      PRE_LITIGATION: '1. Tiền tố tụng',
      FIRST_INSTANCE: '2. Sơ thẩm',
      APPEAL: '3. Phúc thẩm',
      ENFORCEMENT: '4. Thi hành án',
      CLOSED: '5. Thu hồi / Đóng'
    },
    stageBreak: (f, a, e) => `${f} Sơ thẩm, ${a} Phúc thẩm, ${e} Thi hành án`,
    tipBreak: (f, e) => `• ${f} Sơ thẩm &nbsp;• ${e} THA`
  },
  en: {
    navHome: 'Home', navReports: 'Reports', navCases: 'Cases',
    navCustomers: 'Customers', navCalendar: 'Legal Calendar', navSettings: 'Settings',
    searchPlaceholder: 'Search...', refreshTitle: 'Refresh data',
    filterAllSub: '(Litigation & Enforcement Tracking)',
    stageOpt1: '1. Pre-Litigation', stageOpt2: '2. First Instance', stageOpt3: '3. Appeal',
    stageOpt4: '4. Enforcement', stageOpt5: '5. Recovered / Closed',
    resetFilter: '✕ Clear filters',
    alertStrip: 'ⓘ ~10.2% of Total AR | High-Risk Focus (Group 5 Bad Debt)',
    kpi1Label: 'Total Claim Value', kpi1Sub: '10.2% of overdue AR',
    kpi2Label: 'Active Litigation Cases',
    kpi3Label: 'Under Enforcement', kpi3Sub: 'Seizure & actual recovery',
    kpi4Label: 'Legal Deadline Alerts', kpi4Sub: 'Court fees, trial dates, appeal deadlines',
    caseUnit: 'cases', caseShort: 'cases', urgentUnit: 'urgent events',
    mapTitle: 'National Case Distribution Map', mapSub: 'Vietnam Case Distribution',
    btnMap: '🗺 Map', btnBar: '📊 Top Provinces',
    stageTitle: '5 Litigation Stages Progress', stageSub: 'Click each stage to filter',
    all: 'All', allRegions: 'All regions',
    auditTitle: 'Document Readiness', auditSub: 'Audit Checklist',
    donutReadyLbl: 'Ready',
    legMissingPrefix: 'Missing docs:', legMissingSub: 'Missing PO / Reconciliation',
    legReadyPrefix: 'Litigation-ready:', legReadySub: 'At least 85% required docs',
    donutLabels: ['Ready', 'Missing Docs'],
    deadlineTitle: 'Upcoming Hearings & Deadlines',
    noDeadlines: 'No urgent deadlines in the next 14 days.',
    tableTitle: 'High-Priority Litigation Cases',
    tableSub: 'Click any row to open 360° Case File',
    thCode: 'Case Code', thCustomer: 'Customer', thClaim: 'Claim Amount',
    thCourt: 'Court', thStage: 'Stage', thReadiness: 'Doc Readiness',
    thDeadline: 'Next Deadline', thStatus: 'Status',
    tabChecklist: 'Doc Checklist', tabTimeline: 'Timeline', tabRoi: 'Cost & ROI',
    readinessBoxLbl: 'Document Readiness Score',
    allDocsReady: '100% required documents complete',
    roiClaim: 'Claim Amount', roiCost: 'Total Cost', roiRecovered: 'Recovered',
    chkOriginal: 'Original', chkCopy: 'Copy', chkMissing: 'Missing', chkNA: 'N/A',
    noEvents: 'No litigation events recorded.',
    noRoi: 'No costs or recoveries recorded.',
    unitBillion: 'B', unitMillion: 'M',
    stages: {
      PRE_LITIGATION: '1. Pre-Litigation',
      FIRST_INSTANCE: '2. First Instance',
      APPEAL: '3. Appeal',
      ENFORCEMENT: '4. Enforcement',
      CLOSED: '5. Closed'
    },
    stageBreak: (f, a, e) => `${f} First Instance, ${a} Appeal, ${e} Enforcement`,
    tipBreak: (f, e) => `• ${f} Trial &nbsp;• ${e} Enforcement`
  },
  zh: {
    navHome: '首页', navReports: '报表', navCases: '案件',
    navCustomers: '客户', navCalendar: '法务日程', navSettings: '设置',
    searchPlaceholder: '搜索...', refreshTitle: '刷新数据',
    filterAllSub: '（诉讼与强制执行跟踪）',
    stageOpt1: '1. 诉前阶段', stageOpt2: '2. 一审', stageOpt3: '3. 二审/上诉',
    stageOpt4: '4. 强制执行', stageOpt5: '5. 已收回/结案',
    resetFilter: '✕ 清除筛选',
    alertStrip: 'ⓘ 约占应收总额 10.2% | 高风险重点（五级不良）',
    kpi1Label: '起诉总金额', kpi1Sub: '占逾期总额 10.2%',
    kpi2Label: '在办案件数',
    kpi3Label: '强制执行中', kpi3Sub: '查封与实际回款',
    kpi4Label: '法务期限预警', kpi4Sub: '诉讼费、开庭日、上诉期限',
    caseUnit: '件案件', caseShort: '件', urgentUnit: '项紧急事项',
    mapTitle: '全国案件分布地图', mapSub: 'Vietnam Case Distribution',
    btnMap: '🗺 地图', btnBar: '📊 省市排行',
    stageTitle: '5 个诉讼阶段进度', stageSub: '点击各阶段进行筛选',
    all: '全部', allRegions: '全部地区',
    auditTitle: '卷宗与证据状态', auditSub: 'Audit Checklist',
    donutReadyLbl: '完备率',
    legMissingPrefix: '缺少证据：', legMissingSub: '缺 PO / 对账单',
    legReadyPrefix: '证据齐全：', legReadySub: '达到 85% 必备材料',
    donutLabels: ['材料齐全', '缺少证据'],
    deadlineTitle: '本周开庭与法务期限',
    noDeadlines: '未来 14 天内无紧急期限。',
    tableTitle: '重点诉讼案件列表',
    tableSub: '点击行打开 360° 案件档案',
    thCode: '案件编号', thCustomer: '客户', thClaim: '起诉金额',
    thCourt: '受理法院', thStage: '阶段', thReadiness: '材料进度',
    thDeadline: '下个期限', thStatus: '状态',
    tabChecklist: '材料清单', tabTimeline: '诉讼时间轴', tabRoi: '成本与ROI',
    readinessBoxLbl: '证据材料完备度',
    allDocsReady: '必备材料已 100% 齐全',
    roiClaim: '起诉金额', roiCost: '总成本', roiRecovered: '已收回',
    chkOriginal: '原件齐全', chkCopy: '复印件', chkMissing: '缺失', chkNA: '不适用',
    noEvents: '暂无诉讼事件记录。',
    noRoi: '暂无成本或回款记录。',
    unitBillion: '十亿', unitMillion: '百万',
    stages: {
      PRE_LITIGATION: '1. 诉前',
      FIRST_INSTANCE: '2. 一审',
      APPEAL: '3. 二审',
      ENFORCEMENT: '4. 强制执行',
      CLOSED: '5. 结案'
    },
    stageBreak: (f, a, e) => `${f} 一审, ${a} 二审, ${e} 执行`,
    tipBreak: (f, e) => `• ${f} 一审 &nbsp;• ${e} 执行`
  },
  ja: {
    navHome: 'ホーム', navReports: 'レポート', navCases: '案件',
    navCustomers: '顧客', navCalendar: '法務日程', navSettings: '設定',
    searchPlaceholder: '検索...', refreshTitle: 'データを更新',
    filterAllSub: '（訴訟・強制執行トラッキング）',
    stageOpt1: '1. 訴訟前', stageOpt2: '2. 第一審', stageOpt3: '3. 控訴審',
    stageOpt4: '4. 強制執行', stageOpt5: '5. 回収済/終了',
    resetFilter: '✕ フィルター解除',
    alertStrip: 'ⓘ 売掛金総額の約 10.2% | 高リスク重点（不良債権）',
    kpi1Label: '訴訟総額', kpi1Sub: '延滞総額の 10.2%',
    kpi2Label: '進行中の案件数',
    kpi3Label: '強制執行中', kpi3Sub: '差押え・実回収',
    kpi4Label: '法務期限アラート', kpi4Sub: '印紙代・公判日・控訴期限',
    caseUnit: '件', caseShort: '件', urgentUnit: '件の緊急事項',
    mapTitle: '全国案件分布マップ', mapSub: 'Vietnam Case Distribution',
    btnMap: '🗺 地図', btnBar: '📊 地域別Top',
    stageTitle: '訴訟 5 段階の進捗', stageSub: '各段階をクリックして絞り込み',
    all: 'すべて', allRegions: '全地域',
    auditTitle: '書類・証拠の状況', auditSub: 'Audit Checklist',
    donutReadyLbl: '準備率',
    legMissingPrefix: '書類不足：', legMissingSub: 'PO・残高照合書が不足',
    legReadyPrefix: '書類完備：', legReadySub: '必須書類の 85% 以上',
    donutLabels: ['完備', '不足'],
    deadlineTitle: '今週の公判・法務期限',
    noDeadlines: '14日以内に緊急期限はありません。',
    tableTitle: '重要訴訟案件一覧',
    tableSub: '行をクリックして 360° 案件ファイルを開く',
    thCode: '案件コード', thCustomer: '顧客名', thClaim: '請求額',
    thCourt: '管轄裁判所', thStage: '段階', thReadiness: '書類進捗',
    thDeadline: '次回期限', thStatus: 'ステータス',
    tabChecklist: '書類チェック', tabTimeline: '訴訟履歴', tabRoi: '費用とROI',
    readinessBoxLbl: '書類準備度スコア',
    allDocsReady: '必須書類が 100% 揃っています',
    roiClaim: '請求額', roiCost: '総費用', roiRecovered: '回収済',
    chkOriginal: '原本あり', chkCopy: 'コピー', chkMissing: '不足', chkNA: '対象外',
    noEvents: '訴訟イベントはまだありません。',
    noRoi: '費用や回収の記録はありません。',
    unitBillion: 'B', unitMillion: 'M',
    stages: {
      PRE_LITIGATION: '1. 訴訟前',
      FIRST_INSTANCE: '2. 第一審',
      APPEAL: '3. 控訴審',
      ENFORCEMENT: '4. 強制執行',
      CLOSED: '5. 終了'
    },
    stageBreak: (f, a, e) => `一審 ${f}, 控訴 ${a}, 執行 ${e}`,
    tipBreak: (f, e) => `• 一審 ${f} &nbsp;• 執行 ${e}`
  },
  ko: {
    navHome: '홈', navReports: '보고서', navCases: '사건',
    navCustomers: '고객', navCalendar: '법무 일정', navSettings: '설정',
    searchPlaceholder: '검색...', refreshTitle: '새로고침',
    filterAllSub: '(소송 및 강제집행 추적)',
    stageOpt1: '1. 소송 전', stageOpt2: '2. 1심', stageOpt3: '3. 항소심',
    stageOpt4: '4. 강제집행', stageOpt5: '5. 회수/종결',
    resetFilter: '✕ 필터 초기화',
    alertStrip: 'ⓘ 총 AR의 약 10.2% | 고위험 집중 (부실채권)',
    kpi1Label: '총 소송 금액', kpi1Sub: '연체 총액의 10.2%',
    kpi2Label: '진행 중인 사건 수',
    kpi3Label: '강제집행 진행 중', kpi3Sub: '압류 및 실제 회수',
    kpi4Label: '법무 기한 알림', kpi4Sub: '인지대, 변론기일, 항소기한',
    caseUnit: '건', caseShort: '건', urgentUnit: '건의 긴급 일정',
    mapTitle: '전국 사건 분포 지도', mapSub: 'Vietnam Case Distribution',
    btnMap: '🗺 지도', btnBar: '📊 지역 Top',
    stageTitle: '소송 5단계 진행 현황', stageSub: '단계를 클릭하여 필터링',
    all: '전체', allRegions: '전체 지역',
    auditTitle: '서류 및 증빙 상태', auditSub: 'Audit Checklist',
    donutReadyLbl: '준비율',
    legMissingPrefix: '서류 미비:', legMissingSub: 'PO / 채권대조표 누락',
    legReadyPrefix: '서류 완비:', legReadySub: '필수 서류 85% 이상',
    donutLabels: ['완비', '미비'],
    deadlineTitle: '이번 주 재판 및 법무 기한',
    noDeadlines: '14일 이내 긴급 기한이 없습니다.',
    tableTitle: '주요 소송 사건 목록',
    tableSub: '행을 클릭하여 360° 사건 파일 열기',
    thCode: '사건 코드', thCustomer: '고객명', thClaim: '청구 금액',
    thCourt: '관할 법원', thStage: '단계', thReadiness: '서류 진행',
    thDeadline: '다음 기한', thStatus: '상태',
    tabChecklist: '서류 체크리스트', tabTimeline: '소송 타임라인', tabRoi: '비용 및 ROI',
    readinessBoxLbl: '서류 준비도',
    allDocsReady: '필수 서류가 100% 완비되었습니다',
    roiClaim: '청구 금액', roiCost: '총 비용', roiRecovered: '회수 금액',
    chkOriginal: '원본 있음', chkCopy: '사본', chkMissing: '누락', chkNA: '해당 없음',
    noEvents: '기록된 소송 이벤트가 없습니다.',
    noRoi: '기록된 비용 또는 회수 내역이 없습니다.',
    unitBillion: 'B', unitMillion: 'M',
    stages: {
      PRE_LITIGATION: '1. 소송 전',
      FIRST_INSTANCE: '2. 1심',
      APPEAL: '3. 항소심',
      ENFORCEMENT: '4. 강제집행',
      CLOSED: '5. 종결'
    },
    stageBreak: (f, a, e) => `1심 ${f}, 항소 ${a}, 집행 ${e}`,
    tipBreak: (f, e) => `• 1심 ${f} &nbsp;• 집행 ${e}`
  },
  th: {
    navHome: 'หน้าหลัก', navReports: 'รายงาน', navCases: 'คดีความ',
    navCustomers: 'ลูกค้า', navCalendar: 'ปฏิทินกฎหมาย', navSettings: 'ตั้งค่า',
    searchPlaceholder: 'ค้นหา...', refreshTitle: 'รีเฟรชข้อมูล',
    filterAllSub: '(ติดตามคดีฟ้องร้องและการบังคับคดี)',
    stageOpt1: '1. ก่อนฟ้องร้อง', stageOpt2: '2. ศาลชั้นต้น', stageOpt3: '3. ศาลอุทธรณ์',
    stageOpt4: '4. บังคับคดี', stageOpt5: '5. ปิดคดี/รับชำระแล้ว',
    resetFilter: '✕ ล้างตัวกรอง',
    alertStrip: 'ⓘ ประมาณ 10.2% ของลูกหนี้ AR | กลุ่มความเสี่ยงสูง (หนี้เสีย)',
    kpi1Label: 'มูลค่าฟ้องร้องรวม', kpi1Sub: '10.2% ของหนี้ค้างชำระ',
    kpi2Label: 'จำนวนคดีที่กำลังดำเนินการ',
    kpi3Label: 'อยู่ระหว่างบังคับคดี', kpi3Sub: 'ยึดทรัพย์และรับชำระจริง',
    kpi4Label: 'แจ้งเตือนกำหนดเวลาทางกฎหมาย', kpi4Sub: 'ค่าธรรมเนียมศาล วันนัดสืบพยาน วันครบกำหนดอุทธรณ์',
    caseUnit: 'คดี', caseShort: 'คดี', urgentUnit: 'เหตุการณ์ด่วน',
    mapTitle: 'แผนที่การกระจายคดีทั่วประเทศ', mapSub: 'Vietnam Case Distribution',
    btnMap: '🗺 แผนที่', btnBar: '📊 จังหวัดสูงสุด',
    stageTitle: 'ความคืบหน้า 5 ขั้นตอนคดี', stageSub: 'คลิกแต่ละขั้นตอนเพื่อกรองข้อมูล',
    all: 'ทั้งหมด', allRegions: 'ทุกพื้นที่',
    auditTitle: 'สถานะเอกสารและหลักฐาน', auditSub: 'Audit Checklist',
    donutReadyLbl: 'พร้อมฟ้อง',
    legMissingPrefix: 'เอกสารไม่ครบ:', legMissingSub: 'ขาด PO / หนังสือยืนยันยอดหนี้',
    legReadyPrefix: 'เอกสารครบพร้อมฟ้อง:', legReadySub: 'ครบตั้งแต่ 85% ขึ้นไป',
    donutLabels: ['ครบถ้วน', 'ไม่ครบ'],
    deadlineTitle: 'ตารางนัดศาลและกำหนดเวลาสัปดาห์นี้',
    noDeadlines: 'ไม่มีกำหนดเวลาด่วนใน 14 วันข้างหน้า',
    tableTitle: 'รายการคดีสำคัญ',
    tableSub: 'คลิกที่แถวเพื่อเปิดแฟ้มคดี 360°',
    thCode: 'รหัสคดี', thCustomer: 'ลูกค้า', thClaim: 'ยอดฟ้องร้อง',
    thCourt: 'ศาลที่รับฟ้อง', thStage: 'ขั้นตอน', thReadiness: 'ความพร้อมเอกสาร',
    thDeadline: 'กำหนดถัดไป', thStatus: 'สถานะ',
    tabChecklist: 'รายการเอกสาร', tabTimeline: 'ไทม์ไลน์คดี', tabRoi: 'ค่าใช้จ่าย & ROI',
    readinessBoxLbl: 'ระดับความพร้อมเอกสาร',
    allDocsReady: 'เอกสารสำคัญครบ 100% แล้ว',
    roiClaim: 'ยอดฟ้อง', roiCost: 'ค่าใช้จ่ายรวม', roiRecovered: 'ได้รับคืนแล้ว',
    chkOriginal: 'ครบ (ต้นฉบับ)', chkCopy: 'สำเนา', chkMissing: 'ขาด', chkNA: 'ไม่เกี่ยวข้อง',
    noEvents: 'ยังไม่มีประวัติเหตุการณ์คดี',
    noRoi: 'ยังไม่มีบันทึกค่าใช้จ่ายหรือยอดรับชำระ',
    unitBillion: 'B', unitMillion: 'M',
    stages: {
      PRE_LITIGATION: '1. ก่อนฟ้อง',
      FIRST_INSTANCE: '2. ศาลชั้นต้น',
      APPEAL: '3. อุทธรณ์',
      ENFORCEMENT: '4. บังคับคดี',
      CLOSED: '5. ปิดคดี'
    },
    stageBreak: (f, a, e) => `ชั้นต้น ${f}, อุทธรณ์ ${a}, บังคับคดี ${e}`,
    tipBreak: (f, e) => `• ชั้นต้น ${f} &nbsp;• บังคับคดี ${e}`
  }
};

let currentLang = localStorage.getItem('fs_lang') || localStorage.getItem('arsmart_lang') || 'vi';
if (!I18N[currentLang]) currentLang = 'vi';

const STAGES = [
  { key: 'PRE_LITIGATION', color: '#f59e0b' },
  { key: 'FIRST_INSTANCE', color: '#3b82f6' },
  { key: 'APPEAL',         color: '#6366f1' },
  { key: 'ENFORCEMENT',    color: '#2563eb' },
  { key: 'CLOSED',         color: '#e11d48' }
];
const STAGE_COLOR = Object.fromEntries(STAGES.map(s => [s.key, s.color]));

function stageLabel(key) {
  return (I18N[currentLang]?.stages && I18N[currentLang].stages[key]) || key;
}

function applyLanguage(lang) {
  currentLang = I18N[lang] ? lang : 'vi';
  localStorage.setItem('fs_lang', currentLang);
  localStorage.setItem('arsmart_lang', currentLang);
  document.documentElement.lang = currentLang;

  const sel = document.getElementById('langSelect');
  if (sel) sel.value = currentLang;

  const dict = I18N[currentLang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const k = el.getAttribute('data-i18n');
    if (dict[k] !== undefined) el.textContent = dict[k];
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const k = el.getAttribute('data-i18n-placeholder');
    if (dict[k] !== undefined) el.placeholder = dict[k];
  });
  document.querySelectorAll('[data-i18n-title]').forEach(el => {
    const k = el.getAttribute('data-i18n-title');
    if (dict[k] !== undefined) el.title = dict[k];
  });

  if (allCases.length) renderDashboard();
}

// Tọa độ GPS thật [lat, lng]
const PROVINCE_GPS = {
  'Hà Nội':          [21.0285, 105.8542],
  'Hải Phòng':       [20.8449, 106.6881],
  'Đà Nẵng':         [16.0544, 108.2022],
  'Đắk Lắk':         [12.6667, 108.0378],
  'Bình Dương':      [11.3254, 106.4770],
  'Đồng Nai':        [10.9574, 106.8427],
  'TP. Hồ Chí Minh': [10.8231, 106.6297],
  'Long An':         [10.5359, 106.4050],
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
  const d = I18N[currentLang];
  if (n >= 1e9) return (n / 1e9).toFixed(1) + d.unitBillion;
  if (n >= 1e6) return (n / 1e6).toFixed(0) + d.unitMillion;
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
  const d = I18N[currentLang];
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
  document.getElementById('kpiActiveCount').textContent = `${activeCases.length} ${d.caseUnit}`;
  document.getElementById('kpiStageBreakdown').textContent = d.stageBreak(cntFirst, cntAppeal, cntEnf);
  document.getElementById('kpiEnforcement').textContent = `${cntEnf} ${d.caseShort} | ${fmtVND(enfAmt)}`;
  document.getElementById('kpiUrgent').textContent = `${urgent.length} ${d.urgentUnit}`;

  document.getElementById('activeProvincePill').textContent = selectedProvince || d.allRegions;
  document.getElementById('activeStagePill').textContent = selectedStage ? stageLabel(selectedStage) : d.all;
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
  const d = I18N[currentLang];
  if (!vnMap) {
    vnMap = L.map('vnLeafletMap', { center: [15.8, 108.2], zoom: 5, scrollWheelZoom: false });
    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}', {
      attribution: 'Tiles &copy; Esri', maxZoom: 16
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
      color: '#ffffff', weight: 2, opacity: 1, fillOpacity: 0.78
    });

    circle.bindTooltip(`
      <div style="font-size:12px;line-height:1.4;">
        <strong>${prov}</strong><br/>
        ${st.count} ${d.caseShort} (${fmtVND(st.amount)})<br/>
        <span style="color:#64748b;">${d.tipBreak(st.first, st.enf)}</span>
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
      indexAxis: 'y', responsive: true, maintainAspectRatio: false,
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
  const d = I18N[currentLang];
  const wrap = document.getElementById('stageChevrons');
  wrap.innerHTML = STAGES.map(st => {
    const items = allCases.filter(c => c.stage === st.key);
    const amt = items.reduce((s, c) => s + Number(c.total_claim_amount || 0), 0);
    const activeCls = selectedStage === st.key ? 'active' : '';
    return `
      <div class="chev-col ${activeCls}" onclick="toggleStage('${st.key}')">
        <div class="chev-top">
          <div class="chev-cnt">${items.length} ${d.caseShort}</div>
          <div class="chev-amt">${fmtVND(amt)}</div>
        </div>
        <div class="chev-bar" style="background:${st.color}"></div>
        <div class="chev-lbl">${stageLabel(st.key)}</div>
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
  const d = I18N[currentLang];
  const ready = list.filter(c => c.readiness_pct >= 85).length;
  const missing = list.length - ready;
  const avgPct = list.length ? (list.reduce((s, c) => s + Number(c.readiness_pct || 0), 0) / list.length).toFixed(1) : 0;

  document.getElementById('donutPct').textContent = `${avgPct}%`;
  document.getElementById('legMissingCount').textContent = `${d.legMissingPrefix} ${missing} ${d.caseShort}`;
  document.getElementById('legReadyCount').textContent = `${d.legReadyPrefix} ${ready} ${d.caseShort}`;

  if (donutChartInst) donutChartInst.destroy();
  donutChartInst = new Chart(document.getElementById('readinessDonut'), {
    type: 'doughnut',
    data: {
      labels: d.donutLabels,
      datasets: [{
        data: [ready || 0.01, missing],
        backgroundColor: ['#2563eb', '#ef4444'],
        borderWidth: 2, borderColor: '#fff'
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false, cutout: '72%',
      plugins: { legend: { display: false } }
    }
  });
}

function renderDeadlines(list) {
  const d = I18N[currentLang];
  const el = document.getElementById('deadlineList');
  if (!list.length) {
    el.innerHTML = `<p class="card-sub">${d.noDeadlines}</p>`;
    return;
  }
  el.innerHTML = list.slice(0, 6).map(c => `
    <div class="deadline-item" onclick="openDrawer('${c.id}')">
      <div class="deadline-date">📅 ${c.next_deadline} — ${c.court_name || c.court_province}</div>
      <div class="deadline-title">${c.next_deadline_note || c.status_label || stageLabel(c.stage)}</div>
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
        <td>${stageLabel(c.stage).replace(/^\d+\.\s*/, '')}</td>
        <td>
          <div class="progress-bar"><div class="progress-fill" style="width:${c.readiness_pct}%;background:${barColor}"></div></div>
          <strong>${c.readiness_pct}%</strong>
          ${c.missing_docs_summary ? `<div class="card-sub" style="color:#dc2626">${c.missing_docs_summary}</div>` : ''}
        </td>
        <td>${c.next_deadline || '—'}</td>
        <td><span class="stage-badge st-${c.stage}">${stageLabel(c.stage).replace(/^\d+\.\s*/, '')}</span></td>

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
  const d = I18N[currentLang];
  activeCaseId = caseId;
  const c = allCases.find(x => x.id === caseId);
  if (!c) return;
  document.getElementById('dCode').textContent = c.case_code;
  document.getElementById('dCustomer').textContent = c.customer_name;
  document.getElementById('dCourt').textContent = `${c.court_name || ''} • ${c.court_province}`;
  document.getElementById('dReadiness').textContent = `${c.readiness_pct}%`;
  document.getElementById('dMissing').textContent = c.missing_docs_summary || d.allDocsReady;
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
  const d = I18N[currentLang];
  const { data } = await supabaseClient
    .from('legal_checklist_items').select('*').eq('case_id', caseId).order('is_required', { ascending: false });
  document.getElementById('dChecklistContainer').innerHTML = (data || []).map(item => `
    <div class="chk-row">
      <div><strong>${item.doc_type}</strong><div class="card-sub">${item.note || ''}</div></div>
      <select onchange="updateChecklistStatus('${item.id}', this.value)">
        <option value="ORIGINAL" ${item.status === 'ORIGINAL' ? 'selected' : ''}>${d.chkOriginal}</option>
        <option value="COPY" ${item.status === 'COPY' ? 'selected' : ''}>${d.chkCopy}</option>
        <option value="MISSING" ${item.status === 'MISSING' ? 'selected' : ''}>${d.chkMissing}</option>
        <option value="NA" ${item.status === 'NA' ? 'selected' : ''}>${d.chkNA}</option>
      </select>
    </div>
  `).join('');
}

async function updateChecklistStatus(itemId, newStatus) {
  const { error } = await supabaseClient
    .from('legal_checklist_items').update({ status: newStatus, updated_at: new Date().toISOString() }).eq('id', itemId);
  if (error) { alert('Error: ' + error.message); return; }
  await loadAllData();
  const updated = allCases.find(x => x.id === activeCaseId);
  if (updated) {
    document.getElementById('dReadiness').textContent = `${updated.readiness_pct}%`;
    document.getElementById('dMissing').textContent = updated.missing_docs_summary || I18N[currentLang].allDocsReady;
  }
}

async function loadTimeline(caseId) {
  const d = I18N[currentLang];
  const { data } = await supabaseClient
    .from('legal_events').select('*').eq('case_id', caseId).order('event_date', { ascending: false });
  document.getElementById('dTimelineContainer').innerHTML = (data && data.length)
    ? data.map(ev => `<div class="tl-item"><div class="tl-date">${ev.event_date} • ${ev.doc_number || ''}</div><div class="tl-title">${ev.event_title}</div><div class="card-sub">${ev.summary || ''}</div></div>`).join('')
    : `<p class="card-sub">${d.noEvents}</p>`;
}

async function loadROI(caseId) {
  const d = I18N[currentLang];
  const { data } = await supabaseClient
    .from('legal_costs_recoveries').select('*').eq('case_id', caseId).order('tx_date', { ascending: false });
  document.getElementById('dRoiList').innerHTML = (data && data.length)
    ? data.map(tx => `<div class="chk-row"><div><strong>${tx.category || tx.tx_type}</strong><div class="card-sub">${tx.tx_date} — ${tx.note || ''}</div></div><strong class="${tx.tx_type === 'COST' ? 'text-danger' : 'text-success'}">${tx.tx_type === 'COST' ? '-' : '+'}${fmtVND(tx.amount)}</strong></div>`).join('')
    : `<p class="card-sub">${d.noRoi}</p>`;
}

async function initLegalSmart() {
  applyLanguage(currentLang);
  const { data: { session } } = await supabaseClient.auth.getSession();
  if (!session) {
    window.location.href = 'https://hub.financesmart-money.com';
    return;
  }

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

  await loadAllData();
}

window.addEventListener('DOMContentLoaded', initLegalSmart);
