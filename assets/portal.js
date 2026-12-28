'use strict';

const $ = selector => document.querySelector(selector);
let english = new URLSearchParams(location.search).get('lang') === 'en';
const t = (vi, en) => english ? en : vi;
const escapeText = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const modal = $('#detail');
const collapsed = new Set();
const sections = [
  ['Trang cá nhân', 'Personal page', [
    ['thong-tin-ca-nhan', 'Thông tin cá nhân', 'Personal information'],
    ['thong-bao', 'Thông báo', 'Announcements']
  ]],
  ['Tra cứu thông tin', 'Information', [
    ['chuong-trinh', 'Chương trình đào tạo', 'Study programme'],
    ['LichHoc', 'Lịch học', 'Class schedule'],
    ['LichThi', 'Lịch thi', 'Exam schedule'],
    ['QuyetDinh', 'Quyết định sinh viên', 'Student decisions'],
    ['ChuyenCan', 'Chuyên cần', 'Attendance'],
    ['RenLuyen', 'Kết quả rèn luyện', 'Conduct results'],
    ['ket-qua-hoc-tap', 'Kết quả học tập', 'Academic results'],
    ['TaiChinh', 'Tài chính sinh viên', 'Student finances'],
    ['HoaDon', 'Chi tiết hóa đơn', 'Invoice details'],
    ['DangKy', 'Xem kết quả đăng ký học phần', 'Course registration results'],
    ['ChinhSach', 'Học bổng, Chính sách, Miễn giảm, Trợ cấp', 'Scholarships, policies, waivers and grants'],
    ['TuongDuong', 'Học phần tương đương', 'Equivalent courses']
  ]],
  ['Chức năng trực tuyến', 'Online services', [
    ['DoiTac', 'Đăng ký trường đối tác', 'Partner school registration'],
    ['RutHocPhan', 'Đăng ký rút học phần', 'Course withdrawal'],
    ['ThiGhep', 'Đăng ký thi ghép', 'Joint exam registration'],
    ['LeTotNghiep', 'Đăng ký tham dự lễ tốt nghiệp', 'Graduation ceremony registration'],
    ['ChuyenNganh', 'Đăng ký chuyên ngành', 'Major registration'],
    ['TuChon', 'Khảo sát nhu cầu học môn tự chọn', 'Elective demand survey'],
    ['NhuCau', 'Khảo sát nhu cầu học', 'Course demand survey'],
    ['ThuHai', 'Đăng ký CTĐT thứ hai', 'Second programme registration'],
    ['CaoHoc', 'Ghi danh ngành cao học', 'Graduate programme enrolment'],
    ['DKHP', 'Đăng ký học phần', 'Course registration'],
    ['TotNghiep', 'Kết quả xét tốt nghiệp', 'Graduation results'],
    ['ThaoLuan', 'Ý kiến - Thảo Luận', 'Discussion'],
    ['DanhGia', 'Đánh giá điểm rèn luyện', 'Conduct assessment'],
    ['NgoaiTru', 'Ngoại trú sinh viên', 'Off-campus residence'],
    ['GopY', 'Liên hệ - góp ý', 'Contact and feedback'],
    ['ChungChi', 'Nộp chứng chỉ', 'Certificate submission'],
    ['TraLichThi', 'Tra cứu lịch thi', 'Exam schedule lookup'],
    ['HocBong', 'Học bổng', 'Scholarships'],
    ['XacNhan', 'Giấy xác nhận - bảng điểm điện tử', 'Certificates and electronic transcripts']
  ]]
];

const available = new Set(['thong-bao','thong-tin-ca-nhan','ket-qua-hoc-tap','chuong-trinh']);
function currentRoute() {
  const route = location.hash.slice(1);
  if (route === 'ThongTin') return 'thong-tin-ca-nhan';
  return available.has(route) ? route : 'thong-bao';
}
const unreadCount = () => notices.filter(n => !n.read).length;

function menuLink(id, name) {
  if (id === 'xac-minh') return `<a data-exit href="login.html${english ? '?lang=en' : ''}">${name}</a>`;
  return available.has(id)
    ? `<a href="#${id}" data-route="${id}">${name}</a>`
    : `<a href="#${id}" data-info="${id}">${name}</a>`;
}

