// Banner bergerak untuk halaman Amajing Labs lain (halaman tes, Tes Minat & Bakat).
// Pakai: <img data-gerak src="https://.../5bip-xdq3-ghj1/iklan/a.jpg"> lalu muat skrip ini sekali.
// Video bernama sama (.mp4) menutupi gambar saat bannernya terlihat. Hemat data / kurangi gerakan: gambar diam saja.
(function () {
  'use strict';
  if (!window.IntersectionObserver || matchMedia('(prefers-reduced-motion: reduce)').matches || (navigator.connection && (navigator.connection.saveData || /2g|3g/.test(navigator.connection.effectiveType || '')))) return;
  var mata = new IntersectionObserver(function (l) {
    l.forEach(function (e) {
      var img = e.target, v = img._video;
      if (!img.isConnected) { mata.unobserve(img); return; }
      if (!e.isIntersecting) { if (v) { v.onplaying = null; v.pause(); v.removeAttribute('src'); v.load(); v.remove(); img._video = null; } return; } // lepas dari memori
      if (!v) {
        var wadah = img.closest('.iklan-gambar') || img.closest('a') || img.parentNode;
        v = img._video = document.createElement('video');
        v.muted = v.loop = v.playsInline = true; v.setAttribute('playsinline', ''); v.setAttribute('aria-hidden', 'true'); v.tabIndex = -1;
        v.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border-radius:inherit;opacity:0;pointer-events:none';
        if (getComputedStyle(wadah).position === 'static') wadah.style.position = 'relative';
        v.style.borderRadius = getComputedStyle(img).borderRadius;
        v.onplaying = function () { v.style.opacity = 1; };
        v.src = img.src.replace(/\.jpg/, '.mp4'); wadah.appendChild(v);
      }
      var p = v.play(); if (p && p.catch) p.catch(function () { });
    });
  }, { threshold: 0.55 });
  function cari() { Array.prototype.forEach.call(document.querySelectorAll('img[data-gerak]'), function (i) { if (!i._dipantau) { i._dipantau = 1; mata.observe(i); } }); }
  // tunggu halaman selesai dulu supaya banner tidak memperlambat loading
  if (document.readyState === 'complete') cari(); else addEventListener('load', function () { setTimeout(cari, 300); });
  new MutationObserver(function () { if (document.readyState === 'complete') cari(); }).observe(document.documentElement, { childList: true, subtree: true });
})();
