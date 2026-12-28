"use strict";

// Mỗi dòng gồm mã, tên Việt/Anh, số tín chỉ và dữ liệu điểm (nếu có).
// Giữ riêng điểm ban đầu và điểm tự nhập để đối chiếu trong phần chi tiết.
const semesters = [
  {
    year: 2025, term: 'HKC', conduct: 57,
    courses: [
      ['ADM535018', 'Sinh hoạt lớp hk1.1[1]', 'Class meeting hk1.1[1]', 0, {conditional: true}],
      ['ADM535019', 'Sinh hoạt lớp hk1.2[2]', 'Class meeting hk1.2[2]', 0, {conditional: true}],
      ['ECO501097', 'Kinh tế vi mô', 'Microeconomics', 3, {total: 6.3}],
      ['ENG513154', 'Tiếng Anh tổng quát', 'General English', 4, {total: 6.7}],
      ['INS536001', 'Phí Bảo hiểm Y tế và tai nạn', 'Health and accident insurance fee', 0, {conditional: true}],
      ['LAW511070', 'Luật kinh doanh', 'Business Law', 3, {total: 9.0}],
      ['MAT508133', 'Toán ứng dụng', 'Applied Mathematics', 3, {total: 8.1}],
      ['TEC550062', 'Tư duy thiết kế', 'Design Thinking', 2, {total: 8.2}]
    ]
  },
  {
    year: 2026, term: 'HKD', conduct: 55,
    courses: [
      ['ACC507069', 'Nguyên lý kế toán', 'Principles of Accounting', 3, {total: 7.4}],
      ['ADM535020', 'Sinh hoạt lớp hk2.1[3]', 'Class meeting hk2.1[3]', 0, {conditional: true}],
      ['BUS503272', 'Nhập môn tâm lý học', 'Introduction to Psychology', 2, {total: 7.5}],
      ['ECO501098', 'Kinh tế vĩ mô', 'Macroeconomics', 3, {total: 7.6}],
      ['ECO501222', 'Phát triển bền vững', 'Sustainable Development', 2, {total: 9.5}],
      ['ENG513197', 'Tiếng Anh lĩnh vực Kinh doanh (HP1)', 'Business English (Part 1)', 3, {total: 9.2}],
      ['INS536002', 'Phí bảo hiểm y tế', 'Health insurance fee', 0, {conditional: true}],
      ['MAT508135', 'Thống kê ứng dụng', 'Applied Statistics', 3, {total: 7.3}],
      ['PHI510023', 'Triết học Mác LêNin', 'Marxist-Leninist Philosophy', 3, {total: 7.3}],
      ['PHY514001', 'GDTC1 - Bóng bàn CB', 'Physical Education 1 - Basic Table Tennis', 1, {conditional: true, total: 9.4}],
      ['PHY514007', 'GDTC2 - Bóng bàn NC', 'Physical Education 2 - Advanced Table Tennis', 2, {conditional: true, total: 9.4}],
      ['SDE599001', 'Giáo dục quốc phòng - an ninh', 'National Defence and Security Education', 5, {conditional: true}]
    ]
  },
  {
    year: 2026, term: 'HKC',
    courses: [
      ['ACC507204', 'Kế toán tài chính căn bản', 'Fundamentals of Financial Accounting', 3, {total: 6.6, simulated: {total: 9.0}}],
      ['ACC507205', 'Thông tin chi phí phục vụ ra quyết định', 'Cost Information for Decision Making', 3, {mid: 2.6, total: 6.3, simulated: {mid: 8.5, total: 9.3}}],
      ['ADM535021', 'Sinh hoạt lớp hk3.1[4]', 'Class meeting hk3.1[4]', 0, {conditional: true}],
      ['ENG513198', 'Tiếng Anh lĩnh vực Kinh doanh (HP2)', 'Business English (Part 2)', 3],
      ['FIN505043', 'Tài chính doanh nghiệp', 'Corporate Finance', 3,
        {mid: 6.0, end: 10.0, midWeight: 50, total: 8.0, simulated: {mid: 8.5, total: 9.3}}],
      ['MAN502281', 'Phương pháp nghiên cứu (COB)', 'Research Methods (COB)', 3, {mid: 3.4, total: 6.0, simulated: {mid: 8.0, total: 8.3}}],
      ['POL510024', 'Kinh tế chính trị Mác LêNin', 'Marxist-Leninist Political Economy', 2, {total: 6.8}],
      ['POL510025', 'Chủ nghĩa xã hội khoa học', 'Scientific Socialism', 2],
      ['TAX504052', 'Hệ thống thuế Việt Nam', 'Vietnamese Tax System', 3, {total: 9.6}]
    ]
  },
  {
    year: 2027, term: 'HKD',
    courses: [
      ['ACC507155', 'Hệ thống thông tin kế toán', 'Accounting Information Systems', 3],
      ['ACC507156', 'Phân tích báo cáo tài chính', 'Financial Statement Analysis', 3],
      ['ACC507157', 'Kiểm toán căn bản', 'Auditing Fundamentals', 3],
      ['ACC507162', 'Kiểm toán báo cáo tài chính', 'Financial Statement Auditing', 3],
      ['ACC507207', 'Kế toán tài chính theo IFRS', 'Financial Accounting under IFRS', 3],
      ['ACC507208', 'Kế toán quản trị', 'Management Accounting', 3],
      ['ACC507210', 'Kế toán tài chính Việt Nam', 'Vietnamese Financial Accounting', 3],
      ['ADM535022', 'Sinh hoạt lớp hk4.1[5]', 'Class meeting hk4.1[5]', 0, {conditional: true}],
      ['INS536002', 'Phí bảo hiểm y tế', 'Health insurance fee', 0, {conditional: true}]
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
const gradeBands = [[9,'A+',4], [8.5,'A',4], [8,'B+',3.5], [7,'B',3],
  [6.5,'C+',2.5], [5.5,'C',2], [5,'D+',1.5], [4,'D',1], [0,'F',0]];

function gradeFor(total) {
  if (!Number.isFinite(total)) return {letter: '', points: null, passed: null};
  const [, letter, points] = gradeBands.find(([minimum]) => total >= minimum);
  return {letter, points, passed: total >= 4};
}

function getCourse([code, vi, en, credits, data = {}]) {
  const {conditional = false, simulated} = data;
  const {mid, total} = simulated ?? data;
  return {
    code, name: t(vi, en) + (conditional ? ' *' : ''), credits, conditional,
    mid, total, ...gradeFor(total),
    original: simulated ? data : null
  };
}

function matchingSemesters() {
  return semesters.filter(s =>
    (filters.year === '0' || String(s.year) === filters.year) &&
    (filters.term === '0' || s.term === filters.term));
}

function score(n, precision = 1) {
  if (!Number.isFinite(n)) return '';
  return n.toLocaleString('en-US',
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
  <div id="results" aria-live="polite"></div>
  <p class="grade-note"><strong>*</strong> ${t('Môn điều kiện không tính vào điểm trung bình. Ô trống là học phần chưa có điểm.',
    'Courses marked with an asterisk are excluded from averages. Blank scores are pending.')}</p>
  <details id="grade-key" class="smallTxt">
    <summary>${t('Ký hiệu điểm', 'Grade key')}</summary>
    <p>${statusIcon(true)} ${statusText(true)} &nbsp; ${statusIcon(false)} ${statusText(false)}</p>
    <table class="table table-hover table-bordered">
      <thead><tr><th>${t('Ý nghĩa - Tên điểm', 'Description')}</th><th>${t('Điểm chữ', 'Letter grade')}</th></tr></thead>
      <tbody>${gradeKey.map(([vi, en, key]) => `<tr><td>${t(vi,en)}</td><td class="text-center">${key}</td></tr>`).join('')}</tbody>
    </table>
  </details>`;
}

function statusText(passed) {
  if (passed == null) return '';
  return passed ? t('Học phần đậu', 'Passed') : t('Học phần rớt', 'Failed');
}

function statusIcon(passed) {
  if (passed == null) return '';
  const name = statusText(passed);
  return `<img width="15" src="assets/${passed ? 'Dau' : 'Rot'}.png" alt="${name}" title="${name}">`;
}

function rowDetail(course, semester) {
  const text = `${t('Chi tiết', 'Details')} – ${course.name} (${semester.term} ${semester.year})`;
  return `<td class="hidden-print">
    <button type="button" class="detail-btn" aria-label="${text}" title="${text}"
      data-course="${course.code}" data-semester="${semester.year}-${semester.term}">
      <img width="17" src="assets/detail.png" alt="">
    </button>
  </td>`;
}

function semesterSummary(items, cumulative, field, conduct) {
  const credits = rows => rows.reduce((sum, row) => sum + row.credits, 0);
  const earned = rows => credits(rows.filter(c => c.passed));
  const average = rows => {
    const weight = credits(rows);
    if (!weight) return '';
    return score(rows.reduce((sum, row) => sum + row[field] * row.credits, 0) / weight, 2);
  };
  return `<tr class="summary-row"><td colspan="3">
      - ${t('ĐVHT Đạt Học Kỳ', 'Credits earned this term')}: ${items.length ? earned(items) : ''}<br>
      - ${t('Điểm TB Học Kỳ', 'Term average')}: ${average(items)}<br>
      - ${t('Điểm Rèn Luyện HK', 'Conduct score')}: ${score(conduct, 2)}
    </td><td colspan="5">
      - ${t('Tổng số ĐVHT Tlũy/Số ĐK', 'Credits earned / registered')}: ${earned(cumulative)}/${credits(cumulative)}<br>
      - ${t('Điểm TB chung', 'Overall average')}: ${average(cumulative)}
    </td><td class="hidden-print"></td></tr>`;
}

function gradeComparison(course) {
  if (!course.original) return '';
  const onFourPointScale = filters.view === 'student' && filters.scale === '4';
  const before = onFourPointScale ? gradeFor(course.original.total).points : course.original.total;
  const after = onFourPointScale ? course.points : course.total;
  return `${score(before)} → ${score(after)}`;
}

function courseRows(semester, courses, curriculum) {
  const field = filters.scale === '10' ? 'total' : 'points';
  return courses.map((c, i) => `<tr class="course-row">
    <td>${i + 1}</td><td>${c.code}</td><td>${c.name}</td><td>${c.credits}</td>
    ${curriculum
      ? `<td></td><td>${score(c.total)}</td><td>${score(c.points)}</td>`
      : `<td>${score(c[field])}</td>`}
    <td>${c.letter}</td><td>${statusIcon(c.passed)}</td>
    <td class="grade-source"><span class="visible-print-inline">${gradeComparison(c)}</span></td>${rowDetail(c, semester)}
  </tr>`).join('');
}

function studentRows(visible) {
  const field = filters.scale === '10' ? 'total' : 'points';
  const accumulated = [];
  return semesters.map(s => {
    const courses = s.courses.map(getCourse);
    // Bộ lọc chỉ đổi các kỳ hiển thị, không làm mất điểm tích lũy từ kỳ trước.
    const counted = courses.filter(c => !c.conditional && Number.isFinite(c.total));
    accumulated.push(...counted);
    if (!visible.includes(s)) return '';
    return `<tr class="term-row"><td colspan="8">${t('Năm học', 'Year')}: ${s.year} - ${t('Học kỳ', 'Term')}: ${s.term}</td><td class="hidden-print"></td></tr>
      ${courseRows(s, courses, false)}
      ${semesterSummary(counted, accumulated, field, s.conduct)}`;
  }).join('');
}

function curriculumRows(visible) {
  return visible.map(s => `<tr class="term-row"><td colspan="10">${s.year} / ${s.term}</td><td class="hidden-print"></td></tr>
    <tr class="group-row"><td colspan="10">${t('Bắt Buộc', 'Required')}</td><td class="hidden-print"></td></tr>
    ${courseRows(s, s.courses.map(getCourse), true)}`).join('');
}

function renderResults() {
  const visible = matchingSemesters();
  const curriculum = filters.view === 'curriculum';
  const main = [t('STT','No.'),t('Mã LHP','Code'),t('Tên HP','Course'),t('Số TC','Credits')];
  const mark = t('Điểm','Score'), grade = t('Điểm chữ','Grade'), outcome = t('Kết quả','Result');
  const detail = t('Chi tiết','Details'), note = t('Ghi chú','Notes');
  const studentHeadings = [...main, mark, grade, outcome, note, detail];
  const shortHeadings = {Credits: 'Cr.', Result: 'Pass', Notes: 'Note', Details: 'Info'};
  const headings = curriculum
    ? `<tr>${[...main, t('Môn tương đương','Equivalent course')].map(x => `<th rowspan="2">${x}</th>`).join('')}
      <th colspan="3">${t('Điểm số','Scores')}</th><th rowspan="2">${outcome}</th><th rowspan="2">${note}</th><th rowspan="2" class="hidden-print">${detail}</th>
      </tr><tr><th>${mark}</th><th>${t('Điểm 4','4-point')}</th><th>${grade}</th></tr>`
    : `<tr>${studentHeadings.map(name => {
        const short = shortHeadings[name];
        const label = short ? `<span class="full-heading">${name}</span><abbr title="${name}">${short}</abbr>` : name;
        return `<th${name === detail ? ' class="hidden-print"' : ''}>${label}</th>`;
      }).join('')}</tr>`;
  $('#export').disabled = !visible.length;
  $('#results').innerHTML = visible.length ? `
    <div class="table-viewport" tabindex="0" role="region" aria-label="${t('Bảng điểm', 'Grades')}">
      <table class="table-hover ${curriculum ? 'table table-bordered curriculum' : 'marks-table'}">
        <thead>${headings}</thead><tbody>${curriculum ? curriculumRows(visible) : studentRows(visible)}</tbody>
      </table>
    </div>` : `<div class="alert alert-info">${t('Không có học phần trong kỳ đã chọn.', 'No courses match this selection.')}</div>`;
}

function assessmentTable({mid, end, midWeight, total, simulated} = {}) {
  const headings = [t('STT', 'No.'), t('Tên thành phần', 'Assessment'), t('Trọng số', 'Weight'),
    ...[1, 2, 3].map(n => t(`Điểm lần ${n}`, `Attempt ${n}`))];
  const rows = [];
  if (mid != null) rows.push([t('Điểm Thi giữa học phần', 'Midterm exam'), midWeight, mid]);
  if (end != null) rows.push([t('Điểm thi kết thúc học phần', 'Final exam'), midWeight == null ? null : 100 - midWeight, end]);

  // Chỉ dùng điểm thành phần đã có, không coi điểm tự nhập là lần thi khác.
  const totalLabel = simulated ? t('Điểm tổng kết ban đầu', 'Original overall grade') : t('Điểm tổng kết', 'Overall grade');
  const body = rows.length ? rows.map(([name, weight, mark], i) => `<tr>
      <td>${i + 1}</td><td>${name}</td><td>${weight == null ? '' : weight + '%'}</td>
      <td>${score(mark, 2)}</td><td></td><td></td>
    </tr>`).join('') : `<tr><td colspan="6">${total == null
      ? t('Học phần này chưa có điểm.', 'No grade is available yet.')
      : `${totalLabel}: ${score(total, 2)} (${gradeFor(total).letter})`}</td></tr>`;
  return `<table class="assessment-table" aria-labelledby="detail-title">
    <thead><tr>${headings.map(name => `<th scope="col">${name}</th>`).join('')}</tr></thead>
    <tbody>${body}</tbody>
  </table>`;
}

function courseComparison({original, mid, total}) {
  if (!original) return '';
  const result = n => `${score(n)} (${gradeFor(n).letter})`;
  return `<details class="course-comparison">
    <summary>${t('Đối chiếu điểm', 'Compare grades')}</summary>
    <table class="table table-bordered">
      <thead><tr><th>${t('Thành phần', 'Assessment')}</th><th>${t('Điểm ban đầu', 'Original grade')}</th>
        <th>${t('Điểm hiển thị', 'Displayed grade')}</th></tr></thead>
      <tbody>
        ${mid == null ? '' : `<tr><td>${t('Giữa học phần', 'Midterm')}</td><td>${score(original.mid)}</td><td>${score(mid)}</td></tr>`}
        <tr><td>${t('Tổng kết', 'Total')}</td><td>${result(original.total)}</td><td>${result(total)}</td></tr>
      </tbody>
    </table>
  </details>`;
}

function showCourse(code, semesterKey) {
  const semester = semesters.find(s => `${s.year}-${s.term}` === semesterKey);
  const row = semester?.courses.find(([id]) => id === code);
  if (!row) return;
  const course = getCourse(row);
  const note = course.conditional ? `<p>${t('* Môn điều kiện, không tính điểm trung bình.', '* Excluded from averages.')}</p>` : '';
  openDetail(t(row[1], row[2]), assessmentTable(row[4]) + courseComparison(course) + note, 'course');
}

function exportResults() {
  const both = filters.view === 'curriculum';
  const columns = both ? ['total', 'points'] : [filters.scale === '10' ? 'total' : 'points'];
  const header = [t('Năm học','Year'), t('Học kỳ','Term'), t('Mã LHP','Code'), t('Tên HP','Course'), t('Số TC','Credits'),
    ...columns.map(field => `${t('Điểm','Score')} / ${field === 'total' ? 10 : 4}`), t('Điểm chữ','Grade'), t('Kết quả','Result'), t('Ghi chú','Notes')];
  const rows = matchingSemesters().flatMap(s => s.courses.map(getCourse).map(c =>
    [s.year, s.term, c.code, c.name, c.credits, ...columns.map(key => c[key]), c.letter, statusText(c.passed),
      c.conditional ? t('Môn điều kiện, không tính vào điểm trung bình', 'Excluded from averages') : gradeComparison(c)]));
  downloadWorkbook([header, ...rows], english);
}

