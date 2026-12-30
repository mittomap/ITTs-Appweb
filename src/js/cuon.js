/* Khung cao hơn màn hình (anh 22/12/2026: "nội dung vượt quá chiều cao màn hình thì sao, đọc hết được không"; docs/10 mục 42)
   1. Khung tự cuộn bên trong (bài đọc, danh sách bài, mục lục, menu trái, hộp thoại): còn chữ bên dưới thì mang data-con, app.css vẽ dải mờ ở đáy;
      bài đọc và hộp thoại có thêm dòng "Xem tiếp bên dưới", bấm vào thì cuộn xuống. Tới cuối thì mất.
   2. Cột đứng yên không cuộn riêng (bài giảng, tạm tính, kết quả, học phí): cao hơn màn thì trượt tới khi lộ đáy rồi mới dính (--dinh). Cùng cách với web giới thiệu (.pl-in).
   3. Cột bài đọc chưa dính (mới mở bài, đầu trang còn chiếm chỗ): cao vừa phần màn còn thấy (--cao), để đáy bài và dấu báo luôn nằm trong màn.
   4. Trang vẽ lại (chọn đáp án, đánh dấu) thay khung mới: trả lại đúng chỗ đang đọc.
   5. Bảng, hàng trượt ngang (anh 28/12/2026, bảng từ vựng bị cắt cột cuối mà không ai biết còn trượt được): còn nội dung phía nào thì mép phía đó mờ dần, bảng thì đổ bóng ánh đỏ kèm mũi tên
      (data-ng: r, l, lr; app.css), trượt tới cuối thì mất. Thêm khung trượt ngang mới thì ghi vào A.NGANG; ngat-dong-test.js báo chỗ sót. */
