"use strict";

// Chỉ tính theo trọng số khi có đủ hai điểm thành phần.
function weightedMarks(mid, end) {
  return {mid, end, total: Math.round(mid * 4 + end * 6) / 10};
}

const semesters = [
  {
    year: 2025, term: 'HKC',
    courses: [
      ['LAB101', 'Thiết kế tương tác', 'Interaction Design', 3, weightedMarks(7.4, 8.8)],
      ['LAB102', 'Kể chuyện bằng dữ liệu', 'Data Storytelling', 3, weightedMarks(6.7, 8.1)],
      ['LAB103', 'Truyền thông số', 'Digital Communication', 2, weightedMarks(8.6, 9.2)],
      ['LAB104', 'Tư duy hệ thống', 'Systems Thinking', 3, weightedMarks(7.0, 8.4)]
    ]
  },
  {
    year: 2026, term: 'HKD',
    courses: [
      ['LAB201', 'Thiết kế dịch vụ', 'Service Design', 3, weightedMarks(8.2, 9.4)],
      ['LAB202', 'Kỹ thuật trình bày', 'Presentation Skills', 2, weightedMarks(7.9, 8.7)],
      ['LAB203', 'Quản lý dự án số', 'Digital Project Management', 4, weightedMarks(6.6, 7.8)]
    ]
  },
  {
    year: 2026, term: 'HKC',
    courses: [
      ['ACC507204', 'Kế toán tài chính căn bản', 'Fundamentals of Financial Accounting', 3, {total: 9.0}],
      ['ACC507205', 'Thông tin chi phí phục vụ ra quyết định', 'Cost Information for Decision Making', 3, {mid: 8.5, total: 9.3}],
      ['FIN505043', 'Tài chính doanh nghiệp', 'Corporate Finance', 3, {mid: 8.5, total: 9.3}],
      ['MAN502281', 'Phương pháp nghiên cứu (COB)', 'Research Methods (COB)', 3, {mid: 8.0, total: 8.3}]
    ]
  }
];

const gradeKey = [
  ['Cấm thi', 'Exam barred', 'CT'], ['Hoãn thi', 'Deferred exam', 'I'],
  ['Điểm miễn', 'Exemption', 'M'], ['Điểm chuyển', 'Transfer credit', 'R'],
  ['Rút học phần', 'Withdrawal', 'RT'], ['Vắng thi', 'Absent', 'VT'],
  ['Chưa đủ dữ liệu đánh giá', 'Incomplete assessment', 'X'],
  ['Điểm đạt', 'Pass', 'D'], ['Không đạt', 'Fail', 'K'],
  ['Điểm miễn', 'Exemption', 'R'], ['Điểm đạt', 'Pass', 'P'],
  ['Điểm chuyển đạt', 'Transferred pass', 'P']
];
const filters = {year: '0', term: '0', scale: '10', view: 'student'};
const gradeNotice = () => t('Điểm tự nhập · Không có giá trị xác nhận', 'Self-reported grades · Unofficial');
const gradeBands = [[9,'A+',4], [8.5,'A',4], [8,'B+',3.5], [7,'B',3],
  [6.5,'C+',2.5], [5.5,'C',2], [5,'D+',1.5], [4,'D',1], [0,'F',0]];

function getCourse([code, vi, en, credits, {mid, end, total}]) {
  const [, letter, points] = gradeBands.find(([minimum]) => total >= minimum);
  return {code, name: t(vi, en), credits, mid, end, letter, total, points, passed: total >= 4};
}

function matchingSemesters() {
  return semesters.filter(s =>
    (filters.year === '0' || String(s.year) === filters.year) &&
    (filters.term === '0' || s.term === filters.term));
}

function score(n, precision = 1) {
  return n.toLocaleString(english ? 'en-US' : 'vi-VN',
    {minimumFractionDigits: precision, maximumFractionDigits: precision});
}

function markControl(id, label, key, items, width) {
  return `<div class="col-md-${width} form-group">
    <label for="${id}">${label}</label>
    <select id="${id}" class="form-control" data-filter="${key}">
      ${items.map(([value, text]) => `<option value="${value}" ${String(value) === filters[key] ? 'selected' : ''}>${text}</option>`).join('')}
    </select>
  </div>`;
}

