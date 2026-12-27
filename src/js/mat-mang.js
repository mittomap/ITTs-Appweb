/* Mất mạng giữa bài: sw.js giữ trang và các gói đã tải để tải lại vẫn học tiếp. Chỉ trên tên miền thật, chỉ app học viên; tắt ở RULES.offline.
   Kiểm trong máy: đặt localStorage 'itts-sw' = '1' rồi mở lại (scripts/ux-test.js) */
(function (A) {
  const N = navigator.serviceWorker; if (!N || window.ITTS_ADMIN || window.ITTS_PORTAL || !A.loc || !A.loc.clean) return;
  let thu = false; try { thu = localStorage.getItem('itts-sw') === '1'; } catch (e) { /* bỏ qua */ }
  if (location.protocol !== 'https:' && !thu) return;
  try { if (window.top !== window) return; } catch (e) { return; }
  const meta = document.querySelector('meta[name="app-version"]'), v = meta ? meta.content.replace(/^\?v=/, '') : ''; if (!v) return;
  const on = () => {
    if (A.rule && A.rule('offline') === false) { N.getRegistrations().then((L) => L.forEach((r) => r.unregister())).catch(() => {}); return; }
    N.register(A.loc.root + 'sw.js', { scope: A.loc.root }).then(() => N.ready).then((r) => {
      const gui = () => { const f = [...new Set(performance.getEntriesByType('resource').map((x) => x.name).filter((x) => x.indexOf(A.loc.root) === 0 && /\.(js|css|woff2?|png|svg|webp|jpg)(\?|$)/.test(x)))]; if (r.active) r.active.postMessage({ t: 'giu', v, f: f.concat(location.origin + location.pathname) }); };
      gui(); setTimeout(gui, 9000); window.addEventListener('hashchange', () => setTimeout(gui, 2500)); /* vào bài học thì có thêm gói bài */
    }).catch(() => {});
  };
  if (document.readyState === 'complete') setTimeout(on, 600); else window.addEventListener('load', () => setTimeout(on, 600));
})(window.App);
