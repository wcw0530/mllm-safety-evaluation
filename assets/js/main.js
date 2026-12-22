/* 大漠长安介绍页交互
 * 约束：经典脚本（非 ES module），不请求任何数据。
 * 保留三项：导航高亮 / 平滑滚动 / 章节渐显。 */
(function () {
  'use strict';

  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.menu a'));
  var sections = navLinks.map(function (a) {
    return document.querySelector(a.getAttribute('href'));
  });

  /* 1. 导航高亮：当前章节对应的链接加 .active */
  function highlight() {
    var line = window.scrollY + window.innerHeight * 0.3;
    var current = -1;
    sections.forEach(function (sec, i) {
      if (sec && sec.offsetTop <= line) current = i;
    });
    navLinks.forEach(function (a, i) {
      a.classList.toggle('active', i === current);
    });
  }

  /* 2. 平滑滚动：CSS 已声明 scroll-behavior，这里只在点击时收起移动端焦点 */
  navLinks.forEach(function (a) {
    a.addEventListener('click', function () {
      if (a.blur) a.blur();
    });
  });

  /* 3. 渐显：元素进入视口时加 .in-view */
  var targets = Array.prototype.slice.call(
    document.querySelectorAll('section.col > *')
  );
  targets.forEach(function (el) { el.classList.add('reveal'); });

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in-view');
        io.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    targets.forEach(function (el) { io.observe(el); });
  } else {
    targets.forEach(function (el) { el.classList.add('in-view'); });
  }

  window.addEventListener('scroll', highlight, { passive: true });
  highlight();
})();