function marksPage() {
  const all = ['0', t('Tất cả', 'All')];
  const years = Array.from({length: 10}, (_, i) => [2032 - i, 2032 - i]);
  const terms = [['HKD', t('Học kỳ đầu', 'First term')], ['HKG', t('Học kỳ giữa', 'Middle term')],
    ['HKC', t('Học kỳ cuối', 'Final term')], all];
  return `<div class="form-inline col-md-12 magin-bottom-5px">
    <div class="row"><div class="col-md-6 form-group">
      <label for="ddlStudyProgram">${t('Chương trình đào tạo', 'Study programme')}</label>
      <select class="form-control" id="ddlStudyProgram"><option>${t('Tất cả học phần', 'All courses')}</option></select>
    </div></div>
    <br>
    <div class="row">
      ${markControl('ddlYearStudy', t('Năm học', 'Year'), 'year', [...years, all], 3)}
      ${markControl('ddlTermID', t('Học kỳ', 'Term'), 'term', terms, 4)}
      ${markControl('ddlHeDiem', t('Hệ điểm', 'Scale'), 'scale', [[10,10],[4,4]], 3)}
    </div>
    <div class="row">
      <div class="col-md-12 form-group mark-actions">
        <button type="button" class="btn btn-link" id="print">[${t('In', 'Print')}]</button>
        <button type="button" class="btn btn-link" id="export">[${t('Xuất excel', 'Export to Excel')}]</button>
      </div>
    </div>
  </div>
  <div class="clearfix"></div><hr class="hr-5">
  <div class="mark-views">
    <label><input id="checkXemDiemSV" data-filter="view" name="Marks" type="radio" value="student" ${filters.view === 'student' ? 'checked' : ''}>
      <span>${t('Xem điểm SV', 'Student results')}</span></label>
    <label><input id="checkXemDiemTheoChuongTrinh" data-filter="view" name="Marks" type="radio" value="curriculum" ${filters.view === 'curriculum' ? 'checked' : ''}>
      <span>${t('Xem điểm theo CTĐT', 'Results by programme')}</span></label>
  </div>
  <hr class="hr-5"><div class="clearfix"></div>
  <div id="grade-key" class="smallTxt config-alert container-fluid">
    <table class="table table-hover table-bordered">
      <thead><tr><th>${t('Ý nghĩa - Tên điểm', 'Description')}</th><th>${t('Điểm chữ', 'Letter grade')}</th><th>${t('Ghi chú', 'Notes')}</th></tr></thead>
      <tbody>${gradeKey.map(([vi, en, key]) => `<tr><td>${t(vi,en)}</td><td class="text-center">${key}</td><td></td></tr>`).join('')}</tbody>
    </table>
  </div>
  <div id="results" aria-live="polite"></div>`;
}

function statusText(passed) {
  return passed ? t('Học phần đậu', 'Passed') : t('Học phần rớt', 'Failed');
}

function statusIcon(passed) {
  const name = statusText(passed);
  return `<img width="15" src="assets/${passed ? 'Dau' : 'Rot'}.png" alt="${name}" title="${name}">`;
}

function rowDetail(course) {
  const text = `${t('Chi tiết', 'Details')} – ${course.name}`;
  return `<td class="hidden-print">
    <button type="button" class="detail-btn" aria-label="${text}" title="${text}" data-course="${course.code}">
      <img width="17" src="assets/detail.png" alt="">
    </button>
  </td>`;
}

function semesterSummary(items, cumulative, field) {
  const credits = rows => rows.reduce((sum, row) => sum + row.credits, 0);
  const earned = rows => credits(rows.filter(c => c.passed));
  const average = rows => score(rows.reduce((sum, row) => sum + row[field] * row.credits, 0) / credits(rows), 2);
  return `<tr class="summary-row"><td colspan="3">
      - ${t('ĐVHT Đạt Học Kỳ', 'Credits earned this term')}: ${earned(items)}<br>
      - ${t('Điểm TB Học Kỳ', 'Term average')}: ${average(items)}<br>
      - ${t('Điểm Rèn Luyện HK', 'Conduct score')}: —
    </td><td colspan="5">
      - ${t('Tổng số ĐVHT Tlũy/Số ĐK', 'Credits earned / registered')}: ${earned(cumulative)}/${credits(cumulative)}<br>
      - ${t('Điểm TB chung', 'Overall average')}: ${average(cumulative)}
    </td><td class="hidden-print"></td></tr>`;
}

function studentRows(visible) {
  const field = filters.scale === '10' ? 'total' : 'points';
  const accumulated = [];
  return semesters.map(s => {
    const courses = s.courses.map(getCourse);
    accumulated.push(...courses);
    if (!visible.includes(s)) return '';
    return `<tr class="term-row"><td colspan="8">${t('Năm học', 'Year')}: ${s.year} - ${t('Học kỳ', 'Term')}: ${s.term}</td><td class="hidden-print"></td></tr>
      ${courses.map((c, i) => `<tr class="course-row">
        <td>${i + 1}</td><td>${c.code}</td><td>${c.name}</td><td>${c.credits}</td>
        <td>${score(c[field])}</td><td>${c.letter}</td><td>${statusIcon(c.passed)}</td>
        <td></td>${rowDetail(c)}</tr>`).join('')}
      ${semesterSummary(courses, accumulated, field)}`;
  }).join('');
}

