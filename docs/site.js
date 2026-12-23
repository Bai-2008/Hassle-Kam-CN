/* Hassle Kam. 中文版 — 交互 */
(function () {
  'use strict';

  document.documentElement.classList.add('site-ready');

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Noel：导航灯串 ---------- */
  (function () {
    var holder = document.getElementById('navLights');
    if (!holder) return;
    var colors = ['#f4cf8d', '#d94b4f', '#fceccf', '#6cc794'];
    for (var i = 0; i < 18; i++) {
      var bulb = document.createElement('i');
      bulb.style.setProperty('--c', colors[i % colors.length]);
      bulb.style.setProperty('--d', (i * 0.19).toFixed(2) + 's');
      holder.appendChild(bulb);
    }
  })();

  /* ---------- Noel：飘雪 ---------- */
  (function () {
    var canvas = document.getElementById('snow');
    if (!canvas || !canvas.getContext || reduceMotion) return;
    if (navigator.connection && navigator.connection.saveData) return;

    var ctx = canvas.getContext('2d');
    var flakes = [];
    var width = 0;
    var height = 0;
    var last = 0;

    function makeFlake(randomY) {
      var depth = Math.random();
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -12,
        r: 0.7 + depth * 1.9,
        speed: 12 + depth * 28,
        drift: (Math.random() - 0.5) * 0.22,
        sway: 0.15 + Math.random() * 0.55,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.26 + Math.random() * 0.56,
        tone: Math.random() < 0.14 ? '244, 216, 160' : '255, 250, 240'
      };
    }

    function rebuild() {
      width = window.innerWidth;
      height = window.innerHeight;
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var count = Math.max(26, Math.min(96, Math.round(width / 16)));
      flakes = [];
      for (var i = 0; i < count; i++) flakes.push(makeFlake(true));
    }

    function draw(now) {
      var elapsed = last ? Math.min(48, now - last) : 16;
      last = now;
      var dt = elapsed / 1000;
      ctx.clearRect(0, 0, width, height);
      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i];
        f.y += f.speed * dt;
        f.x += (f.drift + Math.sin(now / 1700 + f.phase) * f.sway) * dt;
        if (f.y > height + 12) {
          f.y = -12;
          f.x = Math.random() * width;
        }
        if (f.x < -12) f.x = width + 12;
        else if (f.x > width + 12) f.x = -12;
        ctx.globalAlpha = f.alpha;
        ctx.fillStyle = 'rgb(' + f.tone + ')';
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      window.requestAnimationFrame(draw);
    }

    rebuild();
    window.addEventListener('resize', rebuild, { passive: true });
    window.requestAnimationFrame(draw);
  })();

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

  /* ---------- 自动同步 GitHub 最新 Release（版本信息与镜像下载链接） ---------- */
  (function () {
    var versionEls = Array.prototype.slice.call(document.querySelectorAll('[data-release-version]'));
    var sizeEls = Array.prototype.slice.call(document.querySelectorAll('[data-release-size]'));
    var shaEls = Array.prototype.slice.call(document.querySelectorAll('[data-release-sha]'));
    var versionCodeEls = Array.prototype.slice.call(document.querySelectorAll('[data-release-versioncode]'));
    var downloadEls = Array.prototype.slice.call(document.querySelectorAll('[data-download]'));
    var checksumEls = Array.prototype.slice.call(document.querySelectorAll('[data-release-checksum]'));
    if (!versionEls.length && !sizeEls.length && !downloadEls.length) return;

    var API = 'https://api.github.com/repos/Bai-2008/Hassle-Kam-CN/releases/latest';
    var MIRROR = 'https://gh-proxy.com/';
    var MIRROR_ALT = 'https://gh-proxy.org/';

    function getVersionLabel(release) {
      var label = String(release.name || '')
        .replace(/^Hassle\s*Kam\.?\s*/i, '')
        .replace(/汉化版|中文版/g, ' ')
        .replace(/[（）()]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
      if (!label || !/\d/.test(label)) {
        label = String(release.tag_name || '').replace(/^v/i, '').trim();
      }
      return label;
    }

    function formatSize(bytes) {
      if (typeof bytes !== 'number' || !isFinite(bytes) || bytes <= 0) return '';
      var mb = bytes / 1048576;
      return (mb >= 100 ? mb.toFixed(0) : mb.toFixed(2)) + ' MB';
    }

    function setText(list, text) {
      list.forEach(function (el) { el.textContent = text; });
    }

    function setDownloadHref(kind, url) {
      downloadEls.forEach(function (el) {
        if (el.getAttribute('data-download') === kind) el.setAttribute('href', url);
      });
    }

    function findVersionCode(body) {
      var text = String(body || '');
      var patterns = [
        /^\s*[-*]\s*versionCode\s*[:：]?\s*(\d+)/im,
        /versionCode\s*[:：]?\s*(\d+)[^\n]*versionName/i,
        /versionName[^\n]*versionCode\s*[:：]?\s*(\d+)/i
      ];
      for (var i = 0; i < patterns.length; i++) {
        var m = text.match(patterns[i]);
        if (m) return m[1];
      }
      return '';
    }

    function applyRelease(release) {
      if (!release || typeof release !== 'object') return;

      var label = getVersionLabel(release);
      if (label) setText(versionEls, label);

      var assets = Array.isArray(release.assets) ? release.assets : [];
      var apks = assets.filter(function (asset) {
        return asset && /\.apk$/i.test(String(asset.name || ''));
      });
      // Only the regular build may drive the website download buttons.
      // Releases can also carry compatibility builds for other package names
      // (Fineasy-PackageName-…, MeituMeiyan-PackageName-…, same-package) and
      // site-local experiments (AI+, HDRfix).  Never pick one of those just
      // because it is first in the release asset list.
      var apk = apks.filter(function (asset) {
        var name = String(asset.name || '');
        return /^Hassle-Kam-.*-CN\.apk$/i.test(name) &&
          !/(?:package[-_ ]?name|same[-_ ]?(?:package|pkg)|AI\+|AIplus|HDRfix)/i.test(name);
      })[0];

      if (apk) {
        var direct = String(apk.browser_download_url || '');
        if (/^https:\/\/github\.com\//i.test(direct)) {
          setDownloadHref('apk', MIRROR + direct);
          setDownloadHref('apk-alt', MIRROR_ALT + direct);
          setDownloadHref('apk-direct', direct);
        }

        var size = formatSize(apk.size);
        if (size) setText(sizeEls, size);

        var digest = String(apk.digest || '');
        if (/^sha256:[0-9a-f]{64}$/i.test(digest)) {
          setText(shaEls, digest.slice(7).toLowerCase());
        }
      }

      // versionCode 不在 Release API 的独立字段里，从 Release 说明中读取；
      // 读不到时隐藏，避免展示写死的旧数字（当前版本说明里写有 versionCode）。
      var versionCode = findVersionCode(release.body);
      versionCodeEls.forEach(function (el) {
        el.hidden = !versionCode;
        if (versionCode) {
          el.textContent = '';
          el.appendChild(document.createTextNode(' · '));
          var mono = document.createElement('span');
          mono.className = 'mono';
          mono.textContent = 'versionCode ' + versionCode;
          el.appendChild(mono);
        }
      });

      var sums = assets.filter(function (asset) {
        return asset && /^sha256sums\.txt$/i.test(String(asset.name || ''));
      })[0];
      if (sums && /^https:\/\/github\.com\//i.test(String(sums.browser_download_url || ''))) {
        checksumEls.forEach(function (el) {
          el.setAttribute('href', sums.browser_download_url);
        });
      }
    }

    if (typeof window.fetch !== 'function' || typeof window.AbortController !== 'function') return;
    var controller = new AbortController();
    var deadline = window.setTimeout(function () { controller.abort(); }, 8000);

    window.fetch(API, {
      signal: controller.signal,
      cache: 'no-store',
      headers: { Accept: 'application/vnd.github+json' }
    }).then(function (response) {
      if (!response.ok) throw new Error('GitHub release API: ' + response.status);
      return response.json();
    }).then(function (release) {
      applyRelease(release);
    }).catch(function () {
      // 网络失败 / 限流时保留页面内的静态兜底版本与链接
    }).then(function () {
      window.clearTimeout(deadline);
    });
  })();
})();
