(function () {
  var ua = navigator.userAgent || navigator.vendor || window.opera || '';
  var isTikTok = /TikTok|BytedanceWebview|musical_ly|trill/i.test(ua);
  if (!isTikTok) return;

  var isAndroid = /Android/i.test(ua);
  var currentUrl = window.location.href;

  if (isAndroid) {
    var scheme = window.location.protocol === 'http:' ? 'http' : 'https';
    var noScheme = currentUrl.replace(/^https?:\/\//i, '');
    var intentUrl =
      'intent://' +
      noScheme +
      '#Intent;scheme=' +
      scheme +
      ';action=android.intent.action.VIEW;end';
    window.location.href = intentUrl;
  }

  function copyText(text, onSuccess) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(onSuccess).catch(function () {
        fallbackCopy(text, onSuccess);
      });
    } else {
      fallbackCopy(text, onSuccess);
    }
  }

  function fallbackCopy(text, onSuccess) {
    var textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
      onSuccess();
    } catch (e) {}
    document.body.removeChild(textarea);
  }

  function showOverlay() {
    if (!document.body || document.getElementById('tsk-tiktok-overlay')) return;

    var overlay = document.createElement('div');
    overlay.id = 'tsk-tiktok-overlay';
    overlay.style.cssText =
      'position:fixed;inset:0;z-index:999999;background:rgba(14,44,64,0.96);color:#fff;' +
      'display:flex;flex-direction:column;align-items:center;justify-content:center;' +
      'padding:24px;text-align:center;font-family:"Plus Jakarta Sans",system-ui,sans-serif;';

    overlay.innerHTML =
      '<div style="max-width:360px;width:100%;background:#101820;border:1px solid rgba(255,255,255,0.14);border-radius:16px;padding:28px 22px;box-shadow:0 20px 50px rgba(0,0,0,0.45);">' +
        '<div style="display:inline-flex;align-items:center;justify-content:center;width:48px;height:48px;border-radius:12px;background:#AF272F;margin-bottom:14px;font-size:22px;font-weight:800;">↗</div>' +
        '<h2 style="margin:0 0 10px;font-size:20px;font-weight:700;color:#fff;">Buka di Browser</h2>' +
        '<p style="margin:0 0 20px;font-size:14px;line-height:1.6;color:#E9E7EC;">' +
          'Untuk pengalaman terbaik, klik ikon <b style="color:#fff;">titik tiga (•••)</b> di pojok kanan atas lalu pilih <b style="color:#fff;">Buka di browser / Open in browser</b>.' +
        '</p>' +
        '<button id="tsk-copy-link-btn" type="button" style="width:100%;padding:12px 18px;border:none;border-radius:10px;background:#AF272F;color:#fff;font-size:14px;font-weight:700;cursor:pointer;">' +
          'Salin Link Website' +
        '</button>' +
        '<button id="tsk-dismiss-overlay-btn" type="button" style="margin-top:14px;background:transparent;border:none;color:rgba(233,231,236,0.7);font-size:12px;cursor:pointer;text-decoration:underline;">' +
          'Tetap lanjutkan di sini' +
        '</button>' +
      '</div>';

    document.body.appendChild(overlay);

    var copyBtn = document.getElementById('tsk-copy-link-btn');
    copyBtn.addEventListener('click', function () {
      copyText(currentUrl, function () {
        copyBtn.textContent = 'Link Disalin! Tempel di Chrome / Safari';
        copyBtn.style.background = '#10B981';
      });
    });

    var dismissBtn = document.getElementById('tsk-dismiss-overlay-btn');
    dismissBtn.addEventListener('click', function () {
      overlay.remove();
    });
  }

  function init() {
    if (isAndroid) {
      setTimeout(showOverlay, 600);
    } else {
      showOverlay();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
