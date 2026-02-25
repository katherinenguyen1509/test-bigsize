/**
 * Big Size Fashion - Main JavaScript
 * Handles navigation, page routing, interactive elements & auth integration
 */

// =============================================
// PAGE NAVIGATION SYSTEM (SPA)
// =============================================
function initNavigation() {
  const navLinks = document.querySelectorAll('.nav-link[data-page]');
  const pageContents = document.querySelectorAll('.page-content');

  navLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetPage = link.getAttribute('data-page');

      navLinks.forEach((nav) => nav.classList.remove('active'));
      link.classList.add('active');

      pageContents.forEach((page) => page.classList.remove('active'));
      document.getElementById(targetPage)?.classList.add('active');

      window.scrollTo({ top: 0, behavior: 'smooth' });
      logEvent('page_view', { page: targetPage });
    });
  });

  initDropdownMenus();
}

function initDropdownMenus() {
  document.querySelectorAll('.dropdown-menu a').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      console.log(`Category selected: ${link.textContent}`);
      // Có thể thêm logic chuyển trang category sau
    });
  });
}

// =============================================
// PRODUCT INTERACTIONS
// =============================================
function initFavoriteButtons() {
  document.querySelectorAll('.favorite-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation(); // Ngăn click lan ra card
      const svg = btn.querySelector('svg');
      if (!svg) return;

      const isFilled = svg.getAttribute('fill') === 'currentColor';
      svg.setAttribute('fill', isFilled ? 'none' : 'currentColor');
      svg.setAttribute('stroke', isFilled ? 'currentColor' : 'none');

      btn.style.transform = 'scale(1.2)';
      setTimeout(() => btn.style.transform = 'scale(1)', 150);

      // TODO: Gọi API add/remove favorite nếu cần
    });
  });
}

// =============================================
// AUTH MODAL & FORMS
// =============================================
const authModal = document.getElementById('auth-modal');
const modalClose = document.getElementById('modal-close');
const toRegisterBtn = document.getElementById('to-register-btn');
const toLoginBtn = document.getElementById('to-login-btn');
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');
const googleLoginBtn = document.getElementById('google-login-btn');
const googleRegisterBtn = document.getElementById('google-register-btn');

function openAuthModal(isRegister = false) {
  if (!authModal) return;
  authModal.classList.add('open');
  document.body.style.overflow = 'hidden';

  const loginContainer = document.getElementById('login-form-container');
  const registerContainer = document.getElementById('register-form-container');

  if (isRegister) {
    document.getElementById('modal-title').textContent = 'REGISTER';
    loginContainer.classList.remove('active');
    registerContainer.classList.add('active');
  } else {
    document.getElementById('modal-title').textContent = 'LOGIN';
    registerContainer.classList.remove('active');
    loginContainer.classList.add('active');
  }
}

function closeAuthModal() {
  if (!authModal) return;
  authModal.classList.remove('open');
  document.body.style.overflow = '';
}

// Close modal
modalClose?.addEventListener('click', closeAuthModal);
authModal?.addEventListener('click', (e) => {
  if (e.target === authModal) closeAuthModal();
});

// Switch between login/register
toRegisterBtn?.addEventListener('click', (e) => {
  e.preventDefault();
  openAuthModal(true);
});
toLoginBtn?.addEventListener('click', (e) => {
  e.preventDefault();
  openAuthModal(false);
});

// Login form submit
loginForm?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = loginForm.querySelector('input[type="email"]').value.trim();
  const password = loginForm.querySelector('input[type="password"]').value;

  let recaptchaToken = null;
  if (typeof grecaptcha !== 'undefined') {
    recaptchaToken = grecaptcha.getResponse(); // hoặc dùng execute nếu invisible
  }

  try {
    const res = await authApi.login(email, password, recaptchaToken);
    if (res.code === 'SUCCESS') {
      document.dispatchEvent(new CustomEvent('auth:login'));
      closeAuthModal();
      alert('Đăng nhập thành công!');
    } else {
      alert(res.message || 'Đăng nhập thất bại');
    }
  } catch (err) {
    alert(err.message || 'Có lỗi xảy ra');
  }
});

// Register form submit
registerForm?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const fullName = registerForm.querySelector('input[placeholder="Full Name"]').value.trim();
  const email = registerForm.querySelector('input[type="email"]').value.trim();
  const phoneNumber = registerForm.querySelector('input[type="tel"]').value.trim();
  const password = registerForm.querySelector('input[type="password"]').value;

  let recaptchaToken = null;
  if (typeof grecaptcha !== 'undefined') {
    recaptchaToken = grecaptcha.getResponse();
  }

  try {
    const res = await authApi.register(fullName, email, phoneNumber, password, recaptchaToken);
    if (res.code === 'SUCCESS') {
      alert('Đăng ký thành công! Vui lòng đăng nhập.');
      openAuthModal(false); // Chuyển về login
    } else {
      alert(res.message || 'Đăng ký thất bại');
    }
  } catch (err) {
    alert(err.message || 'Có lỗi xảy ra');
  }
});

// Google Sign-In (cần thêm logic callback riêng trong auth.js hoặc đây)
function initGoogleSignIn() {
  if (typeof google === 'undefined') return;

  google.accounts.id.initialize({
    client_id: document.body.dataset.googleClientId,
    callback: async (response) => {
      const credential = response.credential;
      let recaptchaToken = grecaptcha?.getResponse() || null;

      try {
        const res = await authApi.googleAuth(credential, recaptchaToken);
        if (res.code === 'SUCCESS') {
          document.dispatchEvent(new CustomEvent('auth:login'));
          closeAuthModal();
          alert('Đăng nhập Google thành công!');
        }
      } catch (err) {
        alert('Đăng nhập Google thất bại: ' + err.message);
      }
    }
  });

  google.accounts.id.renderButton(googleLoginBtn, { theme: 'outline', size: 'large' });
}

// =============================================
// INIT
// =============================================
document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initFavoriteButtons();
  initButtons();
  initHeaderIcons();
  initFooterLinks();
  initScrollEffect();
  initAccountMenu();

  // Init auth modal handlers
  document.querySelectorAll('.icon-btn[title="Account"]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (!authApi.isAuthenticated()) {
        openAuthModal(false);
      }
    });
  });

  window.addEventListener('auth:login', () => {
    hydrateAccountName();
    closeAccountDropdown();
    // Có thể reload profile nếu đang ở trang profile
  });

  document.getElementById('profile-logout')?.addEventListener('click', onLogout);
  document.getElementById('profile-logout-link')?.addEventListener('click', onLogout);

  // Init Google nếu có script
  if (document.querySelector('script[src*="gsi/client"]')) {
    setTimeout(initGoogleSignIn, 1000); // Đợi script load
  }

  console.log('Application initialized successfully!');
});