function curriculumRows(visible) {
  return visible.map(s => `<tr class="term-row"><td colspan="9">${s.year} / ${s.term}</td><td class="hidden-print"></td></tr>
    <tr class="group-row"><td colspan="9">${t('Bắt Buộc', 'Required')}</td><td class="hidden-print"></td></tr>
    ${s.courses.map(getCourse).map((c,i) => `<tr class="course-row">
      <td>${i+1}</td><td>${c.code}</td><td>${c.name}</td><td>${c.credits}</td><td></td>
      <td>${score(c.total)}</td><td>${score(c.points)}</td><td>${c.letter}</td>
      <td>${statusIcon(c.passed)}</td>${rowDetail(c)}</tr>`).join('')}`).join('');
}

function renderResults() {
  const visible = matchingSemesters();
  const curriculum = filters.view === 'curriculum';
  const main = [t('STT','No.'),t('Mã LHP','Code'),t('Tên HP','Course'),t('Số TC','Credits')];
  const mark = t('Điểm','Score'), grade = t('Điểm chữ','Grade'), outcome = t('Kết quả','Result');
  const detail = t('Chi tiết','Details');
  const headings = curriculum
    ? `<tr>${[...main, t('Môn tương đương','Equivalent course')].map(x => `<th rowspan="2">${x}</th>`).join('')}
      <th colspan="3">${t('Điểm số','Scores')}</th><th rowspan="2">${outcome}</th><th rowspan="2" class="hidden-print">${detail}</th>
      </tr><tr><th>${mark}</th><th>${t('Điểm 4','4-point')}</th><th>${grade}</th></tr>`
    : `<tr>${[...main, mark, grade, outcome, t('Ghi chú','Notes')].map(x => `<th>${x}</th>`).join('')}<th class="hidden-print">${detail}</th></tr>`;
  const key = `<div class="alert alert-info smallTxt config-alert">
    <strong><u>${t('Ghi chú:', 'Note:')}</u></strong><br>
    ${t('_Những môn có dấu (*) sẽ không tính điểm trung bình mà chỉ là môn điều kiện.', 'Courses marked (*) do not count towards the average.')}<br>
    <div>${statusIcon(true)} =&gt; ${statusText(true)}</div><div>${statusIcon(false)} =&gt; ${statusText(false)}</div>
  </div>`;
  $('#export').disabled = !visible.length;
  $('#results').innerHTML = visible.length ? `${curriculum ? '' : key}
    <div class="table-viewport" tabindex="0" role="region" aria-label="${t('Bảng điểm', 'Grades')}">
      <table class="table-hover ${curriculum ? 'table table-bordered curriculum' : 'marks-table'}">
        <caption class="data-caption">${gradeNotice()}</caption>
        <thead>${headings}</thead><tbody>${curriculum ? curriculumRows(visible) : studentRows(visible)}</tbody>
      </table>
    </div>` : `<div class="alert alert-info">${t('Không có học phần trong kỳ đã chọn.', 'No courses match this selection.')}</div>`;
}

function showCourse(code) {
  const c = semesters.flatMap(s => s.courses).map(getCourse).find(course => course.code === code);
  if (!c) return;
  const items = [];
  const showWeights = c.end != null;
  if (c.mid != null) items.push([t('Thi giữa học phần', 'Midterm exam'), '40%', score(c.mid)]);
  if (c.end != null) items.push([t('Thi cuối học phần', 'Final exam'), '60%', score(c.end)]);
  items.push([t('Tổng kết', 'Total'), '100%', `${score(c.total)} (${c.letter})`]);
  openDetail(t('Chi tiết điểm học phần', 'Course results'), `<p><b>${c.code} – ${c.name}</b></p>
    <table class="table table-bordered">
      <thead><tr><th>${t('Thành phần', 'Assessment')}</th>${showWeights ? `<th>${t('Trọng số', 'Weight')}</th>` : ''}<th>${t('Điểm', 'Score')}</th></tr></thead>
      <tbody>${items.map(([part, weight, value]) => `<tr><td>${part}</td>${showWeights ? `<td class="text-center">${weight}</td>` : ''}<td class="text-center">${value}</td></tr>`).join('')}</tbody>
    </table>`, gradeNotice());
}

function exportResults() {
  const both = filters.view === 'curriculum';
  const columns = both ? ['total', 'points'] : [filters.scale === '10' ? 'total' : 'points'];
  const header = [t('Năm học','Year'), t('Học kỳ','Term'), t('Mã LHP','Code'), t('Tên HP','Course'), t('Số TC','Credits'),
    ...columns.map(field => `${t('Điểm','Score')} / ${field === 'total' ? 10 : 4}`), t('Điểm chữ','Grade'), t('Kết quả','Result')];
  const rows = matchingSemesters().flatMap(s => s.courses.map(getCourse).map(c =>
    [s.year, s.term, c.code, c.name, c.credits, ...columns.map(key => c[key]), c.letter, statusText(c.passed)]));
  downloadWorkbook([header, ...rows], english, gradeNotice());
}

