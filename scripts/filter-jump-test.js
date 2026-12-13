/* Bấm nút lọc / đổi kỳ thi / đổi tab trong trang: nút vừa bấm phải đứng yên trên màn hình (lệch tối đa 2px), ở 1440, 1024, 390px, khi hàng nút nằm gần đầu (120px) và giữa màn hình (500px).
   Chạy: python3 -m http.server 8765, rồi node scripts/filter-jump-test.js. Thêm trang có hàng lọc mới vào CASES. */
const { chromium } = require('playwright');
const BASE = process.env.BASE || 'http://localhost:8765/index.html';
const CASES = [['#/luyen-tap', '.filters button'], ['#/khoa-hoc', '.filters button'], ['#/thi-thu', '.filters button'], ['#/khoa-hoc/vstep-b1', '.filters button']];
(async () => {
  const b = await chromium.launch(); let bad = 0;
  for (const vp of [{ width: 1440, height: 800 }, { width: 1024, height: 700 }, { width: 390, height: 844 }]) {
    const p = await b.newPage({ viewport: vp }); const errs = []; p.on('pageerror', (e) => errs.push(e.message));
    for (const [r, sel] of CASES) {
      await p.goto('about:blank'); await p.goto(BASE + r); await p.waitForTimeout(500);
      const n = await p.locator(sel).count(); if (!n) { console.log(vp.width, r, 'no chips'); continue; }
      const res = [];
      for (const startTop of [120, 500]) for (let i = 0; i < n; i++) {
        const k = await p.evaluate(([sel, i, st]) => { const e = document.querySelectorAll(sel)[i]; if (!e) return null; scrollTo(0, e.getBoundingClientRect().top + scrollY - st); return Math.round(e.getBoundingClientRect().top); }, [sel, i, startTop]);
        if (k == null) continue;
        const txt = (await p.locator(sel).nth(i).innerText()).split('\n')[0];
        await p.locator(sel).nth(i).click(); await p.waitForTimeout(150);
        const t2 = await p.evaluate(([sel, txt]) => { const e = [...document.querySelectorAll(sel)].find((x) => x.innerText.split('\n')[0] === txt); return e ? Math.round(e.getBoundingClientRect().top) : null; }, [sel, txt]);
        const d = t2 == null ? 'gone' : t2 - k; if (d === 'gone' || Math.abs(d) > 2) { bad++; res.push(`${txt}@${k}:${d}`); }
      }
      console.log(vp.width, r, n, 'chips', res.length ? 'JUMP ' + res.join(', ') : 'ok', errs.splice(0).join('|'));
    }
  }
  console.log(bad ? 'FAIL ' + bad + ' lần bấm làm nút xê dịch' : 'ok   mọi hàng lọc đứng yên'); await b.close(); process.exit(bad ? 1 : 0);
})();