function drawNavigation() {
  const maskedId = demoAccount.maskedId;
  const isProfile = currentRoute() === 'thong-tin-ca-nhan';
  const accountName = isProfile ? studentProfile.accountName : (maskedId ? 'Demo · ' + maskedId : t('Khách', 'Guest'));
  const signIn = isProfile ? t('Đăng nhập', 'Sign in') : t('Đăng nhập demo', 'Demo sign-in');
  const loginAction = maskedId ? t('Thoát', 'Sign out') : signIn;
  const topLinks = [
    ['thong-bao', 'Trang chủ', 'Home'],
    ['chuong-trinh', 'Ngành - Chương trình đào tạo', 'Majors and study programmes'],
    ['VanBang', 'Tra cứu văn bằng', 'Degree lookup'],
    ['HocPhan', 'Tra cứu học phần', 'Course lookup'],
    ['HoTro', 'Hỗ trợ', 'Help']
  ];
  $('#menu').innerHTML = `<ul class="nav navbar-nav">
    ${topLinks.map(([id,vi,en]) => `<li>${menuLink(id,t(vi,en))}</li>`).join('')}
    </ul>
    <ul class="nav navbar-nav navbar-right"><li class="dropdown stylecolor">
      <a href="#tai-khoan" id="account" class="stylecolor" aria-expanded="false" aria-controls="account-list">
        <span>${escapeText(accountName)}</span> <span class="caret"></span>
      </a>
      <ul id="account-list" class="dropdown-menu stylecolor">
        <li>${menuLink('thong-tin-ca-nhan', t('Thông tin','Information'))}</li>
        <li>${menuLink('DoiMatKhau', t('Đổi mật khẩu','Change password'))}</li>
        <li class="divider"></li>
        <li>${menuLink('xac-minh', loginAction)}</li>
      </ul>
    </li></ul>`;

  const groupButton = (id, icon, name, cls) => `<button type="button" class="${cls}" aria-controls="${id}" aria-expanded="${!collapsed.has(id)}">
    <span aria-hidden="true" class="glyphicon glyphicon-${icon}"></span> ${name}</button>`;
  const isHidden = id => collapsed.has(id) ? 'hidden' : '';
  $('#leftMenu').innerHTML = `<div class="accordion-heading menu-text-custom">
      ${groupButton('groups', 'th', t('Chức năng','Functions'), 'all-toggle')}
    </div>
    <div id="groups" ${isHidden('groups')}>
      ${sections.map(([vi, en, links], index) => {
        const id = 'section-' + index;
        return `<div class="accordion-heading">${groupButton(id,'chevron-right',t(vi,en),'group-toggle')}</div>
          <div class="accordion-inner" id="${id}" ${isHidden(id)}>
            <ul>${links.map(([key, title, titleEn]) => {
              const count = key === 'thong-bao' ? ` <b id="unread">(${unreadCount()})</b>` : '';
              return `<li>${menuLink(key, t(title,titleEn))}${count}</li>`;
            }).join('')}</ul>
          </div>`;
      }).join('')}
    </div>`;
  $('#leftMenu').setAttribute('aria-label', t('Chức năng', 'Functions'));
  $('#header nav').setAttribute('aria-label', t('Trình đơn chính', 'Main menu'));
  $('#ddlCulture').setAttribute('aria-label', t('Ngôn ngữ', 'Language'));
  $('#ddlCulture').value = english ? 'en' : 'vi';
  $('#skip').textContent = t('Đến nội dung chính','Skip to content');
  $('#address').textContent = t('Trụ sở: 59C Nguyễn Đình Chiểu, Phường Xuân Hòa, TP. Hồ Chí Minh',
    'Address: 59C Nguyễn Đình Chiểu, Xuân Hòa Ward, Ho Chi Minh City');
  $('#phone').textContent = t('Điện thoại: ', 'Telephone: ') + '028 7306 1976';
  $('#preview-link').href = english ? 'login.html?lang=en' : 'login.html';
  $('#preview-link').textContent = loginAction;
}

function noticePage() {
  return `<table class="table table-bordered table-striped notice-list">
    <thead><tr><th>${t('Tiêu đề','Title')}</th><th>${t('Người gửi','Sender')}</th><th>${t('Thời gian gửi','Sent')}</th></tr></thead>
    <tbody>${notices.map((item, i) => `<tr class="${item.read ? '' : 'unread'}">
      <td><button type="button" class="text-link" data-notice="${i}">${escapeText(item.title)}</button></td>
      <td>${t(escapeText(item.sender), 'Name hidden')}</td><td>${item.date}</td>
    </tr>`).join('')}</tbody>
  </table>`;
}

function openDetail(title, html, view = 'info') {
  modal.dataset.view = view;
  $('#detail-title').textContent = title;
  $('#detail-body').innerHTML = html;
  $('#detail .close').setAttribute('aria-label', t('Đóng', 'Close'));
  $('#detail .btn').textContent = t('Đóng', 'Close');
  modal.showModal();
  modal.scrollTop = 0;
}

function openNotice(button) {
  const item = notices[button.dataset.notice];
  item.read = true;
  $('#unread').textContent = `(${unreadCount()})`;
  button.closest('tr').classList.remove('unread');
  openDetail(t('Thông báo', 'Announcement'), `<p class="title_topicdisplay">${escapeText(item.title)}</p>
    <p>${t(escapeText(item.sender), 'Name hidden')} · ${item.date}</p><hr>
    <p>${t('Không có nội dung chi tiết cho thông báo này.',
      'No further details are available for this announcement.')}</p>`);
}

