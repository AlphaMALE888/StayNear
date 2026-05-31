/* ============================================================
   STAYNEAR — DASHBOARD SPECIFIC JS
   Sidebar toggle, charts (CSS-based), dashboard interactions
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  initSidebar();
  initDashboardCharts();
  initNotifications();
  initSearchFilter();
});

/* ── Sidebar Toggle (Mobile) ────────────────────────────────── */
function initSidebar() {
  const sidebar = document.querySelector('.sidebar');
  const toggle = document.querySelector('.sidebar-toggle');
  const overlay = document.querySelector('.sidebar-overlay');

  if (!sidebar) return;

  if (toggle) {
    toggle.addEventListener('click', () => {
      sidebar.classList.toggle('open');
      if (overlay) overlay.classList.toggle('active');
    });
  }

  if (overlay) {
    overlay.addEventListener('click', () => {
      sidebar.classList.remove('open');
      overlay.classList.remove('active');
    });
  }

  // Active link highlight
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  sidebar.querySelectorAll('.sidebar-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href && href.includes(currentPage)) {
      link.classList.add('active');
    }
  });
}

/* ── CSS-based Mini Charts ──────────────────────────────────── */
function initDashboardCharts() {
  // Animate bar charts on scroll
  const bars = document.querySelectorAll('.bar-chart-bar');
  if (!bars.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const height = entry.target.dataset.value;
        entry.target.style.height = height + '%';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  bars.forEach(bar => {
    bar.style.height = '0%';
    bar.style.transition = 'height 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)';
    observer.observe(bar);
  });

  // Animate donut charts
  const donuts = document.querySelectorAll('.donut-chart');
  donuts.forEach(donut => {
    const value = donut.dataset.value || 75;
    const circle = donut.querySelector('.donut-fill');
    if (circle) {
      const circumference = 2 * Math.PI * 42;
      circle.style.strokeDasharray = circumference;
      circle.style.strokeDashoffset = circumference;

      const obsDonut = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const offset = circumference - (value / 100) * circumference;
            circle.style.transition = 'stroke-dashoffset 1.2s ease';
            circle.style.strokeDashoffset = offset;
            obsDonut.unobserve(entry.target);
          }
        });
      }, { threshold: 0.3 });
      obsDonut.observe(donut);
    }
  });
}

/* ── Notifications Panel ────────────────────────────────────── */
function initNotifications() {
  const bell = document.querySelector('.notif-bell');
  const panel = document.querySelector('.notif-panel');
  if (!bell || !panel) return;

  bell.addEventListener('click', (e) => {
    e.stopPropagation();
    panel.classList.toggle('open');
  });

  document.addEventListener('click', (e) => {
    if (!panel.contains(e.target)) {
      panel.classList.remove('open');
    }
  });
}

/* ── Dashboard Search Filter ────────────────────────────────── */
function initSearchFilter() {
  const searchInput = document.querySelector('.dashboard-search');
  if (!searchInput) return;

  searchInput.addEventListener('input', debounce((e) => {
    const query = e.target.value.toLowerCase();
    const items = document.querySelectorAll('.filterable-item');
    items.forEach(item => {
      const text = item.textContent.toLowerCase();
      item.style.display = text.includes(query) ? '' : 'none';
    });
  }, 250));
}

function debounce(fn, delay) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}
