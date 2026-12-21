// 导航栏滚动样式 + 元素入场动画（无依赖）
(function () {
  var nav = document.getElementById('nav');
  function onScroll() {
    if (!nav) return;
    nav.classList.toggle('scrolled', window.scrollY > 24);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // 入口链接：挂在服务器 /ai/ 子路径下时用相对路径（/ai/../ecom/ -> /ecom/）；
  // 挂在 GitHub Pages 等根路径时保持 HTML 里的 IP 地址。
  var underAi = location.pathname.indexOf('/ai/') === 0;
  if (underAi) {
    document.querySelectorAll('.js-entry').forEach(function (a) {
      var app = a.getAttribute('data-app');
      if (app) a.href = '../' + app + '/';
    });
    document.querySelectorAll('.js-staff').forEach(function (a) {
      var pkg = a.getAttribute('data-pkg');
      if (pkg) a.href = '../staff/#/p/' + pkg;
    });
  } else if (location.protocol === 'file:') {
    // 本地双击打开时无法用相对路径跳转服务器，保持 HTML 里的 IP 地址
  }

  var items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('in'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  items.forEach(function (el) { io.observe(el); });
})();
