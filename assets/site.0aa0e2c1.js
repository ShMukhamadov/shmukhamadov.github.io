/* Shokhruz Mukhamadov · site script: menu, theme, click-to-load video, old links */
(function () {
  'use strict';
  var d = document;
  var root = d.documentElement;

  /* Mobile menu */
  var nav = d.querySelector('.site-nav');
  var toggle = nav && nav.querySelector('.nav-toggle');
  var list = nav && nav.querySelector('.nav-list');
  if (toggle && list) {
    toggle.hidden = false;
    var setOpen = function (open) {
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    };
    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });
    d.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        setOpen(false);
        toggle.focus();
      }
    });
    d.addEventListener('click', function (e) {
      if (nav.classList.contains('is-open') && !nav.contains(e.target)) setOpen(false);
    });
    list.addEventListener('click', function (e) {
      if (e.target.closest('a')) setOpen(false);
    });
    nav.addEventListener('focusout', function (e) {
      if (nav.classList.contains('is-open') && e.relatedTarget && !nav.contains(e.relatedTarget)) setOpen(false);
    });
    var wide = window.matchMedia('(min-width: 48rem)');
    var onWide = function () { if (wide.matches) setOpen(false); };
    if (wide.addEventListener) wide.addEventListener('change', onWide); else wide.addListener(onWide);
  }

  /* Theme switch: remembers the choice; otherwise follows the system setting */
  var themeBtn = d.querySelector('.theme-toggle');
  if (themeBtn) {
    themeBtn.hidden = false;
    var darkMq = window.matchMedia('(prefers-color-scheme: dark)');
    var current = function () {
      var t = root.getAttribute('data-theme');
      return (t === 'light' || t === 'dark') ? t : (darkMq.matches ? 'dark' : 'light');
    };
    var label = function () {
      var text = current() === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';
      themeBtn.setAttribute('aria-label', text);
      themeBtn.setAttribute('title', text);
    };
    label();
    themeBtn.addEventListener('click', function () {
      var next = current() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
      label();
    });
    if (darkMq.addEventListener) darkMq.addEventListener('change', label);
  }

  /* Videos load only when asked. Inside a frame (such as a preview) the link opens YouTube instead. */
  var framed = false;
  try { framed = window.self !== window.top; } catch (e) { framed = true; }
  if (!framed) {
    d.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a.video-link[data-yt]');
      if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      var id = a.getAttribute('data-yt');
      var start = parseInt(a.getAttribute('data-start') || '0', 10);
      var f = d.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) + '?autoplay=1&rel=0' + (start > 0 ? '&start=' + start : '');
      f.title = a.getAttribute('data-title') || 'Video';
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      f.setAttribute('allowfullscreen', '');
      f.referrerPolicy = 'strict-origin-when-cross-origin';
      a.parentNode.replaceChild(f, a);
      f.focus();
    });
  }

  /* Old section links typed or followed on this page */
  var map = window.__oldLinks;
  if (map) {
    window.addEventListener('hashchange', function () {
      var t = map[location.hash];
      if (t) location.replace(t);
    });
  }
})();