function openInfo(link) {
  let message = t('Dịch vụ này chỉ có trên hệ thống của trường.',
    'This service is only available on the university portal.');
  switch (link.dataset.info) {
    case 'HocPhan':
      message = semesters.map(s => `<h5><b>${s.term} ${s.year}</b></h5>` +
        s.courses.map(getCourse).map(c =>
          `<p><b>${c.code}</b> · ${c.name} (${c.credits} ${t('tín chỉ','credits')})</p>`).join('')).join('<hr>');
      break;
    case 'HoTro':
      message = t('Chọn “Thông báo” để xem danh sách. Trong “Kết quả học tập”, chọn năm học, học kỳ hoặc hệ điểm rồi bấm biểu tượng ở cột Chi tiết để xem điểm thành phần.',
        'Open Announcements for the list. In Academic results, filter by year, term or scale, then choose a Details icon to see the components.');
      break;
  }
  openDetail(link.textContent, `<div>${message}</div>`);
}

function setMenu(open) {
  $('#menu').classList.toggle('in',open);
  $('.navbar-toggle').setAttribute('aria-expanded', String(open));
}

function setAccount(open) {
  $('#account').parentElement.classList.toggle('open', open);
  $('#account').setAttribute('aria-expanded', String(open));
}

function goToContent() {
  if (matchMedia('(max-width: 991px)').matches) {
    $('#content').focus({preventScroll:true});
    $('#content').scrollIntoView();
  } else {
    window.scrollTo(0,0);
  }
}

function drawPage(navigate = false) {
  if (modal.open) modal.close();
  document.documentElement.lang = english ? 'en' : 'vi';
  document.title = t('Cổng thông tin Đào tạo', 'Student portal');
  const route = currentRoute();
  drawNavigation();
  const profile = route === 'thong-tin-ca-nhan';
  const home = route === 'thong-bao';
  let content;
  if (profile) {
    const title = t('Thông tin sinh viên', 'Student information');
    $('#page-title').textContent = title;
    document.title = title;
    content = studentProfile.render();
  } else if (home) {
    $('#page-title').textContent = t('Thông báo chung', 'Announcements');
    content = noticePage();
  } else {
    $('#page-title').textContent = t('Kết quả học tập', 'Academic results');
    content = marksPage();
  }
  $('#page').innerHTML = content +
    `<button type="button" id="back" class="link-back btn btn-link">↑ ${t('Chức năng','Functions')}</button>`;
  if (!home && !profile) renderResults();
  if (navigate) goToContent();
}

function onNavigate() {
  const route = currentRoute();
  filters.view = route === 'chuong-trinh' ? 'curriculum' : 'student';
  setMenu(false);
  studentProfile.closeEditor();
  drawPage(Boolean(location.hash));
}

document.addEventListener('click', event => {
  const target = event.target.closest('button, a, dialog');
  if ($('#account') && !event.target.closest('#account')) setAccount(false);
  if (!target) return;
  const data = target.dataset;
  if (target.hasAttribute('data-close') || event.target === modal) {
    modal.close();
  } else if (target.matches('[data-exit], #preview-link')) {
    demoAccount.signOut();
  } else if (target.matches('.navbar-toggle')) {
    setMenu(!$('#menu').classList.contains('in'));
  } else if (target.id === 'account') {
    event.preventDefault();
    setAccount(!target.parentElement.classList.contains('open'));
  } else if (target.closest('#leftMenu') && target.hasAttribute('aria-controls')) {
    const id = target.getAttribute('aria-controls');
    const group = document.getElementById(id);
    group.hidden = !group.hidden;
    target.setAttribute('aria-expanded', String(!group.hidden));
    if (group.hidden) collapsed.add(id);
    else collapsed.delete(id);
  } else if (data.info) {
    event.preventDefault();
    openInfo(target);
  } else if (data.route) {
    event.preventDefault();
    if (location.hash === '#' + data.route) onNavigate();
    else location.hash = data.route;
  } else if (data.notice !== undefined) {
    openNotice(target);
  } else if (data.course) {
    showCourse(data.course, data.semester);
  } else if (target.id === 'print') {
    window.print();
  } else if (target.id === 'export') {
    exportResults();
  } else if (target.id === 'back') {
    $('#leftMenu').scrollIntoView();
    $('.all-toggle').focus({preventScroll:true});
  } else if (target.id === 'skip') {
    event.preventDefault();
    $('#content').focus();
    $('#content').scrollIntoView();
  }
});

document.addEventListener('change', event => {
  const control = event.target;
  if (control.id === 'ddlCulture') {
    english = control.value === 'en';
    drawPage();
  } else if (control.dataset.filter) {
    filters[control.dataset.filter] = control.value;
    renderResults();
  }
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !modal.open && $('#account')) {
    setAccount(false);
    setMenu(false);
  }
});
window.addEventListener('hashchange', onNavigate);
window.addEventListener('pageshow', event => {
  if (event.persisted) {
    if (modal.open) modal.close();
    drawNavigation();
  }
});
onNavigate();

