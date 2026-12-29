function renderPreview(en) {
  const t = (vi, english) => en ? english : vi;

  return `
    <div class="auth-preview">
      <div class="ap-content">
        <div class="ap-header">
          <div class="ap-brand">
            <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">
              <rect width="32" height="32" rx="8" fill="currentColor"/>
              <path d="M6 9q5-2 10 1 5-3 10-1v14q-5-2-10 1-5-3-10-1zM16 10v14"
                stroke="white" stroke-width="1.7" fill="none" stroke-linejoin="round"/>
            </svg>
            ${t('Hồ sơ học tập', 'Academic record')}
          </div>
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
            <h1>${t('Đăng nhập', 'Sign in')}</h1>
            <p id="login-note" class="ap-note">
              ${t('Trang này không thuộc UEH. Vui lòng không dùng mật khẩu của trường.',
                  'This site is independent of UEH. Do not use your university password.')}
            </p>
            <form id="login-form" autocomplete="off" aria-describedby="login-note">
              <label class="ap-field">
                <span>${t('Tài khoản', 'Account')}</span>
                <input id="account-id" type="text" inputmode="numeric" autocomplete="off" required>
              </label>
              <label class="ap-field">
                <span>${t('Mật khẩu', 'Password')}</span>
                <input id="password" type="password" inputmode="numeric" autocomplete="off" required>
              </label>
              <p class="ap-error" role="alert"></p>
              <button class="ap-enter" type="submit">${t('Đăng nhập', 'Sign in')}</button>
            </form>
          </div>
        </div>
      </div>
    </div>`;
}

async function submitLogin(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const button = form.querySelector('button');
  if (button.disabled) return;

  const account = form.querySelector('#account-id').value.trim();
  const password = form.querySelector('#password');
  const error = form.querySelector('.ap-error');
  const en = document.documentElement.lang === 'en';
  error.textContent = '';
  button.disabled = true;
  try {
    const check = portalAccount.matches(account, password.value);
    password.value = '';
    const valid = await check;
    // Ignore a pending result after the user changes language or leaves the form.
    if (!form.isConnected || !button.disabled) return;
    if (!valid) {
      error.textContent = en ? 'Incorrect account or password.' : 'Tài khoản hoặc mật khẩu không đúng.';
      password.focus();
      return;
    }
    sessionStorage.setItem(portalAccount.sessionKey, account.slice(-4));
    location.replace(`index.html${en ? '?lang=en' : ''}${location.hash}`);
  } catch {
    error.textContent = en
      ? 'Use HTTPS or a local file and allow session storage to sign in.'
      : 'Hãy mở trang qua HTTPS hoặc tệp cục bộ và cho phép trình duyệt lưu phiên đăng nhập.';
  } finally {
    button.disabled = false;
  }
}

function showLogin(english) {
  document.documentElement.lang = english ? 'en' : 'vi';
  document.title = english ? 'Sign in | Academic record' : 'Đăng nhập | Hồ sơ học tập';
  document.getElementById('preview').innerHTML = renderPreview(english);
  document.getElementById('login-form').addEventListener('submit', submitLogin);
}

document.getElementById('preview').addEventListener('click', event => {
  const option = event.target.closest('button[data-language]');
  if (option) {
    showLogin(option.dataset.language === 'en');
    document.querySelector('[aria-pressed="true"]').focus();
  }
});
window.addEventListener('pagehide', () => {
  document.getElementById('login-form').reset();
  document.querySelector('.ap-enter').disabled = false;
  document.querySelector('.ap-error').textContent = '';
});
showLogin(new URLSearchParams(location.search).get('lang') === 'en');
