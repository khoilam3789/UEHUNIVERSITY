'use strict';

const studentProfile = (() => {
  const contacts = {
    mobile: ['Di động', 'Mobile'],
    phone: ['Điện thoại', 'Phone'],
    email: ['Email cá nhân', 'Personal email'],
    address: ['Địa chỉ liên hệ', 'Contact address'],
    name: ['Họ tên người liên hệ', 'Contact person'],
    contactPhone: ['Điện thoại người liên hệ', 'Contact phone'],
    contactAddress: ['Địa chỉ người liên hệ', 'Contact person’s address']
  };
  let saved = demoStudent.contacts;
  let draft = null;
  let updated = false;

  function value(id) {
    const text = demoStudent[id];
    return escapeText(Array.isArray(text) ? t(...text) : text);
  }

  function field(vi, en, value = '', span = 1) {
    return `<div class="profile-field span-${span}">${t(vi, en)}: <strong>${value}</strong></div>`;
  }

  function contactField(id, span = 1) {
    const [vi, en] = contacts[id];
    return field(vi, en, escapeText(saved[id]), span);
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
        <img class="profile-portrait" src="assets/student-portrait.png"
          alt="${t('Ảnh thẻ sinh viên','Student portrait')}" width="110" height="140">
      </div>
      <section>
        ${heading('Thông tin khóa học', 'Course information')}
        ${field('Khóa học','Cohort',value('cohort'))}
        ${field('Chức vụ','Position')}
        ${field('Đối tượng','Student category')}
        ${field('THPT lớp 12','High school')}
        ${field('Đoàn','Youth Union',check(demoStudent.youthUnion))}
        ${field('Ngày vào Đoàn','Date of joining')}
      </section>
      <section>
        ${heading('Thông tin liên lạc','Contact information')}
        ${field('Dân tộc','Ethnicity',value('ethnicity'))}
        ${field('Tôn giáo','Religion',value('religion'))}
        ${field('Quốc gia','Country',value('country'))}
        ${field('Tỉnh thành','Province / City',value('province'))}
        ${field('Phường xã','Ward',value('ward'))}
        ${contactField('mobile')}
      </section>
    </div>
    <div class="profile-grid">
      ${field('Mã số sinh viên','Student ID',value('id'))}
      ${field('Đảng','Party membership',check(demoStudent.partyMember))}
      ${contactField('phone')}
      ${field('Họ tên','Full name',value('fullName'))}
      ${field('Ngày vào Đảng','Date of joining')}
      ${editButton()}
      ${field('Giới tính','Gender',value('gender'))}
      ${field('Hình thức đào tạo','Mode of study',value('studyMode'),2)}
      ${field('CCCD','Citizen ID',value('citizenId'))}
      ${field('Cố vấn học tập','Academic advisor',value('advisor'),2)}
      ${field('Ngày sinh','Date of birth',value('birthDate'))}
      ${field('Liên hệ cố vấn học tập','Advisor phone',value('advisorPhone'),2)}
      ${field('Nơi sinh','Place of birth',value('birthPlace'))}
      ${field('Email cố vấn học tập','Advisor email',value('advisorEmail'),2)}
      ${field('Tình trạng học','Enrolment status',value('status'))}
      ${field('Lớp','Class',value('className'),2)}
      ${field('Chương trình đào tạo','Study programme',value('programme'),3)}
      ${field('Ngành','Major',value('major'),3)}
      ${field('Niên khóa','Study period',value('studyPeriod'))}
      ${field('Năm hết thời gian đào tạo','Study deadline',value('deadline'),2)}
      <div class="profile-field profile-spacer" aria-hidden="true"></div>
      ${field('Ngoại ngữ đầu vào/ra','Language entry / exit level','',2)}
      ${field('Email trường','University email',value('universityEmail'),3)}
      ${contactField('email',3)}
      ${field('Địa chỉ thường trú','Permanent address',value('permanentAddress'),3)}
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
        ${field('Nơi KCB BĐ','Primary care facility',value('facility'))}
        ${field('Mã nơi KCB','Facility code',value('facilityCode'))}
        ${field('Số thẻ BHYT','Health insurance number',value('healthInsurance'))}
        ${field('Mã BHXH','Social insurance number',value('socialInsurance'))}
        ${field('Ngày bắt đầu tham gia BHYT','Health coverage starts',value('coverageStart'))}
        ${field('Ngày kết thúc tham gia BHYT','Health coverage ends',value('coverageEnd'))}
      </div>
    </section>
    <section class="profile-section">
      ${heading('Thông tin người liên hệ','Contact person')}
      <div class="profile-grid halves">
        ${contactField('name')}
        ${contactField('contactPhone')}
      </div>
      <div class="profile-grid profile-contact-address">
        ${contactField('contactAddress',2)}
        ${editButton()}
      </div>
    </section>`;
  }

  function editor() {
    const inputs = keys => keys.map(id => {
      const [vi, en] = contacts[id];
      return `<div class="profile-control">
        <label for="sample-${id}">${t(vi, en)}</label>
        <input id="sample-${id}" data-sample-field="${id}" class="form-control" type="text"
          autocomplete="off" value="${escapeText(draft[id]).replaceAll('"','&quot;')}">
      </div>`;
    }).join('');
    const hint = t('Thay đổi chỉ hiện trên máy này đến khi tải lại trang.', 'Changes are visible only here until the page reloads.');
    return `<div class="profile-editor">
      ${heading('Cập nhật thông tin cá nhân','Update personal information')}
      <p class="alert alert-info">${hint}</p>
      ${inputs(['phone','mobile','address','email'])}
      ${heading('Thông tin người liên hệ','Contact person')}
      ${inputs(['name','contactPhone','contactAddress'])}
      <div class="profile-actions">
        <button class="btn btn-default" type="button" data-profile-action="cancel">${t('Hủy','Cancel')}</button>
        <button class="btn btn-primary" type="button" data-profile-action="save">${t('Lưu dữ liệu','Save data')}</button>
      </div>
    </div>`;
  }

  function render() {
    return `<div id="student-profile" tabindex="-1" aria-labelledby="page-title">
      ${updated ? `<p role="status" class="alert alert-success">${t('Đã cập nhật thông tin cá nhân trên trang này.', 'Personal information updated on this page.')}</p>` : ''}
      ${draft ? editor() : details()}
    </div>`;
  }

  function closeEditor() {
    draft = null;
    updated = false;
  }

  document.addEventListener('input', event => {
    const id = event.target.dataset.sampleField;
    if (draft && Object.hasOwn(contacts, id)) {
      draft[id] = event.target.value;
    }
  });

  document.addEventListener('click', event => {
    const action = event.target.closest('#student-profile [data-profile-action]')?.dataset.profileAction;
    if (!action) return;
    updated = action === 'save' && draft !== null;
    if (updated) saved = draft;
    draft = action === 'edit' ? {...saved} : null;
    document.getElementById('student-profile').outerHTML = render();
    const focus = document.querySelector('#student-profile [data-sample-field]') || document.getElementById('student-profile');
    focus.focus({preventScroll:true});
    document.getElementById('content').scrollIntoView({block:'start'});
  });

  return {
    render, closeEditor,
    accountName: `${demoStudent.id} | ${demoStudent.fullName}`
  };
})();

