/* ==========================================================================
 * HX Design Pack — Standalone Web Navigation Shell Controller
 * Syncs Top App Bar, Desktop Tab Strip, Mobile Bottom Nav, Theme Toggle,
 * URL Hash Routing, and Share Link button for GitHub Pages deployment.
 * ========================================================================== */
(function () {
  'use strict';

  var VALID_TABS = ['calculator', 'results', 'visualization', 'datasheet', 'standards', 'all'];

  function updateNavActive(tabKey) {
    document.querySelectorAll('[data-web-tab]').forEach(function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-web-tab') === tabKey);
    });
  }

  window.__hxUpdateWebChrome = function (meta) {
    var sub = document.getElementById('web-status-text');
    var dot = document.getElementById('web-status-dot');
    var pill = document.getElementById('web-unit-pill');
    if (sub && meta.temaCode) {
      sub.textContent = 'TEMA ' + meta.temaCode + ' · Class ' + (meta.temaClass || 'R') + ' · ' + (meta.unitShort || 'METRIC');
    }
    if (pill && meta.unitShort) {
      pill.textContent = meta.unitShort;
    }
    if (dot) {
      dot.classList.remove('is-warn', 'is-err');
      if (meta.status === 'ERROR') dot.classList.add('is-err');
      else if (meta.status === 'WARN') dot.classList.add('is-warn');
    }
    if (meta.tab) updateNavActive(meta.tab);
  };

  window.webSelectTab = function (tabKey) {
    if (VALID_TABS.indexOf(tabKey) === -1) tabKey = 'calculator';
    updateNavActive(tabKey);
    if (window.hxApp && typeof window.hxApp.switchTab === 'function') {
      window.hxApp.switchTab(tabKey);
    }
    try {
      if (window.location.hash !== '#' + tabKey) {
        window.history.replaceState(null, '', '#' + tabKey);
      }
    } catch (e) {}
  };

  window.webToggleTheme = function () {
    var cur = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    var next = cur === 'dark' ? 'light' : 'dark';
    if (window.hxWebTheme) window.hxWebTheme.set(next);
    if (window.hxApp && typeof window.hxApp.setTheme === 'function') {
      window.hxApp.setTheme(next);
    } else {
      document.documentElement.setAttribute('data-theme', next);
    }
    syncThemeIcon(next);
    if (window.notebookAppApi) {
      window.notebookAppApi.showToast(next === 'dark' ? 'Dark mode enabled' : 'Light mode enabled', 'info');
    }
  };

  function syncThemeIcon(mode) {
    var btn = document.getElementById('web-theme-btn');
    if (!btn) return;
    btn.title = mode === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode';
    btn.setAttribute('aria-label', btn.title);
    btn.innerHTML = mode === 'dark'
      ? '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>'
      : '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';
  }

  window.webShareAppLink = function () {
    var url = window.location.href.split('#')[0];
    if (navigator.share) {
      navigator.share({
        title: 'HX Design Pack — Heat Exchanger Designer',
        text: 'Shell & Tube Heat Exchanger Design & Automated 58-Line TEMA Datasheet',
        url: url
      }).catch(function () {});
      return;
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () {
        if (window.notebookAppApi) window.notebookAppApi.showToast('App link copied to clipboard!', 'success');
      }).catch(function () {
        if (window.notebookAppApi) window.notebookAppApi.showToast(url, 'info');
      });
    } else if (window.notebookAppApi) {
      window.notebookAppApi.showToast(url, 'info');
    }
  };

  window.addEventListener('DOMContentLoaded', function () {
    var savedTheme = window.hxWebTheme ? window.hxWebTheme.get() : 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    syncThemeIcon(savedTheme);

    // Override toast style to reflect success/error tint
    window.__hxShowWebToast = function (msg, type) {
      var toast = document.getElementById('web-toast');
      if (!toast) return;
      toast.textContent = msg;
      toast.classList.remove('is-success', 'is-error');
      if (type === 'success') toast.classList.add('is-success');
      else if (type === 'error') toast.classList.add('is-error');
      toast.classList.add('is-visible');
      clearTimeout(window.__hxToastTimer);
      window.__hxToastTimer = setTimeout(function () { toast.classList.remove('is-visible'); }, 2600);
    };

    // Capture hash synchronously so initApp() lands cleanly without flicker
    var rawHash = (window.location.hash || '').replace('#', '').trim();
    if (VALID_TABS.indexOf(rawHash) !== -1) {
      window.__hxInitialHash = rawHash;
      updateNavActive(rawHash);
    }
  });

  window.addEventListener('hashchange', function () {
    var rawHash = (window.location.hash || '').replace('#', '').trim();
    if (VALID_TABS.indexOf(rawHash) !== -1) {
      updateNavActive(rawHash);
      if (window.hxApp && typeof window.hxApp.switchTab === 'function') {
        window.hxApp.switchTab(rawHash);
      }
    }
  });
})();
