/* ==========================================================================
 * HX Design Pack — Web Browser API Shim (Desktop, Tablet & Mobile Browsers)
 * Provides localStorage persistence, file downloads, Web Share API /
 * clipboard fallback, Print PDF, and live Web App Bar synchronization.
 * ========================================================================== */
(function () {
  'use strict';

  var STORAGE_KEY = 'hx_design_pack_web_state_v1';
  var THEME_KEY = 'hx_design_pack_web_theme_v1';

  function safeParseJson(raw, fallback) {
    if (!raw || typeof raw !== 'string') return fallback;
    try { return JSON.parse(raw); } catch (e) { return fallback; }
  }

  function downloadBlob(filename, contentType, content) {
    try {
      var blob = new Blob([content], { type: contentType + ';charset=utf-8' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = filename;
      a.rel = 'noopener';
      document.body.appendChild(a);
      a.click();
      setTimeout(function () {
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      }, 600);
      return true;
    } catch (e) {
      return false;
    }
  }

  window.hxWebTheme = {
    get: function () {
      try {
        var saved = window.localStorage.getItem(THEME_KEY);
        if (saved === 'dark' || saved === 'light') return saved;
      } catch (e) {}
      return 'light';
    },
    set: function (mode) {
      try { window.localStorage.setItem(THEME_KEY, mode === 'dark' ? 'dark' : 'light'); } catch (e) {}
    }
  };

  window.notebookAppApi = {
    getAppState: function () {
      return new Promise(function (resolve) {
        try {
          var ls = window.localStorage ? window.localStorage.getItem(STORAGE_KEY) : null;
          resolve(safeParseJson(ls, null));
        } catch (e) {
          resolve(null);
        }
      });
    },

    setAppState: function (state) {
      return new Promise(function (resolve) {
        try {
          if (window.localStorage) {
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state || {}));
          }
        } catch (e) {}
        resolve(true);
      });
    },

    triggerFileDownload: function (opts) {
      if (!opts) return false;
      var filename = opts.filename || 'HX_Design_Pack_Export.txt';
      var contentType = opts.contentType || 'text/plain';
      var content = typeof opts.content === 'string' ? opts.content : String(opts.content || '');
      var ok = downloadBlob(filename, contentType, content);
      if (ok) {
        window.notebookAppApi.showToast('Downloaded ' + filename, 'success');
      } else {
        window.notebookAppApi.showToast('Could not download file.', 'error');
      }
      return ok;
    },

    shareFile: function (opts) {
      if (!opts) return false;
      var filename = opts.filename || 'HX_Design_Pack_Export.txt';
      var contentType = opts.contentType || 'text/plain';
      var content = typeof opts.content === 'string' ? opts.content : String(opts.content || '');

      try {
        if (navigator.share && typeof File === 'function') {
          var f = new File([content], filename, { type: contentType });
          if (!navigator.canShare || navigator.canShare({ files: [f] })) {
            navigator.share({ title: filename, files: [f] }).catch(function () {});
            return true;
          }
        }
      } catch (e) {}

      return window.notebookAppApi.triggerFileDownload(opts);
    },

    shareText: function (title, text) {
      var t = String(title || 'HX Design Pack');
      var body = String(text || '');
      if (navigator.share) {
        navigator.share({ title: t, text: body }).catch(function () {});
        return true;
      }
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        navigator.clipboard.writeText(body).then(function () {
          window.notebookAppApi.showToast('Copied summary to clipboard!', 'success');
        }).catch(function () {
          window.notebookAppApi.showToast('Unable to copy automatically.', 'error');
        });
        return true;
      }
      try {
        var ta = document.createElement('textarea');
        ta.value = body;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        window.notebookAppApi.showToast('Copied summary to clipboard!', 'success');
        return true;
      } catch (e) {
        return false;
      }
    },

    notifyAppReady: function () {},

    notifyMetaUpdated: function (meta) {
      if (typeof window.__hxUpdateWebChrome === 'function') {
        window.__hxUpdateWebChrome(meta || {});
      }
    },

    showToast: function (message, type) {
      if (typeof window.__hxShowWebToast === 'function') {
        window.__hxShowWebToast(message, type);
      }
    },

    hapticTick: function () {
      if (navigator.vibrate) {
        try { navigator.vibrate(8); } catch (e) {}
      }
    }
  };
})();
