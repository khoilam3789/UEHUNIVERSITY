function renderPreview(en) {
  const t = (vi, english) => en ? english : vi;

  return `
    <div class="auth-preview">
      <div class="ap-content">
        <div class="ap-header">
          <img src="assets/mainheader.png" width="69" height="45" alt="UEH University">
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
        <p class="ap-note"><strong>${t('DÀNH CHO NGƯỜI HỌC UEH', 'FOR UEH STUDENTS')}</strong><br>
          ${t('để sử dụng các ứng dụng của UEH', 'to access UEH applications')}</p>

        <form id="demo-login" autocomplete="off">
          <label class="ap-field">
            <span>${t('Tài khoản mẫu', 'Sample account')}</span>
            <input id="demo-user" type="text" inputmode="numeric" autocomplete="off" required>
          </label>
          <label class="ap-field">
            <span>${t('Mật khẩu mẫu', 'Sample password')}</span>
            <input id="demo-password" type="password" inputmode="numeric" autocomplete="off" required>
          </label>
          <p class="ap-error" role="alert"></p>
          <button class="ap-enter" type="submit">${t('Đăng nhập', 'Sign in')}</button>
        </form>
        <a class="ap-guest" href="index.html${en ? '?lang=en' : ''}">${t('Tiếp tục với tư cách khách', 'Continue as guest')}</a>

        <p class="ap-divider">${t('Hình thức đăng nhập không khả dụng', 'Unavailable sign-in options')}</p>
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
          </div>
        </div>
      </div>
    </div>`;
}

async function submitDemo(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const button = form.querySelector('button');
  if (button.disabled) return;

  const account = form.querySelector('#demo-user').value.trim();
  const password = form.querySelector('#demo-password');
  const error = form.querySelector('.ap-error');
  const en = document.documentElement.lang === 'en';
  error.textContent = '';
  button.disabled = true;
  try {
    const check = demoAccount.matches(account, password.value);
    password.value = '';
    const valid = await check;
    // Ignore a pending result after the user changes language or leaves the form.
    if (!form.isConnected || !button.disabled) return;
    if (!valid) {
      error.textContent = en ? 'Incorrect sample account or password.' : 'Tài khoản hoặc mật khẩu mẫu không đúng.';
      password.focus();
      return;
    }
    sessionStorage.setItem(demoAccount.sessionKey, account.slice(-4));
    location.assign(document.querySelector('.ap-guest').href);
  } catch {
    error.textContent = en
      ? 'Sign-in requires a secure context and browser storage. You can continue as a guest.'
      : 'Đăng nhập cần kết nối an toàn hoặc tệp cục bộ và quyền lưu phiên. Bạn có thể vào với tư cách khách.';
  } finally {
    button.disabled = false;
  }
}

function showLogin(english) {
  document.documentElement.lang = english ? 'en' : 'vi';
  document.title = english ? 'UEH account verification (simulation)' : 'Xác minh tài khoản UEH (mô phỏng)';
  document.getElementById('preview').innerHTML = renderPreview(english);
  document.getElementById('demo-login').addEventListener('submit', submitDemo);
}

document.getElementById('preview').addEventListener('click', event => {
  if (event.target.closest('.ap-guest')) {
    document.querySelector('.ap-enter').disabled = false;
    demoAccount.signOut();
    return;
  }
  const option = event.target.closest('button[data-language]');
  if (option) {
    showLogin(option.dataset.language === 'en');
    document.querySelector('[aria-pressed="true"]').focus();
  }
});
window.addEventListener('pagehide', () => {
  document.getElementById('demo-login').reset();
  document.querySelector('.ap-enter').disabled = false;
  document.querySelector('.ap-error').textContent = '';
});
showLogin(new URLSearchParams(location.search).get('lang') === 'en');
