// 宏道柒柒 視障按摩 - 全站通用前端互動腳本
document.addEventListener('DOMContentLoaded', function() {
  const toggleBtn = document.getElementById('mobileNavToggle');
  const navMenu = document.getElementById('navMenu');
  const toggleIcon = document.getElementById('navToggleIcon');
  const toggleText = document.getElementById('navToggleText');

  if (toggleBtn && navMenu) {
    toggleBtn.addEventListener('click', function(e) {
      e.stopPropagation();
      const isActive = navMenu.classList.toggle('active');
      if (toggleIcon) toggleIcon.innerText = isActive ? '✕' : '☰';
      if (toggleText) toggleText.innerText = isActive ? '關閉' : '選單';
      toggleBtn.setAttribute('aria-expanded', isActive ? 'true' : 'false');
    });

    // 點擊選單內部連結時自動收合選單
    navMenu.querySelectorAll('.nav-link, .btn-nav-booking').forEach(function(link) {
      link.addEventListener('click', function() {
        navMenu.classList.remove('active');
        if (toggleIcon) toggleIcon.innerText = '☰';
        if (toggleText) toggleText.innerText = '選單';
        toggleBtn.setAttribute('aria-expanded', 'false');
      });
    });

    // 點擊網頁其他任何地方自動收合
    document.addEventListener('click', function(e) {
      if (navMenu.classList.contains('active')) {
        if (!navMenu.contains(e.target) && !toggleBtn.contains(e.target)) {
          navMenu.classList.remove('active');
          if (toggleIcon) toggleIcon.innerText = '☰';
          if (toggleText) toggleText.innerText = '選單';
          toggleBtn.setAttribute('aria-expanded', 'false');
        }
      }
    });
  }
});
