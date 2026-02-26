/**
 * Big Size Fashion - Main JavaScript
 * Handles navigation, page routing, and interactive elements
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
    });
  });
}

// =============================================
// PRODUCT INTERACTIONS
// =============================================
function initFavoriteButtons() {
  document.querySelectorAll('.favorite-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();

      const svg = btn.querySelector('svg');
      if (!svg) return;

      const isFilled = svg.getAttribute('fill') === 'currentColor';
      svg.setAttribute('fill', isFilled ? 'none' : 'currentColor');

      btn.style.transform = 'scale(1.2)';
      setTimeout(() => (btn.style.transform = 'scale(1)'), 150);
    });
  });
}

// =============================================
// BUTTON INTERACTIONS
// =============================================
function initButtons() {
  document.querySelectorAll('.shop-link').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      showPageById('products');
    });
  });

  document.querySelector('.view-more a')?.addEventListener('click', (e) => {
    e.preventDefault();
    showPageById('products');
  });
}

// =============================================
// ACCOUNT DROPDOWN + PROFILE
// =============================================
function toggleAccountDropdown() {
  const dd = document.getElementById('account-dropdown');
  if (!dd) return;

  dd.classList.toggle('open');
  const isOpen = dd.classList.contains('open');
  dd.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
}

function closeAccountDropdown() {
  const dd = document.getElementById('account-dropdown');
  if (!dd) return;

  dd.classList.remove('open');
  dd.setAttribute('aria-hidden', 'true');
}

function hydrateAccountName() {
  const user = ApiClient.getUser();
  const nameEl = document.getElementById('account-name');
  if (nameEl) nameEl.textContent = user?.userName || 'Guest';
}

function initAccountMenu() {
  hydrateAccountName();

  const dd = document.getElementById('account-dropdown');
  if (!dd) return;

  // close button
  document.getElementById('account-dropdown-close')?.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    closeAccountDropdown();
  });

  dd.addEventListener('click', (e) => {
    const profileBtn = e.target.closest('#menu-profile');
    const ordersBtn  = e.target.closest('#menu-orders');
    const logoutBtn  = e.target.closest('#menu-logout');

    if (profileBtn) {
      e.preventDefault();
      closeAccountDropdown();

      const user = ApiClient.getUser();

      if (typeof hydrateProfileFromUser === 'function' && user) {
        hydrateProfileFromUser(user);
      }

      showPageById('profile');
      return;
    }

    if (ordersBtn) {
      e.preventDefault();
      closeAccountDropdown();
      alert('My order (waiting API/order page)');
      return;
    }

    if (logoutBtn) {
  e.preventDefault();
  closeAccountDropdown();
  onLogout();
  return;
    }
  });
    document.addEventListener('click', (e) => {
    const clickedInsideDropdown = e.target.closest('#account-dropdown');
    const clickedAccountBtn = e.target.closest('#account-btn');

    if (!clickedInsideDropdown && !clickedAccountBtn) {
      closeAccountDropdown();
          }
  });
}

// =============================================
// HEADER ICONS
// =============================================
function initHeaderIcons() {
  const iconButtons = document.querySelectorAll('.header-icons .icon-btn');

  iconButtons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();

      // Account button logic
      if (btn.id === 'account-btn') {
        e.stopPropagation();

        if (authApi.isAuthenticated()) {
          hydrateAccountName();
          toggleAccountDropdown();
        } else {
          window.authModule?.openModal();
        }
        return;
      }

      const title = btn.getAttribute('title');
      const actions = {
        Search: 'Opening search...',
        Messages: 'Opening messages...',
        Cart: 'Opening shopping cart...',
      };
      console.log(actions[title] || 'Button clicked');
    });
  });
}

// =============================================
// FOOTER
// =============================================
function initFooterLinks() {
  document.querySelectorAll('.social-icons a').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      console.log(`Opening ${link.getAttribute('title')}...`);
    });
  });

  const newsletterBtn = document.querySelector('.newsletter-btn');
  newsletterBtn?.addEventListener('click', (e) => {
    e.preventDefault();
    const emailInput = document.querySelector('.newsletter-input');
    const email = (emailInput?.value || '').trim();

    if (email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      alert(`Thank you for subscribing with ${email}!`);
      emailInput.value = '';
    } else {
      alert('Please enter a valid email address');
    }
  });
}

// =============================================
// SCROLL EFFECT
// =============================================
function initScrollEffect() {
  const header = document.querySelector('.header');
  if (!header) return;

  window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    header.style.boxShadow =
      scrollTop > 100 ? '0 4px 16px rgba(0, 0, 0, 0.12)' : '0 2px 8px rgba(0, 0, 0, 0.08)';
  });
}

// =============================================
// HELPERS
// =============================================
function showPageById(pageId) {
  closeAccountDropdown();
  const navLinks = document.querySelectorAll('.nav-link[data-page]');
  const pageContents = document.querySelectorAll('.page-content');

  pageContents.forEach((page) => page.classList.remove('active'));
  document.getElementById(pageId)?.classList.add('active');

  navLinks.forEach((nav) =>
    nav.classList.toggle('active', nav.getAttribute('data-page') === pageId)
  );

  window.scrollTo({ top: 0, behavior: 'smooth' });
  logEvent('page_view', { page: pageId });
}
function hydrateProfileFromUser(user) {
  if (!user) return;

  const avatar = document.getElementById('profile-avatar');
  const fullName = document.getElementById('profile-fullname');
  const userName = document.getElementById('profile-userName');
  const handle = document.getElementById('profile-handle');

  const tableName = document.getElementById('profile-table-name');
  const tableEmail = document.getElementById('profile-table-email');
  const tableAddress = document.getElementById('profile-table-address');

  if (avatar && user.avatarUrl) avatar.src = user.avatarUrl;

  const displayName = user.fullName || user.userName || '—';

  if (fullName) fullName.textContent = displayName;
  if (userName) userName.textContent = user.userName || '—';
  if (handle) handle.textContent = '@' + (user.userName || '—');

  if (tableName) tableName.textContent = displayName;
  if (tableEmail) tableEmail.textContent = user.email || '—';
  if (tableAddress) tableAddress.textContent = user.address || '—';
}
function onLogout(e) {
  e?.preventDefault?.();
  authApi.logout?.();
  hydrateAccountName();
  closeAccountDropdown();
  showPageById('home');
  alert('Logged out!');
}
// =============================================
// EVENT LOGGING (optional)
// =============================================
function logEvent(eventName, eventData = {}) {
  const eventLog = {
    event: eventName,
    timestamp: new Date().toISOString(),
    data: eventData,
    userAgent: navigator.userAgent,
  };

  // Future: Send to analytics service
  // fetch('/api/analytics', { method: 'POST', body: JSON.stringify(eventLog) });
  // console.log('[analytics]', eventLog);
}

// =============================================
// PRODUCT DATA (optional demo)
// =============================================
const productsData = {
  featured: [
    { id: 1, name: 'Striped T-shirt', brand: 'Madison Fashion', price: 120, image: 'assets/image/product-1.jpg', rating: 4, isFeatured: true },
    { id: 2, name: 'Teal T-shirt', brand: 'Madison Fashion', price: 120, image: 'assets/image/product-2.jpg', rating: 4, isFeatured: true },
  ],
  latest: [
    { id: 3, name: 'Cut-Out Midi Dress', originalPrice: 163, salePrice: 289, image: 'assets/image/product-3.jpg', isOnSale: true },
    { id: 4, name: 'Cut-Out Midi Dress', originalPrice: 163, salePrice: 289, image: 'assets/image/product-4.jpg', isOnSale: true },
  ],
};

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

  window.addEventListener('auth:login', () => {
    hydrateAccountName();
    closeAccountDropdown();
  });

  document.getElementById('profile-logout')?.addEventListener('click', onLogout);
  document.getElementById('profile-logout-link')?.addEventListener('click', onLogout);

  console.log('Application initialized successfully!');
});