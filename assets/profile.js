'use strict';

// The demo accepts only predefined choices and keeps them in memory for this page.
const studentProfile = (() => {
  const contacts = {
    mobile: ['Di động', 'Mobile', ['090 ••• ••01', '091 ••• ••02']],
    phone: ['Điện thoại', 'Phone', ['090 ••• ••01', '028 •••• ••02']],
    email: ['Email cá nhân', 'Personal email', ['student@example.com', 'contact@example.org']],
    address: ['Địa chỉ liên hệ', 'Contact address', ['Khu A, TP. Hồ Chí Minh', 'Khu B, TP. Hồ Chí Minh']],
    name: ['Họ tên người liên hệ', 'Contact person', [['Người liên hệ mẫu A', 'Sample contact A'], ['Người liên hệ mẫu B', 'Sample contact B']]],
    contactPhone: ['Điện thoại người liên hệ', 'Contact phone', ['098 ••• ••03', '097 ••• ••04']],
    contactAddress: ['Địa chỉ người liên hệ', 'Contact person’s address', ['Khu B, TP. Hồ Chí Minh', 'Khu C, TP. Hồ Chí Minh']]
  };
  let saved = {};
  let draft = null;
  let updated = false;
  const translate = text => Array.isArray(text) ? t(...text) : text;
  const contact = id => translate(contacts[id][2][saved[id] ?? 0]);

  function field(vi, en, value = '', span = 1) {
    return `<div class="profile-field span-${span}">${t(vi, en)}: <strong>${value}</strong></div>`;
  }

  function contactField(id, span = 1) {
    const [vi, en] = contacts[id];
    return field(vi, en, contact(id), span);
  }

  const heading = (vi, en) => `<h2>${t(vi, en)}</h2>`;
  const check = checked => `<span role="img" aria-label="${checked ? t('Có', 'Yes') : t('Không', 'No')}"
    class="profile-check${checked ? ' checked' : ''}">${checked ? '✓' : ''}</span>`;
  const editButton = () => `<div class="profile-field update-cell">
    <button class="btn btn-primary btn-link" type="button" data-profile-action="edit">[${t('Cập nhật thông tin cá nhân','Update personal information')}]</button>
  </div>`;

  function details() {
    return `<div class="profile-overview">
      <div class="profile-photo">
        <div class="profile-avatar" role="img" aria-label="${t('Ảnh đại diện mặc định','Default avatar')}">
          <span class="glyphicon glyphicon-user" aria-hidden="true"></span>
          <strong>SV-DEMO</strong>
        </div>
      </div>
      <section>
        ${heading('Thông tin khóa học', 'Course information')}
        ${field('Khóa học','Cohort',t('Khóa mẫu LAB','Sample cohort LAB'))}
        ${field('Chức vụ','Position')}
        ${field('Đối tượng','Student category')}
        ${field('THPT lớp 12','High school')}
        ${field('Đoàn','Youth Union',check(true))}
        ${field('Ngày vào Đoàn','Date of joining')}
      </section>
      <section>
        ${heading('Thông tin liên lạc','Contact information')}
        ${field('Dân tộc','Ethnicity','—')}
        ${field('Tôn giáo','Religion','—')}
        ${field('Quốc gia','Country',t('Việt Nam','Vietnam'))}
        ${field('Tỉnh thành','Province / City',t('TP. Hồ Chí Minh','Ho Chi Minh City'))}
        ${field('Phường xã','Ward','—')}
        ${contactField('mobile')}
      </section>
    </div>
    <div class="profile-grid">
      ${field('Mã số sinh viên','Student ID','SV-DEMO')}
      ${field('Đảng','Party membership',check(false))}
      ${contactField('phone')}
      ${field('Họ tên','Full name',t('Sinh viên mẫu','Demo student'))}
      ${field('Ngày vào Đảng','Date of joining')}
      ${editButton()}
      ${field('Giới tính','Gender','—')}
      ${field('Hình thức đào tạo','Mode of study',t('Chính quy','Full-time'),2)}
      ${field('CCCD','Citizen ID','•••• •••• ••••')}
      ${field('Cố vấn học tập','Academic advisor',t('Cố vấn mẫu','Sample advisor'),2)}
      ${field('Ngày sinh','Date of birth','••/••/••••')}
      ${field('Liên hệ cố vấn học tập','Advisor phone','028 •••• ••03',2)}
      ${field('Nơi sinh','Place of birth','—')}
      ${field('Email cố vấn học tập','Advisor email','advisor@example.org',2)}
      ${field('Tình trạng học','Enrolment status',t('Còn học','Enrolled'))}
      ${field('Lớp','Class',t('LAB-01 – Kế toán doanh nghiệp','LAB-01 – Corporate Accounting'),2)}
      ${field('Chương trình đào tạo','Study programme',t('Kế toán doanh nghiệp – Lớp mẫu LAB','Corporate Accounting – Sample class LAB'),3)}
      ${field('Ngành','Major',t('Kế toán','Accounting'),3)}
      ${field('Niên khóa','Study period','2025 – 2029')}
      ${field('Năm hết thời gian đào tạo','Study deadline','—',2)}
      <div class="profile-field profile-spacer" aria-hidden="true"></div>
      ${field('Ngoại ngữ đầu vào/ra','Language entry / exit level','',2)}
      ${field('Email trường','University email','sv-demo@example.org',3)}
      ${contactField('email',3)}
      ${field('Địa chỉ thường trú','Permanent address',t('Khu A, TP. Hồ Chí Minh','Area A, Ho Chi Minh City'),3)}
      ${contactField('address',3)}
    </div>

    <section class="profile-section">
      ${heading('Cơ quan công tác','Workplace')}
      <div class="profile-grid halves">
        ${field('Tên cơ quan','Organisation')}
        ${field('Địa chỉ','Address')}
        ${field('Điện thoại','Phone')}
        ${field('Chức vụ','Position')}
        ${field('Bộ phận công tác','Department','',2)}
      </div>
    </section>
    <section class="profile-section">
      ${heading('Thông tin bảo hiểm','Insurance information')}
      <div class="profile-grid halves">
        ${field('Nơi KCB BĐ','Primary care facility','—')}
        ${field('Mã nơi KCB','Facility code','—')}
        ${field('Số thẻ BHYT','Health insurance number','•••• •••• ••••')}
        ${field('Mã BHXH','Social insurance number','•••• •••• ••')}
        ${field('Ngày bắt đầu tham gia BHYT','Health coverage starts','••/••/••••')}
        ${field('Ngày kết thúc tham gia BHYT','Health coverage ends','••/••/••••')}
      </div>
    </section>
    <section class="profile-section">
      ${heading('Thông tin người liên hệ','Contact person')}
      <div class="profile-grid halves">
        ${contactField('name')}
        ${contactField('contactPhone')}
      </div>
      <div class="profile-grid">
        ${contactField('contactAddress',2)}
        ${editButton()}
      </div>
    </section>`;
  }

  function editor() {
    const choices = keys => keys.map(id => {
      const [vi, en, options] = contacts[id];
      return `<div class="profile-control">
        <label for="sample-${id}">${t(vi, en)}</label>
        <select id="sample-${id}" data-sample-field="${id}" class="form-control">
          ${options.map((option,i) => `<option value="${i}" ${(draft[id] ?? 0) === i ? 'selected' : ''}>${translate(option)}</option>`).join('')}
        </select>
      </div>`;
    }).join('');
    return `<div class="profile-editor">
      ${heading('Cập nhật thông tin cá nhân','Update personal information')}
      <p class="alert alert-info">${t('Chọn dữ liệu mẫu để thử cập nhật. Các thay đổi sẽ mất khi tải lại trang.', 'Select sample data to try an update. Changes are cleared on reload.')}</p>
      ${choices(['phone','mobile','address','email'])}
      ${heading('Thông tin người liên hệ','Contact person')}
      ${choices(['name','contactPhone','contactAddress'])}
      <div class="profile-actions">
        <button class="btn btn-default" type="button" data-profile-action="cancel">${t('Hủy','Cancel')}</button>
        <button class="btn btn-primary" type="button" data-profile-action="save">${t('Lưu dữ liệu','Save data')}</button>
      </div>
    </div>`;
  }

  function render() {
    return `<div id="student-profile" tabindex="-1" aria-labelledby="page-title">
      ${updated ? `<p role="status" class="alert alert-success">${t('Đã cập nhật hồ sơ mẫu trong trang này.', 'Demo profile updated on this page.')}</p>` : ''}
      ${draft ? editor() : details()}
    </div>`;
  }

  function closeEditor() {
    draft = null;
    updated = false;
  }

  document.addEventListener('change', event => {
    const id = event.target.dataset.sampleField;
    if (draft && Object.hasOwn(contacts, id)) draft[id] = event.target.selectedIndex;
  });

  document.addEventListener('click', event => {
    const action = event.target.closest('#student-profile [data-profile-action]')?.dataset.profileAction;
    if (!action) return;
    updated = action === 'save' && draft !== null;
    if (updated) saved = draft;
    draft = action === 'edit' ? {...saved} : null;
    document.getElementById('student-profile').outerHTML = render();
    const focus = document.querySelector('#student-profile select') || document.getElementById('student-profile');
    focus.focus({preventScroll:true});
    document.getElementById('content').scrollIntoView({block:'start'});
  });

  return {render, closeEditor};
})();

