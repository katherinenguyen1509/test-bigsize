/**
 * Authentication Module (Enhanced & Merged Version)
 * Xử lý modal login/register, reCAPTCHA v2, Google Sign-In/Up
 * Tích hợp với api.js đã merge (có googleAuth + recaptchaToken)
 */

class AuthModule {
  constructor() {
    this.modal = document.getElementById('auth-modal');
    this.loginForm = document.getElementById('login-form');
    this.registerForm = document.getElementById('register-form');
    this.modalClose = document.getElementById('modal-close');
    this.toRegisterBtn = document.getElementById('to-register-btn');
    this.toLoginBtn = document.getElementById('to-login-btn');

    // Lấy config từ data-attribute body
    this.recaptchaSiteKey = document.body?.dataset?.recaptchaSiteKey || '';
    this.googleClientId = document.body?.dataset?.googleClientId || '';

    // Lưu widget ID của reCAPTCHA
    this.recaptchaWidgets = { login: null, register: null };

    this.init();
  }

  init() {
    if (!this.modal) return;

    // Đóng modal
    this.modalClose?.addEventListener('click', () => this.closeModal());
    this.modal.querySelector('.modal-overlay')?.addEventListener('click', () => this.closeModal());

    // Đóng bằng phím Esc
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.modal.classList.contains('active')) {
        this.closeModal();
      }
    });

    // Chuyển đổi giữa login/register
    this.toRegisterBtn?.addEventListener('click', (e) => this.switchToRegister(e));
    this.toLoginBtn?.addEventListener('click', (e) => this.switchToLogin(e));

    // Submit form
    this.loginForm?.addEventListener('submit', (e) => this.handleLogin(e));
    this.registerForm?.addEventListener('submit', (e) => this.handleRegister(e));

    // Toggle mắt password
    this.setupPasswordToggle();

    // Khởi tạo reCAPTCHA & Google
    this.setupRecaptcha();
    this.setupGoogleSignIn();
  }

  openModal(isRegister = false) {
    this.modal.classList.add('active');
    document.body.style.overflow = 'hidden';

    const loginContainer = document.getElementById('login-form-container');
    const registerContainer = document.getElementById('register-form-container');
    const title = document.getElementById('modal-title');

    if (isRegister) {
      title.textContent = 'REGISTER';
      loginContainer.classList.remove('active');
      registerContainer.classList.add('active');
    } else {
      title.textContent = 'LOGIN';
      registerContainer.classList.remove('active');
      loginContainer.classList.add('active');
    }

    // Reset form & error
    this.loginForm?.reset();
    this.registerForm?.reset();
    this.modal.querySelectorAll('.form-error').forEach(el => el.remove());
  }

  closeModal() {
    this.modal.classList.remove('active');
    document.body.style.overflow = '';
    this.modal.querySelectorAll('.form-error').forEach(el => el.remove());
  }

  switchToRegister(e) {
    e?.preventDefault();
    this.openModal(true);
  }

  switchToLogin(e) {
    e?.preventDefault();
    this.openModal(false);
  }

  async handleLogin(e) {
    e.preventDefault();

    const email = this.loginForm.querySelector('input[type="email"]')?.value.trim();
    const password = this.loginForm.querySelector('input[type="password"]')?.value.trim();
    const submitBtn = this.loginForm.querySelector('button[type="submit"]');

    if (!email || !password) {
      this.showError(this.loginForm, 'Please enter email and password');
      return;
    }

    const recaptchaToken = this.getRecaptchaToken('login');
    if (this.recaptchaSiteKey && !recaptchaToken) return;

    try {
      this.setLoading(submitBtn, true);
      const res = await authApi.login(email, password, recaptchaToken);

      if (res.code === 'SUCCESS' || res.data?.token) {
        
        if (res.data?.user) {
          ApiClient.setUser(res.data.user);
        } else {
          ApiClient.setUser({ email, fullName: email.split('@')[0], avatarUrl: 'assets/image/product-1.jpg' });
        }

        window.dispatchEvent(new CustomEvent('auth:login'));
        this.closeModal();
        alert('Login successfully!');
      } else {
        this.showError(this.loginForm, res.message || 'Login failed');
      }
    } catch (err) {
      this.showError(this.loginForm, err.message || 'Error occurred during login');
    } finally {
      this.setLoading(submitBtn, false);
    }
  }

  async handleRegister(e) {
    e.preventDefault();

    const fullName = this.registerForm.querySelector('input[placeholder="Full Name"]')?.value.trim();
    const email = this.registerForm.querySelector('input[type="email"]')?.value.trim();
    const phoneNumber = this.registerForm.querySelector('input[type="tel"]')?.value.trim();
    const password = this.registerForm.querySelector('input[type="password"]')?.value.trim();
    const submitBtn = this.registerForm.querySelector('button[type="submit"]');

    if (!fullName || !email || !phoneNumber || !password) {
      this.showError(this.registerForm, 'Please fill in all fields');
      return;
    }

    if (!this.validateEmail(email)) {
      this.showError(this.registerForm, 'Email invalid');
      return;
    }

    const recaptchaToken = this.getRecaptchaToken('register');
    if (this.recaptchaSiteKey && !recaptchaToken) return;

    try {
      this.setLoading(submitBtn, true);
      const res = await authApi.register(fullName, email, phoneNumber, password, recaptchaToken);

      if (res.code === 'SUCCESS') {
        alert('Sign up successfully.');
        this.registerForm.reset();
        this.resetRecaptcha('register');
        this.switchToLogin({ preventDefault: () => {} });
      } else {
        this.showError(this.registerForm, res.message || 'Sign up failed');
      }
    } catch (err) {
      this.showError(this.registerForm, err.message || 'Error occurred during registration');
    } finally {
      this.setLoading(submitBtn, false);
    }
  }

  // ======================
  // reCAPTCHA v2 (checkbox)
  // ======================
  setupRecaptcha() {
    if (!this.recaptchaSiteKey) return;

    window.onRecaptchaLoad = () => this.renderRecaptcha();
    if (window.grecaptcha) this.renderRecaptcha();
  }

  renderRecaptcha() {
    const loginEl = document.getElementById('login-recaptcha');
    const registerEl = document.getElementById('register-recaptcha');

    if (loginEl && !this.recaptchaWidgets.login) {
      this.recaptchaWidgets.login = grecaptcha.render(loginEl, {
        sitekey: this.recaptchaSiteKey,
        callback: () => {}, 
      });
    }

    if (registerEl && !this.recaptchaWidgets.register) {
      this.recaptchaWidgets.register = grecaptcha.render(registerEl, {
        sitekey: this.recaptchaSiteKey,
        callback: () => {},
      });
    }
  }

  getRecaptchaToken(type) {
    if (!this.recaptchaSiteKey) return null; 
    const widgetId = this.recaptchaWidgets[type];
    const token = grecaptcha.getResponse(widgetId);
    if (!token) {
      this.showError(type === 'login' ? this.loginForm : this.registerForm, 'Verify you are not a robot');
      return null;
    }
    return token;
  }

  resetRecaptcha(type) {
    if (grecaptcha && this.recaptchaWidgets[type] !== null) {
      grecaptcha.reset(this.recaptchaWidgets[type]);
    }
  }

  // ======================
  // Google Sign-In
  // ======================
  setupGoogleSignIn() {
    if (!this.googleClientId) return;

    const tryInitGoogle = () => {
      if (window.google?.accounts?.id) {
        google.accounts.id.initialize({
          client_id: this.googleClientId,
          callback: (response) => this.handleGoogleCredential(response),
          auto_select: true, 
        });


        const containers = document.querySelectorAll('.google-login-container');
        containers.forEach(container => {
          google.accounts.id.renderButton(container, {
            theme: 'outline',
            size: 'large',
            text: container.id.includes('login') ? 'signin_with' : 'signup_with',
            width: container.offsetWidth || 300,
          });
        });

         google.accounts.id.prompt();
      } else {
        setTimeout(tryInitGoogle, 500);
      }
    };

    tryInitGoogle();
  }

  async handleGoogleCredential(response) {
    if (!response.credential) return;

    const profile = this.decodeJwt(response.credential);

    try {
      const res = await authApi.googleAuth(response.credential);

      if (res.code === 'SUCCESS' || res.data?.token) {
        ApiClient.setToken(res.data.token);
        ApiClient.setUser({
          email: profile?.email || '',
          fullName: profile?.name || 'Google User',
          avatarUrl: profile?.picture || 'assets/image/product-1.jpg',
          userName: profile?.given_name || profile?.email.split('@')[0],
        });

        window.dispatchEvent(new CustomEvent('auth:login'));
        this.closeModal();
        alert('Đăng nhập/đăng ký bằng Google thành công!');
      }
    } catch (err) {
      this.showError(this.loginForm, 'Đăng nhập Google thất bại: ' + (err.message || 'Lỗi không xác định'));
    }
  }

  decodeJwt(token) {
    try {
      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(atob(base64).split('').map(c => {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
      }).join(''));
      return JSON.parse(jsonPayload);
    } catch (e) {
      console.error('Decode JWT error:', e);
      return {};
    }
  }

  // ======================
  // Utility functions
  // ======================
  setupPasswordToggle() {
    document.querySelectorAll('.toggle-password').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const input = btn.closest('.password-wrapper')?.querySelector('input');
        if (input) {
          input.type = input.type === 'password' ? 'text' : 'password';
        }
      });
    });
  }

  setLoading(btn, isLoading) {
    if (!btn) return;
    btn.disabled = isLoading;
    btn.textContent = isLoading ? 'Đang xử lý...' : (btn.dataset.originalText || 'SIGN IN / REGISTER');
  }

  showError(form, message) {
    let errorEl = form.querySelector('.form-error');
    if (!errorEl) {
      errorEl = document.createElement('div');
      errorEl.className = 'form-error';
      errorEl.style.color = 'red';
      errorEl.style.marginBottom = '10px';
      form.insertBefore(errorEl, form.firstChild);
    }
    errorEl.textContent = message;
  }

  validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.authModule = new AuthModule();

  // Export openModal để main.js gọi khi click icon account chưa login
  window.openAuthModal = (isRegister = false) => window.authModule.openModal(isRegister);
});