(function () {
  const A = (window.App = window.App || {});
  A.CUON = '.passage,.l-panel,.side,.gb-toc,.dlg-back .dlg,.q-body.has-side>*,.exam .dinh-tren,.ws-ctx-b,.sn-read,.qtr-side,.nt-body,.mqs-today,.transcript,.mk-soat,.kd-de,.kd-ben';
  A.TREO = '.q-body.has-side>.ls-gi,.ls-kem>.rl-col-q,.co-sum,.gl-res,.gx-pcol,.gx-buyc';
  A.NGANG = '.filters,.table-wrap,.vt-table-wrap,.acc-table-wrap,.er-steps,.er-wsteps,.g-ccs,.gm-grid,.mk-steps,.mk-nav:not([data-sqfit]),.mk-tabs,.gx-picks,.gx-g4,.try-r2,.qtr-scroll,.qtr-tabs,.st-tbl,.st-top,.st-tabs';
  const CHU = '.passage,.dlg-back .dlg,.q-body.has-side>*,.exam .dinh-tren,.ws-ctx-b,.sn-read,.transcript,.kd-de';
  const COT = '.q-body.has-side>*,.exam .dinh-tren,.kd-de', DOC = '.passage,' + COT + ',.ws-ctx-b,.sn-read,.transcript';
  const chu = () => (A.UI_TEXT || {}).cuonTiep || 'Xem tiếp bên dưới';
  const gan = (el, k, v) => { if (v == null) { if (el.hasAttribute(k)) el.removeAttribute(k); } else if (el.getAttribute(k) !== v) el.setAttribute(k, v); };
  const tuCuon = (el) => /auto|scroll/.test(getComputedStyle(el).overflowY);
  function xem(el) {
    if (el.scrollHeight - el.clientHeight < 25 || !tuCuon(el)) { gan(el, 'data-con', null); return; }
    gan(el, 'data-con', el.scrollHeight - el.clientHeight - el.scrollTop > 24 ? (el.matches(CHU) ? chu() + ' ↓' : '') : null);
    /* Bàn phím: khung chỉ có chữ thì phải đứng vào được để bấm mũi tên */
    if (!el.hasAttribute('tabindex') && !el.querySelector('a[href],button,input,textarea,select,[tabindex]')) el.tabIndex = 0;
  }
  const BANG = '.table-wrap,.vt-table-wrap,.acc-table-wrap,.qtr-scroll,.st-tbl';
  /* Bảng còn cột bên phải, vừa hiện trên màn: mũi tên nhún một lần (app.css), đứng giữa phần đang thấy; đã trượt ngang rồi thì thôi */
  const NHUN = '.table-wrap,.vt-table-wrap,.acc-table-wrap,.qtr-scroll', nhun = new WeakSet();
  const IO = window.IntersectionObserver ? new IntersectionObserver((es) => es.forEach((e) => {
    const el = e.target, r = e.boundingClientRect; if (!e.isIntersecting || nhun.has(el)) return;
    nhun.add(el); IO.unobserve(el); const z = r.width / el.offsetWidth || 1, y = (Math.max(r.top, 0) + Math.min(r.bottom, innerHeight)) / 2 - r.top - 14 * z;
    el.style.setProperty('--ngy', Math.round(Math.max(4, Math.min(r.height - 32 * z, y)) / z) + 'px'); el.setAttribute('data-ngn', '');
  }), { rootMargin: '0px 0px -90px' }) : null;
  addEventListener('animationend', (e) => { if (e.animationName === 'ngchi') { e.target.removeAttribute('data-ngn'); e.target.style.removeProperty('--ngy'); } });
  function ngang(el) {
    const du = el.scrollWidth - el.clientWidth, co = du > 8 && /auto|scroll/.test(getComputedStyle(el).overflowX), trai = co ? el.scrollLeft : 0, phai = co ? du - trai : 0;
    /* Dải mờ rộng theo phần đang khuất: khuất ít mờ ít, gần tới cuối thì tan dần; khung hẹp không mờ quá 14% mỗi bên */
    const tran = Math.min(el.matches(BANG) ? 88 : 44, el.clientWidth * 0.14), rong = (x) => (x > 4 ? Math.round(Math.min(tran, x * 2)) + 'px' : '');
    [['--ngl', rong(trai)], ['--ngr', rong(phai)]].forEach(([k, v]) => { if (el.style.getPropertyValue(k) !== v) { if (v) el.style.setProperty(k, v); else el.style.removeProperty(k); } });
    gan(el, 'data-ng', (trai > 4 ? 'l' : '') + (phai > 4 ? 'r' : '') || null);
    if (IO && el.matches(NHUN) && !nhun.has(el)) { if (trai > 4) { nhun.add(el); IO.unobserve(el); } else if (phai > 4) IO.observe(el); }
    if (trai > 4) gan(el, 'data-ngn', null);
    if (co && !el.hasAttribute('tabindex') && !el.querySelector('a[href],button,input,textarea,select,[tabindex]')) el.tabIndex = 0;
  }
  /* Hàng thẻ vừa hiện mà thẻ đang mở nằm khuất hay nằm trong dải mờ: đưa vào giữa khung */
  const giua = (el) => { const on = el.matches('.st-tabs,.mk-tabs,.filters') && el.querySelector(':scope>.on,:scope>[aria-selected=true],:scope>[aria-current],:scope>[aria-pressed=true]'); if (!on || el.scrollWidth - el.clientWidth < 9 || el.scrollLeft) return;
    const k = el.getBoundingClientRect(), r = on.getBoundingClientRect(), z = k.width / el.offsetWidth || 1; if (r.right > k.right - 44 * z) el.scrollLeft = on === el.lastElementChild ? el.scrollWidth : (r.left - k.left) / z - (el.clientWidth - r.width / z) / 2; }; /* thẻ cuối: tới hẳn cuối hàng, không còn dải mờ đè chữ */
  /* Thi thử trên điện thoại: hàng số câu một dòng, đổi phần thì trượt tới các câu của phần đang mở (trước đây đang làm câu 46 mà hàng số vẫn ở câu 1) */
  const toiSo = (el) => { const on = el.matches('.mk-nav') && el.querySelector(':scope>.cur[id^=nq]'); if (!on || el._so === on.id || el.scrollWidth - el.clientWidth < 9) return;
    el._so = on.id; const k = el.getBoundingClientRect(), z = k.width / el.offsetWidth || 1; el.scrollLeft += (on.getBoundingClientRect().left - k.left) / z - 40; };
  function vua(el) {
    const z = A.zf ? A.zf() : 1, r = el.getBoundingClientRect(); let v = '';
    if (r.height && getComputedStyle(el).position === 'sticky' && (el.matches('.passage') || el.querySelector('.passage') || tuCuon(el))) v = Math.max(220, Math.round((innerHeight - Math.max(0, r.top)) / z) - 12) + 'px';
    if (el.style.getPropertyValue('--cao') !== v) { if (v) el.style.setProperty('--cao', v); else el.style.removeProperty('--cao'); }
  }
  /* Chỗ đang đọc của từng khung, nhớ theo nội dung khung trong trang đang mở */
  let nho = {}, trang = A.loc.hash; const khoa = (el) => el.classList[0] + '|' + el.textContent.trim().slice(0, 80);
  const nhoCho = (el) => { if (trang !== A.loc.hash) { trang = A.loc.hash; nho = {}; } if (el.matches(DOC)) nho[khoa(el)] = [el.scrollTop, el]; };
  const traCho = (el) => { const n = trang === A.loc.hash && el.matches(DOC) && !el.scrollTop && nho[khoa(el)]; if (n && n[0] && n[1] !== el && !n[1].isConnected) el.scrollTop = n[0]; };
  function treo(el) {
    const top = document.querySelector('.topbar,.l-top'), h = el.getBoundingClientRect().height, z = A.zf ? A.zf() : 1;
    const duoi = top ? top.getBoundingClientRect().height + 14 * z : 84 * z;
    const chan = el.closest('.ls-kem') && document.querySelector('.quiz .foot'), day = 12 + (chan ? chan.getBoundingClientRect().height : 0); /* ô viết cạnh bài giảng: chừa thanh nút ở đáy */
    const v = h && h + duoi > innerHeight - day ? Math.round((innerHeight - h - day) / z) + 'px' : '';
    if (el.style.getPropertyValue('--dinh') !== v) { if (v) el.style.setProperty('--dinh', v); else el.style.removeProperty('--dinh'); }
  }
  const RO = window.ResizeObserver ? new ResizeObserver((es) => es.forEach((e) => { if (e.target.isConnected) { const t = e.target; if (t.matches(A.NGANG)) ngang(t); if (t.matches(A.TREO)) treo(t); else if (t.matches(A.CUON)) xem(t); } })) : null;
  const thay = new WeakSet();
  A.xemCuon = () => {
    document.querySelectorAll(COT).forEach(vua);
    document.querySelectorAll(A.CUON).forEach((el) => { if (RO && !thay.has(el)) { thay.add(el); RO.observe(el); traCho(el); } xem(el); });
    document.querySelectorAll(A.NGANG).forEach((el) => { if (RO && !thay.has(el)) { thay.add(el); RO.observe(el); giua(el); } toiSo(el); ngang(el); });
    document.querySelectorAll(A.TREO).forEach((el) => { if (RO && !thay.has(el)) { thay.add(el); RO.observe(el); } treo(el); });
  };
  let raf = 0; const hen = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; A.xemCuon(); }); };
  document.addEventListener('scroll', (e) => { const t = e.target; if (t === document) { if (document.querySelector(COT)) hen(); } else if (t && t.nodeType === 1) { if (t.matches(A.NGANG)) ngang(t); if (t.matches(A.CUON)) { nhoCho(t); xem(t); } } }, { capture: true, passive: true });
  addEventListener('resize', hen);
  addEventListener('animationend', (e) => { if (e.target.matches && e.target.matches(A.CUON)) hen(); }); /* bài đọc vừa trượt mở xong: lúc trượt chưa đo được còn chữ bên dưới hay không */
  /* A.morph vẽ lại trang thì gỡ mất data-con, style: gắn lại ngay trong khung hình đó */
  new MutationObserver(hen).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-con', 'data-ng', 'data-rlt', 'open'] });
  document.addEventListener('click', (e) => {
    const el = e.target; if (!el.matches || !el.matches('[data-con]:not([data-con=""])')) return;
    const r = el.getBoundingClientRect(), z = A.zf ? A.zf() : 1; if (e.clientY < r.bottom - 64 * z) return;
    el.scrollBy({ top: el.clientHeight * 0.7, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  });
  if (document.fonts && document.fonts.ready && document.fonts.ready.then) document.fonts.ready.then(hen); /* chữ tải xong thì hàng rộng ra */
  hen();
})();
