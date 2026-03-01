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
    recaptchaToken = grecaptcha.getResponse(); 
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
// HEADER ICONS & MENU
// =============================================
function initHeaderIcons() {
  // Search button
  document.querySelectorAll('.icon-btn[title="Search"]').forEach(btn => {
    btn.addEventListener('click', () => {
      console.log('Search clicked');
      // TODO: Implement search functionality
    });
  });

  // Chat button
  document.querySelectorAll('.icon-btn[title="Messages"]').forEach(btn => {
    btn.addEventListener('click', () => {
      console.log('Chat clicked');
      // TODO: Implement chat functionality
    });
  });
}

function initAccountMenu() {
  const accountBtn = document.getElementById('account-btn');
  const accountDropdown = document.getElementById('account-dropdown');
  const closeBtn = document.getElementById('account-dropdown-close');
  const menuProfile = document.getElementById('menu-profile');
  const menuOrders = document.getElementById('menu-orders');
  const menuLogout = document.getElementById('menu-logout');

  if (!accountBtn) return;

  // Khi bấm nút Account
  accountBtn.addEventListener('click', (e) => {
    e.stopPropagation();

    const isLoggedIn = authApi.isAuthenticated(); // hoặc ApiClient.isAuthenticated()

    if (isLoggedIn) {
      // Đã login → toggle dropdown
      accountDropdown.classList.toggle('active');
      updateAccountUI(); // cập nhật tên + avatar nếu cần
    } else {
      // Chưa login → mở modal đăng nhập
      window.openAuthModal(false); // gọi hàm từ auth.js
    }
  });

  // Đóng dropdown khi bấm nút close hoặc click ngoài
  closeBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    accountDropdown.classList.remove('active');
  });

  document.addEventListener('click', (e) => {
    if (!accountBtn.contains(e.target) && !accountDropdown.contains(e.target)) {
      accountDropdown.classList.remove('active');
    }
  });

  // Xử lý các nút trong dropdown (chỉ hoạt động khi đã login)
  menuProfile?.addEventListener('click', () => {
    if (authApi.isAuthenticated()) {
      // Chuyển đến trang profile (hoặc section #profile)
      document.querySelector('[data-page="profile"]')?.click();
    
    }
    accountDropdown.classList.remove('active');
  });

  menuOrders?.addEventListener('click', () => {
    if (authApi.isAuthenticated()) {
      // Chuyển đến trang my orders
      console.log('Go to My Orders');
      window.location.href = 'orders.html';
    }
    accountDropdown.classList.remove('active');
  });

  menuLogout?.addEventListener('click', () => {
    authApi.logout(); // gọi logout từ authApi
    updateAccountUI(); // cập nhật lại UI về Guest
    accountDropdown.classList.remove('active');
    alert('Đã đăng xuất!');
  });
}

// Cập nhật UI account (tên, avatar) khi login/logout
function updateAccountUI() {
  const accountName = document.getElementById('account-name');
  const accountAvatar = document.getElementById('account-avatar');

  if (!accountName || !accountAvatar) return;

  const isLoggedIn = authApi.isAuthenticated();
  const user = isLoggedIn ? ApiClient.getUser() : null;

  if (isLoggedIn && user) {
    accountName.textContent = user.fullName || user.email.split('@')[0] || 'User';
    accountAvatar.src = user.avatarUrl || 'assets/image/product-1.jpg';
  } else {
    accountName.textContent = 'Guest';
    accountAvatar.src = 'assets/image/product-1.jpg';
  }
}

// Gọi update UI khi load trang và sau login/logout
document.addEventListener('DOMContentLoaded', updateAccountUI);
window.addEventListener('auth:login', updateAccountUI);
window.addEventListener('auth:logout', updateAccountUI);
// =============================================
// OTHER INIT FUNCTIONS
// =============================================
function initButtons() {
  // General button interactions
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function() {
      console.log('Button clicked:', this.textContent);
    });
  });
}

function initFooterLinks() {
  document.querySelectorAll('footer a').forEach(link => {
    link.addEventListener('click', (e) => {
      // Allow navigation
      console.log('Footer link clicked:', link.textContent);
    });
  });
}

function initScrollEffect() {
  // Add scroll effects if needed
  window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 50) {
      header?.classList.add('scrolled');
    } else {
      header?.classList.remove('scrolled');
    }
  });
}

// Helper function for logging
function logEvent(eventName, data = {}) {
  console.log(`Event: ${eventName}`, data);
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
