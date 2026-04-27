// Poetforio — Shared UI Components & Utilities

function renderNavbar(activePage = '') {
  const user = getCurrentUser();
  return `
  <nav class="navbar" id="navbar">
    <div class="navbar-inner">
      <a href="index.html" class="navbar-brand">
        <div class="brand-icon">P</div>
        <span>Poet<span class="text-gradient">forio</span></span>
      </a>
      <div class="navbar-nav">
        <a href="index.html" class="nav-link ${activePage === 'home' ? 'active' : ''}">หน้าแรก</a>
        <a href="browse.html" class="nav-link ${activePage === 'browse' ? 'active' : ''}">ค้นหา Portfolio</a>
        <a href="templates.html" class="nav-link ${activePage === 'templates' ? 'active' : ''}">Templates</a>
        <a href="universities.html" class="nav-link ${activePage === 'universities' ? 'active' : ''}">มหาวิทยาลัย</a>
      </div>
      <div class="navbar-actions">
        ${user ? `
          <a href="dashboard.html" class="btn btn-ghost">📊 Dashboard</a>
          <div class="dropdown">
            <button class="avatar" onclick="toggleDropdown(this)" title="${user.fullName}">
              ${user.fullName ? user.fullName.charAt(0) : 'U'}
            </button>
            <div class="dropdown-menu" id="userDropdown">
              <div style="padding:var(--space-3) var(--space-4);border-bottom:1px solid var(--border-color);margin-bottom:var(--space-2)">
                <div style="font-weight:600;font-size:var(--text-sm)">${user.fullName || 'User'}</div>
                <div style="font-size:var(--text-xs);color:var(--text-tertiary)">${user.email}</div>
              </div>
              <a href="dashboard.html" class="dropdown-item">📊 Dashboard</a>
              <a href="builder.html" class="dropdown-item">✨ สร้าง Portfolio</a>
              <div class="dropdown-divider"></div>
              <button class="dropdown-item" onclick="handleLogout()" style="color:var(--color-danger)">🚪 ออกจากระบบ</button>
            </div>
          </div>
        ` : `
          <a href="login.html" class="btn btn-ghost">เข้าสู่ระบบ</a>
          <a href="register.html" class="btn btn-primary">สมัครฟรี</a>
        `}
        <button class="mobile-menu-btn" onclick="toggleMobileMenu()"><span></span></button>
      </div>
    </div>
    <div class="mobile-nav" id="mobileNav">
      <a href="index.html" class="nav-link">หน้าแรก</a>
      <a href="browse.html" class="nav-link">ค้นหา Portfolio</a>
      <a href="templates.html" class="nav-link">Templates</a>
      <a href="universities.html" class="nav-link">มหาวิทยาลัย</a>
      ${user ? `<a href="dashboard.html" class="nav-link">Dashboard</a>` : `<a href="login.html" class="nav-link">เข้าสู่ระบบ</a>`}
    </div>
  </nav>`;
}

function renderFooter() {
  return `
  <footer class="footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <div class="footer-brand">Poet<span class="text-gradient">forio</span></div>
          <p class="footer-desc">แพลตฟอร์มสร้าง Portfolio สำหรับนักศึกษาไทย — ง่าย สวย ใช้งานจริงได้</p>
        </div>
        <div>
          <h4 class="footer-title">เมนู</h4>
          <div class="footer-links">
            <a href="browse.html">ค้นหา Portfolio</a>
            <a href="templates.html">Templates</a>
            <a href="universities.html">มหาวิทยาลัย</a>
          </div>
        </div>
        <div>
          <h4 class="footer-title">สำหรับนักศึกษา</h4>
          <div class="footer-links">
            <a href="register.html">สมัครสมาชิก</a>
            <a href="builder.html">สร้าง Portfolio</a>
            <a href="#">คู่มือการใช้งาน</a>
          </div>
        </div>
        <div>
          <h4 class="footer-title">ติดต่อ</h4>
          <div class="footer-links">
            <a href="#">hello@poetforio.com</a>
            <a href="#">Facebook</a>
            <a href="#">Twitter/X</a>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2026 Poetforio. All rights reserved.</span>
        <span>Made with ❤️ for Thai Students</span>
      </div>
    </div>
  </footer>`;
}

function renderPortfolioCard(p) {
  const uni = getUniversities().find(u => u.id === p.universityId);
  return `
  <a href="portfolio.html?slug=${p.slug}" class="portfolio-card" data-id="${p.id}">
    <div class="portfolio-card-cover" style="background:linear-gradient(135deg, ${p.coverColor}22, ${p.coverColor}44)">
      <div style="display:flex;align-items:center;justify-content:center;height:100%;font-size:3rem;opacity:0.3">${p.tags[0] === 'IoT' ? '⚙️' : p.tags[0] === 'UI/UX' ? '🎨' : p.tags[0] === 'React' ? '💻' : p.tags[0] === 'Marketing' ? '💼' : p.tags[0] === 'Teaching' ? '📚' : p.tags[0] === 'Architecture' ? '🏗️' : '📄'}</div>
      <div class="portfolio-card-overlay"></div>
    </div>
    <div class="portfolio-card-info">
      <h3>${p.title}</h3>
      <div class="portfolio-card-meta">
        <span>${p.userName}</span> · <span>${uni ? uni.abbr : ''}</span> · <span>👁 ${p.viewCount.toLocaleString()}</span>
      </div>
      <div class="portfolio-card-tags">
        ${p.tags.map(t => `<span class="badge badge-primary">${t}</span>`).join('')}
      </div>
    </div>
  </a>`;
}

// Interactions
function toggleDropdown(btn) {
  const menu = btn.nextElementSibling;
  menu.classList.toggle('active');
  document.addEventListener('click', function handler(e) {
    if (!btn.contains(e.target) && !menu.contains(e.target)) {
      menu.classList.remove('active');
      document.removeEventListener('click', handler);
    }
  });
}

function toggleMobileMenu() {
  document.getElementById('mobileNav').classList.toggle('active');
}

function handleLogout() {
  logout();
  window.location.href = 'index.html';
}

// Navbar scroll effect
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  if (nav) nav.classList.toggle('scrolled', window.scrollY > 20);
});

// Toast notification
function showToast(message, type = 'success') {
  let container = document.querySelector('.toast-container');
  if (!container) { container = document.createElement('div'); container.className = 'toast-container'; document.body.appendChild(container); }
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `<span>${type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️'}</span><span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => { toast.style.opacity = '0'; toast.style.transform = 'translateX(100%)'; setTimeout(() => toast.remove(), 300); }, 3000);
}

// Intersection Observer for animations
function observeAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('animate-fade-in-up'); entry.target.style.opacity = '1'; }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.observe').forEach(el => { el.style.opacity = '0'; observer.observe(el); });
}

document.addEventListener('DOMContentLoaded', observeAnimations);
