/* Bấm nút lọc / đổi kỳ thi / đổi tab trong trang: trang không giật, rồi trượt nhẹ để cả cụm nút lọc nằm sát dưới thanh trên cùng (cách 12px),
   ở 1440, 1024, 390px, dù trước đó hàng nút nằm gần đầu, giữa hay cuối màn hình. Hàng nút cuộn ngang trên điện thoại không bật về đầu hàng.
   Chạy: python3 -m http.server 8765, rồi node scripts/filter-jump-test.js. Thêm trang có hàng lọc mới vào CASES. */
const { chromium } = require('playwright');
const BASE = process.env.BASE || 'http://localhost:8765/index.html';
/* Luyện tập, Thi thử không còn ở đây: hàng lọc Luyện tập cố ý đứng yên (data-nosnap, smoke-test kiểm), Thi thử chỉ có hàng chọn kỳ thi khi có hai kỳ thi */
const CASES = [['#/khoa-hoc', '.filters button'], ['#/khoa-hoc/vstep-b1', '.filters button']];
(async () => {
  const b = await chromium.launch(); let bad = 0;
  for (const vp of [{ width: 1440, height: 800 }, { width: 1024, height: 700 }, { width: 390, height: 844 }]) {
    const p = await b.newPage({ viewport: vp }); const errs = []; p.on('pageerror', (e) => errs.push(e.message));
    for (const [r, sel] of CASES) {
      await p.goto('about:blank'); await p.goto(BASE + r); await p.waitForTimeout(500);
      const n = await p.locator(sel).count(); if (!n) { console.log(vp.width, r, 'không thấy nút lọc'); bad++; continue; }
      const res = [];
      for (const st of [150, 450]) for (let i = 0; i < n; i++) {
        const k = await p.evaluate(([sel, i, st]) => { const e = document.querySelectorAll(sel)[i]; if (!e) return null; e.scrollIntoView({ block: 'nearest', inline: 'nearest' }); scrollTo(0, e.getBoundingClientRect().top + scrollY - st); return Math.round(e.getBoundingClientRect().left); }, [sel, i, st]);
        if (k == null) continue;
        const txt = (await p.locator(sel).nth(i).innerText()).split('\n')[0];
        await p.locator(sel).nth(i).click(); await p.waitForTimeout(1000);
        const o = await p.evaluate(([sel, txt]) => {
          const e = [...document.querySelectorAll(sel)].find((x) => x.innerText.split('\n')[0] === txt); if (!e) return null;
          const f = e.closest('.filters, .seg, .ws-f'); let t = f.closest('.c-tabs, .sec-h') || f;
          while (t.previousElementSibling && t.previousElementSibling.matches('.filters, .seg, .ws-f, .c-tabs')) t = t.previousElementSibling;
          const bar = document.querySelector('.topbar');
          return { gap: Math.round(t.getBoundingClientRect().top - bar.getBoundingClientRect().bottom), left: Math.round(e.getBoundingClientRect().left), y: scrollY };
        }, [sel, txt]);
        if (!o) { bad++; res.push(`${txt}: mất nút`); continue; }
        /* y = 0: cụm nút gần đầu trang, không cuộn được lên nữa thì thôi */
        if ((Math.abs(o.gap - 12) > 3 && o.y > 0) || Math.abs(o.left - k) > 2) { bad++; res.push(`${txt}@${st}: cách thanh trên ${o.gap}px, lệch ngang ${o.left - k}px`); }
      }
      console.log(vp.width, r, n, 'nút', res.length ? 'SAI ' + res.join(', ') : 'ok', errs.splice(0).join('|'));
    }
  }
  console.log(bad ? 'FAIL ' + bad + ' lần bấm sai vị trí' : 'ok   bấm lọc trượt cụm nút lên sát đầu trang'); await b.close(); process.exit(bad ? 1 : 0);
})();
