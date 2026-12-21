/* صفحات تعريفية: زر «ثبّت التطبيق» يتعرّف على نوع الجهاز والمتصفح */
(function () {
  // حماية من عرض الصفحة داخل إطار في موقع آخر
  if (window.top !== window.self) { try { window.top.location.replace(window.location.href); } catch (e) { document.documentElement.style.display = "none"; } }
  var ua = navigator.userAgent || "";
  var isIOS = /iphone|ipad|ipod/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  var isAndroid = /android/i.test(ua);
  var inApp = /FBAN|FBAV|FB_IAB|Instagram|Line\/|Twitter|Snapchat|TikTok|musical_ly|Bytedance|MicroMessenger|WhatsApp|Telegram|GSA\/|; wv\)/i.test(ua);
  var standalone = (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) || navigator.standalone === true;
  var evt = null;
  var appUrl = location.origin + location.pathname.replace(/[^\/]*$/, "");

  // تسجيل ملف التخزين يجعل الموقع قابلًا للتثبيت من أي صفحة
  if ("serviceWorker" in navigator && /^https?:/.test(location.protocol)) {
    navigator.serviceWorker.register("sw.js").catch(function () {});
  }

  var box = document.getElementById("installBox");
  if (!box) return;
  if (standalone) { box.hidden = true; return; }
  if (isIOS || isAndroid || inApp) box.hidden = false;

  window.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); evt = e; box.hidden = false; });
  window.addEventListener("appinstalled", function () { box.hidden = true; });

  function sheet(html) {
    var o = document.createElement("div");
    o.className = "ls-overlay";
    o.innerHTML = '<div class="ls-sheet" role="dialog" aria-modal="true" aria-label="تثبيت التطبيق"><button type="button" class="ls-x" aria-label="إغلاق">✕</button><h3>تثبيت التطبيق</h3>' + html + '</div>';
    o.addEventListener("click", function (e) { if (e.target === o || e.target.classList.contains("ls-x")) o.remove(); });
    document.body.appendChild(o);
    return o;
  }
  function copy(text, btn) {
    var done = function () { btn.textContent = "تم النسخ ✓"; };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, function () {});
    else { var t = document.createElement("textarea"); t.value = text; document.body.appendChild(t); t.select(); try { document.execCommand("copy"); done(); } catch (e) {} t.remove(); }
  }

  box.querySelector(".ib-go").addEventListener("click", function () {
    if (evt) { evt.prompt(); evt.userChoice.then(function () { evt = null; }, function () {}); return; }
    var html;
    if (inApp) {
      html = '<p>فتحت الرابط من داخل تطبيق آخر، وهذا المتصفح لا يسمح بالتثبيت. افتح الرابط في ' + (isIOS ? "<b>Safari</b>" : "<b>Chrome</b>") + ' ثم ثبّت التطبيق.</p>' +
        (isIOS ? '<ol><li>اضغط <b>«…»</b> أو زر المشاركة.</li><li>اختر <b>«فتح في Safari»</b> أو «فتح في المتصفح».</li></ol>'
               : '<ol><li>اضغط «فتح في Chrome» بالأسفل.</li><li>أو اضغط <b>⋮</b> ثم «فتح في المتصفح».</li></ol>') +
        '<div class="ls-btns">' + (isAndroid ? '<a class="ls-go" href="intent://' + appUrl.replace(/^https?:\/\//, "") + '#Intent;scheme=https;package=com.android.chrome;end">فتح في Chrome</a>' : '') +
        '<button type="button" class="ls-copy">نسخ الرابط</button></div>';
    } else if (isIOS) {
      html = '<ol><li>اضغط زر <b>المشاركة</b> (مربع فيه سهم للأعلى)، أو <b>«…»</b> ثم «مشاركة».</li><li>اختر <b>«إضافة إلى الشاشة الرئيسية»</b> ثم <b>«إضافة»</b>.</li></ol><p class="ls-note">يعمل في Safari، وفي Chrome على الإصدارات الحديثة.</p>';
    } else if (isAndroid) {
      html = '<ol><li>افتح قائمة المتصفح <b>⋮</b>.</li><li>اختر <b>«تثبيت التطبيق»</b> أو <b>«إضافة إلى الشاشة الرئيسية»</b>.</li></ol>';
    } else {
      html = '<ol><li>في Chrome أو Edge اضغط أيقونة <b>التثبيت</b> في نهاية شريط العنوان.</li><li>أو افتح القائمة ثم <b>«تثبيت التطبيق»</b>.</li></ol>';
    }
    var o = sheet(html);
    var c = o.querySelector(".ls-copy");
    if (c) c.addEventListener("click", function () { copy(appUrl, c); });
  });
})();
