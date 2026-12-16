/* Hassle Kam. 中文版 — 交互 */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 导航：滚动状态 ---------- */
  var nav = document.getElementById('nav');
  if (nav) {
    var updateNav = function () {
      nav.classList.toggle('is-scrolled', window.scrollY > 24);
    };
    window.addEventListener('scroll', updateNav, { passive: true });
    updateNav();
  }

  /* ---------- 移动端菜单 ---------- */
  var menuToggle = document.getElementById('menuToggle');
  var menu = document.getElementById('menu');
  if (menuToggle && menu) {
    var setMenu = function (open) {
      document.body.classList.toggle('menu-open', open);
      menu.setAttribute('aria-hidden', String(!open));
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.setAttribute('aria-label', open ? '关闭菜单' : '打开菜单');
    };
    menuToggle.addEventListener('click', function () {
      setMenu(!document.body.classList.contains('menu-open'));
    });
    menu.addEventListener('click', function (event) {
      if (event.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && document.body.classList.contains('menu-open')) {
        setMenu(false);
        menuToggle.focus();
      }
    });
  }

  /* ---------- 滚动出现 ---------- */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if (revealEls.length) {
    if (reduceMotion || !('IntersectionObserver' in window)) {
      revealEls.forEach(function (el) { el.classList.add('in'); });
    } else {
      var io = new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            observer.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.1 });
      revealEls.forEach(function (el) { io.observe(el); });
    }
  }

  /* ---------- Hero 背景跟随指针 ---------- */
  var hero = document.querySelector('.hero');
  if (hero && !reduceMotion && window.matchMedia && window.matchMedia('(pointer: fine)').matches) {
    var frame = 0;
    hero.addEventListener('pointermove', function (event) {
      if (frame) return;
      var rect = hero.getBoundingClientRect();
      var x = (event.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
      var y = (event.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
      frame = requestAnimationFrame(function () {
        frame = 0;
        hero.style.setProperty('--mx', x.toFixed(3));
        hero.style.setProperty('--my', y.toFixed(3));
      });
    });
    hero.addEventListener('pointerleave', function () {
      hero.style.setProperty('--mx', '0');
      hero.style.setProperty('--my', '0');
    });
  }

  /* ---------- AI 色彩切换 ---------- */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.style-tab'));
  var styleImage = document.getElementById('styleImage');
  var styleDesc = document.getElementById('styleDesc');
  var styleCaption = document.getElementById('styleCaption');
  var tablist = document.querySelector('.style-tabs');
  if (tabs.length && styleImage && styleDesc && styleCaption) {
    // 预加载其它两张样张
    tabs.forEach(function (tab) {
      if (tab.dataset.image) {
        var pre = new Image();
        pre.src = tab.dataset.image;
      }
    });

    var switchStyle = function (tab) {
      if (!tab || tab.classList.contains('is-active')) return;
      tabs.forEach(function (t) {
        var active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      styleDesc.textContent = tab.dataset.desc || '';

      var figure = styleImage.closest('.style-photo');
      if (figure) figure.classList.add('is-swapping');
      var swap = function () {
        styleImage.src = tab.dataset.image;
        styleImage.alt = (tab.dataset.name || '') + ' AI 色彩样张';
        styleCaption.textContent = (tab.dataset.name || '') + ' · ' + (tab.dataset.sub || '');
        if (figure) figure.classList.remove('is-swapping');
      };

      var finish = function () {
        window.setTimeout(swap, reduceMotion ? 0 : 160);
      };
      var preload = new Image();
      preload.onload = finish;
      preload.onerror = finish;
      preload.src = tab.dataset.image;
      // 缓存/异常兜底
      window.setTimeout(function () {
        if (figure && figure.classList.contains('is-swapping')) finish();
      }, 420);
    };

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () { switchStyle(tab); });
    });

    if (tablist) {
      tablist.addEventListener('keydown', function (event) {
        var index = tabs.indexOf(document.activeElement);
        if (index < 0) return;
        var next = index;
        if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % tabs.length;
        else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index - 1 + tabs.length) % tabs.length;
        else return;
        event.preventDefault();
        tabs[next].focus();
        switchStyle(tabs[next]);
      });
    }
  }

  /* ---------- 小部件主题切换 ---------- */
  var themeButtons = Array.prototype.slice.call(document.querySelectorAll('[data-widget-theme]'));
  var widgetImages = Array.prototype.slice.call(document.querySelectorAll('[data-widget]'));
  if (themeButtons.length && widgetImages.length) {
    // 预加载浅色版本，保证切换不闪
    ['filmstrip', 'quickbar', 'dial'].forEach(function (kind) {
      var pre = new Image();
      pre.src = 'assets/widgets/' + kind + '-light.png';
    });

    themeButtons.forEach(function (button) {
      button.addEventListener('click', function () {
        var theme = button.dataset.widgetTheme;
        if (theme !== 'dark' && theme !== 'light') return;
        themeButtons.forEach(function (b) {
          var active = b === button;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        var themeLabel = theme === 'light' ? '浅色' : '深色';
        widgetImages.forEach(function (img) {
          var kind = img.dataset.widget;
          if (!kind) return;
          var next = 'assets/widgets/' + kind + '-' + theme + '.png';
          if (img.getAttribute('src') === next) return;
          img.style.opacity = '0';
          var preload = new Image();
          var apply = function () {
            img.src = next;
            var baseAlt = kind === 'filmstrip' ? 'XPAN 胶片条小部件' : (kind === 'quickbar' ? '快捷栏小部件' : '快门拨盘小部件');
            img.alt = baseAlt + '，' + themeLabel;
            img.style.opacity = '1';
          };
          preload.onload = apply;
          preload.onerror = apply;
          preload.src = next;
        });
      });
    });
  }
})();
