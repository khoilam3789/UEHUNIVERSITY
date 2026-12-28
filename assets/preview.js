function renderPreview(en) {
  const t = (vi, english) => en ? english : vi;

  return `
    <div class="auth-preview">
      <div class="ap-content">
        <div class="ap-header">
          <img src="assets/mainheader.png" width="69" height="45" alt="UEH University">
          <span class="ap-tag">${t('Bản mô phỏng', 'Demo')}</span>
          <div class="ap-languages" role="group" aria-label="${t('Ngôn ngữ', 'Language')}">
            <button type="button" data-language="vi" aria-pressed="${!en}" aria-label="Tiếng Việt" title="Tiếng Việt">
              <svg viewBox="0 0 30 20" aria-hidden="true">
                <path fill="#da251d" d="M0 0h30v20H0z"/>
                <path fill="#ff0" d="M15 4l3.53 10.85-9.23-6.7h11.4l-9.23 6.7z"/>
              </svg>
            </button>
            <button type="button" data-language="en" aria-pressed="${en}" aria-label="English" title="English">
              <svg viewBox="0 0 30 20" aria-hidden="true">
                <path fill="#153467" d="M0 0h30v20H0z"/>
                <path stroke="white" stroke-width="5" d="M0 0l30 20M0 20L30 0"/>
                <path stroke="#c8102e" stroke-width="2" d="M0 0l30 20M0 20L30 0"/>
                <path stroke="white" stroke-width="7" d="M15 0v20M0 10h30"/>
                <path stroke="#c8102e" stroke-width="4" d="M15 0v20M0 10h30"/>
              </svg>
            </button>
          </div>
        </div>

        <div class="ap-main">
          <div class="ap-campus" role="img" aria-label="${t('Khuôn viên UEH nhìn từ trên cao', 'Aerial view of the UEH campus')}"></div>
          <div class="ap-panel">
        <h1>${t('Xác minh tài khoản UEH', 'UEH account verification')}</h1>
        <p class="ap-subtitle">${t('Dành cho người học UEH', 'For UEH students')}</p>
        <p class="ap-note">${t('Bài tập giao diện · Không phải trang đăng nhập chính thức', 'Interface exercise · Unofficial preview')}</p>

        <div class="ap-field">
          <span>${t('Tài khoản sinh viên', 'Student account')}</span>
          <span>SV-DEMO</span>
        </div>
        <div class="ap-field">
          <span>${t('Mật khẩu', 'Password')}</span>
          <span>${t('Không sử dụng', 'Not used')}</span>
        </div>
        <div class="ap-remember"><span aria-hidden="true">✓</span>${t('Tài khoản mẫu đã được chọn', 'Sample account selected')}</div>

        <div class="ap-offline">
          <svg viewBox="0 0 24 24" width="27" height="27" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M12 22c-5-3-8-6.5-8-12V5l8-3 8 3v5c0 5.5-3 9-8 12Z"/>
            <path d="M9 11v-1a3 3 0 1 1 6 0v1M8.5 11h7v5h-7z"/>
          </svg>
          <div>
            <strong>${t('Bản xem trước ngoại tuyến', 'Offline preview')}</strong>
            <span>${t('Không thu thập thông tin đăng nhập', 'No sign-in details collected')}</span>
          </div>
        </div>
        <a class="ap-enter" href="index.html${en ? '?lang=en' : ''}" >${t('Đăng nhập bản mô phỏng', 'Enter the demo')}</a>

        <p class="ap-divider">${t('Các hình thức đăng nhập minh họa', 'Illustrated sign-in methods')}</p>
        <div class="ap-method ap-email">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="2" y="5" width="20" height="14" rx="2"/>
            <path d="m3 6 9 7 9-7"/>
          </svg>
          ${t('Đăng nhập bằng email UEH', 'Sign in with UEH email')}
        </div>
        <div class="ap-method ap-teams">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="9" cy="8" r="4"/>
            <path d="M2 20v-1a7 6 0 0 1 14 0v1M16 5a3.5 3.5 0 0 1 0 7M18 14q4 1 4 6"/>
          </svg>
          ${t('Đăng nhập bằng MS Teams', 'Sign in with MS Teams')}
        </div>
        <p class="ap-footnote">${t('Hai tùy chọn này chỉ dùng để minh họa giao diện.', 'These two options are shown for illustration only.')}</p>
          </div>
        </div>
      </div>
    </div>`;
}

function showLoginDemo(english) {
  document.documentElement.lang = english ? 'en' : 'vi';
  document.title = english ? 'Sign in · Offline demo' : 'Đăng nhập · Bản mô phỏng ngoại tuyến';
  document.getElementById('preview').innerHTML = renderPreview(english);
}

document.getElementById('preview').addEventListener('click', event => {
  const option = event.target.closest('button[data-language]');
  if (option) {
    showLoginDemo(option.dataset.language === 'en');
    document.querySelector('[aria-pressed="true"]').focus();
  }
});
showLoginDemo(new URLSearchParams(location.search).get('lang') === 'en');
