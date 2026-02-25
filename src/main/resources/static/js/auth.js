/**
 * Authentication Module
 * Xử lý login, register với popup HTML hiện tại
 * NOTE: Modal hiển thị bằng class .active 
 */

class AuthModule {
  constructor() {
    this.modal = document.getElementById('auth-modal');
    this.loginForm = document.getElementById('login-form');
    this.registerForm = document.getElementById('register-form');
    this.modalClose = document.getElementById('modal-close');
    this.toRegisterBtn = document.getElementById('to-register-btn');
    this.toLoginBtn = document.getElementById('to-login-btn');

    this.init();
  }

  init() {
    // Close modal
    this.modalClose?.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      this.closeModal();
    });

    // Close on overlay click
    const overlay = this.modal?.querySelector('.modal-overlay');
    overlay?.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      this.closeModal();
    });

    // Esc to close
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.modal?.classList.contains('active')) {
        this.closeModal();
      }
    });

    // Toggle forms
    this.toRegisterBtn?.addEventListener('click', (e) => this.switchToRegister(e));
    this.toLoginBtn?.addEventListener('click', (e) => this.switchToLogin(e));

    // Form submissions
    this.loginForm?.addEventListener('submit', (e) => this.handleLogin(e));
    this.registerForm?.addEventListener('submit', (e) => this.handleRegister(e));

    // Password toggle
    this.setupPasswordToggle();
  }

  openModal() {
    if (!this.modal) return;
    this.modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  closeModal() {
    if (!this.modal) return;
    this.modal.classList.remove('active');
    document.body.style.overflow = 'auto';

    // optional: clear errors
    this.modal.querySelectorAll('.form-error').forEach((el) => el.remove());
  }

  switchToRegister(e) {
    e?.preventDefault?.();
    const loginContainer = document.getElementById('login-form-container');
    const registerContainer = document.getElementById('register-form-container');
    const modalTitle = document.getElementById('modal-title');

    loginContainer?.classList.remove('active');
    registerContainer?.classList.add('active');
    if (modalTitle) modalTitle.textContent = 'REGISTER';
  }

  switchToLogin(e) {
    e?.preventDefault?.();
    const loginContainer = document.getElementById('login-form-container');
    const registerContainer = document.getElementById('register-form-container');
    const modalTitle = document.getElementById('modal-title');

    registerContainer?.classList.remove('active');
    loginContainer?.classList.add('active');
    if (modalTitle) modalTitle.textContent = 'LOGIN';
  }

  async handleLogin(e) {
    e.preventDefault();

<<<<<<< HEAD
    const usernameInput = this.loginForm.querySelector('input[type="text"]');
    const passwordInput = this.loginForm.querySelector('input[type="password"]');
    const submitBtn = this.loginForm.querySelector('button[type="submit"]');

    const userName = (usernameInput?.value || '').trim();
    const password = (passwordInput?.value || '').trim();

    if (!userName || !password) {
      this.showError(this.loginForm, 'Username and password are required');
=======
    const emailInput = this.loginForm.querySelector('input[type="email"]') || this.loginForm.querySelector('input[type="text"]');
    const passwordInput = this.loginForm.querySelector('input[type="password"]');
    const submitBtn = this.loginForm.querySelector('button[type="submit"]');

    const email = (emailInput?.value || '').trim();
    const password = (passwordInput?.value || '').trim();

    if (!email || !password) {
      this.showError(this.loginForm, 'Email and password are required');
>>>>>>> upstream/main
      return;
    }

    try {
      this.setLoading(submitBtn, true);

<<<<<<< HEAD
      const response = await authApi.login(userName, password);
=======
      const response = await authApi.login(email, password);
>>>>>>> upstream/main

      // => set fake token để authApi.isAuthenticated() = true (phục vụ demo UI)
      if (!ApiClient.getToken()) {
        ApiClient.setToken('demo-token');
      }

      // lưu user info để hiển thị
      ApiClient.setUser({
<<<<<<< HEAD
        userName,
        fullName: userName,
        email: `${userName}@gmail.com`,
=======
        email,
        fullName: email,
>>>>>>> upstream/main
        address: '—',
        avatarUrl: 'assets/image/product-1.jpg',
      });

      // phát event để main.js cập nhật UI
<<<<<<< HEAD
      window.dispatchEvent(new CustomEvent('auth:login', { detail: { userName, response } }));
=======
      window.dispatchEvent(new CustomEvent('auth:login', { detail: { email, response } }));
>>>>>>> upstream/main

      // đóng modal + reset form
      this.loginForm.reset();
      this.closeModal();
    } catch (error) {
      console.error('Login error:', error);
      const msg =
        error?.message ||
        (typeof error === 'string' ? error : 'Login failed. Please try again.');
      this.showError(this.loginForm, msg);
    } finally {
      this.setLoading(submitBtn, false);
    }
  }

  async handleRegister(e) {
    e.preventDefault();

    const fullNameInput = this.registerForm.querySelector('input[type="text"]');
    const emailInput = this.registerForm.querySelector('input[type="email"]');
<<<<<<< HEAD
=======
    const phoneInput = this.registerForm.querySelector('input[type="tel"]');
>>>>>>> upstream/main
    const passwordInput = this.registerForm.querySelector('input[type="password"]');
    const submitBtn = this.registerForm.querySelector('button[type="submit"]');

    const fullName = (fullNameInput?.value || '').trim();
    const email = (emailInput?.value || '').trim();
<<<<<<< HEAD
    const password = (passwordInput?.value || '').trim();

    if (!fullName || !email || !password) {
=======
    const phoneNumber = (phoneInput?.value || '').trim();
    const password = (passwordInput?.value || '').trim();

    if (!fullName || !email || !phoneNumber || !password) {
>>>>>>> upstream/main
      this.showError(this.registerForm, 'All fields are required');
      return;
    }

    if (!this.validateEmail(email)) {
      this.showError(this.registerForm, 'Please enter a valid email');
      return;
    }

    try {
      this.setLoading(submitBtn, true);
<<<<<<< HEAD
      await authApi.register(fullName, email, '', password);
=======
      await authApi.register(fullName, email, phoneNumber, password);
>>>>>>> upstream/main

      alert('✓ Registration successful! Please login.');
      this.registerForm.reset();
      this.switchToLogin({ preventDefault: () => { } });
    } catch (error) {
      console.error('Register error:', error);
      this.showError(this.registerForm, error?.message || 'Registration failed.');
    } finally {
      this.setLoading(submitBtn, false);
    }
  }

  setupPasswordToggle() {
    const toggleButtons = document.querySelectorAll('.toggle-password');
    toggleButtons.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const wrapper = btn.closest('.password-wrapper');
        const input = wrapper?.querySelector('input');

        if (!input) return;
        input.type = input.type === 'password' ? 'text' : 'password';
      });
    });
  }

  setLoading(btn, isLoading) {
    if (!btn) return;
    if (isLoading) {
      btn.disabled = true;
      btn.dataset.originalText = btn.textContent;
      btn.textContent = 'Loading...';
    } else {
      btn.disabled = false;
      btn.textContent = btn.dataset.originalText || btn.textContent;
    }
  }

  showError(form, message) {
    let errorDiv = form.querySelector('.form-error');
    if (!errorDiv) {
      errorDiv = document.createElement('div');
      errorDiv.className = 'form-error';
      form.insertBefore(errorDiv, form.firstChild);
    }
    errorDiv.textContent = message;
    errorDiv.style.display = 'block';
  }

  validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.authModule = new AuthModule();
});