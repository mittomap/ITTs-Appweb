/* Lưu tiến độ học trên trình duyệt (localStorage). Bản demo chưa có máy chủ. */
(function (A) {
  const KEY = 'itts-app-v1';
  const blank = () => ({
    profile: { name: '', target: 'B2', examDate: '' },
    course: 'vstep-b1ft',
    activity: {},
    lessons: {},
    tests: [],
    lastLesson: null
  });
  const KEEP = ['mig2', 'qc', 'profile', 'course', 'account', 'ownedCourses', 'orders', 'cart', 'buyer', 'mentor', 'mentorFree', 'modules', 'giftMods', 'gradePacks', 'afi', 'afiGo', 'afiAt', 'gExam', 'goals', 'sets', 'buddy', 'buddyNames', 'upsellSeen', 'intro', 'hw', 'hwSeen', 'afiPick', 'streakShield', 'shieldDays', 'shieldAt'];
  const load = () => { let n; try { n = Object.assign(blank(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { /* dữ liệu hỏng: giữ lại một bản để cứu, không để lần lưu sau đè mất */ try { const v = localStorage.getItem(KEY), bk = (A.auth ? A.auth.key(KEY) : KEY) + '-hong'; if (v && !localStorage.getItem(bk)) localStorage.setItem(bk, v); } catch (x) { /* bỏ qua */ } return null; } n.profile = Object.assign(blank().profile, n.profile || {}); delete n.xp; delete n.profile.dailyGoal; /* điểm kinh nghiệm đã bỏ (anh, 24/12/2026) */ return n; };
  let S = load() || blank();
  if (!S.mig2) { S.unlockAll = false; S.mig2 = 1; delete S.mig1; } /* mặc định khóa: học theo thứ tự 90% */

  let full = false; /* bộ nhớ đầy hoặc bị chặn: báo một lần, không để học viên tưởng đã lưu */
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); full = false; } catch (e) { if (!full && A.toast && document.getElementById('app')) { full = true; A.toast((A.UI_TEXT || {}).saveFull || 'Máy bạn đã đầy bộ nhớ nên tiến độ mới chưa lưu được.', { type: 'err', sticky: true, key: 'save-full' }); } } };

  /* Mở app ở hai tab (audit 4): tab kia vừa ghi thì tab này đọc lại ngay và vẽ lại màn hình, để lần ghi sau không đè mất đơn hay tiến độ của tab kia.
     Bản thật ghi đơn ở máy chủ (docs/04). */
  let wait = false, hen = 0, tu = 0;
  const ve = () => { if (A.reroute && document.getElementById('app')) A.reroute(); };
  const veLai = () => {
    hen = 0; tu = 0; const f = document.activeElement;
    /* đang gõ dở thì chờ rời ô, không vẽ lại dưới tay */
    if (f && /^(TEXTAREA|INPUT|SELECT)$/.test(f.tagName) && f.closest('#app')) { if (!wait) { wait = true; f.addEventListener('blur', () => setTimeout(() => { wait = false; ve(); }, 300), { once: true }); } } else ve();
  };
  window.addEventListener('storage', (e) => {
    if (e.key !== (A.auth ? A.auth.key(KEY) : KEY) || e.newValue == null) return; /* khóa thật có đuôi theo người đăng nhập (auth.js) */
    const n = load(); if (!n) return; S = n;
    /* Dữ liệu nhận ngay, màn hình gom lại vẽ một lần: tab kia mở lần đầu ghi liền khoảng 50 lượt, vẽ theo từng lượt thì tab này đứng im 10 đến 30 giây (30/12/2026, hai-the-test.js) */
    const nay = Date.now(); if (!tu) tu = nay; clearTimeout(hen); hen = setTimeout(veLai, Math.max(0, Math.min(150, tu + 600 - nay)));
  });

  A.store = {
    get: () => S,
    save,
    reload() { const n = load(); if (n) S = n; return S; },
    /* Xóa tiến độ học: khóa đã mua, đơn, phút Mentor, module, lượt chấm, thông tin cá nhân giữ nguyên */
    /* all: xóa trắng, cho dữ liệu mẫu; không có thì giữ tài khoản, đơn, thứ đã mua */
    reset(all) { const o = S; S = blank(); if (!all) KEEP.forEach((k) => { if (o[k] != null) S[k] = o[k]; }); S.clearedAt = Date.now(); if (A.clearStudy) A.clearStudy(); save(); },
    /* Vừa làm một việc học (đúng hay sai đều tính): hôm nay là ngày học, giữ chuỗi. Số lượt chỉ dùng nội bộ, không hiện cho học viên.
       Bản lưu trước 24/12/2026 để điểm kinh nghiệm ở đây; chỗ đọc chỉ xem ngày đó có mặt hay không nên dùng chung được */
    markDay() { const d = A.today(); S.activity[d] = (+S.activity[d] || 0) + 1; save(); },
    lesson(id) {
      if (!S.lessons[id]) S.lessons[id] = { picks: {}, typed: {}, spoken: {}, checks: {}, writing: {}, idx: 0, done: false };
      return S.lessons[id];
    },
    streak() {
      let n = 0; const d = new Date();
      if (S.activity[A.today()] == null) d.setDate(d.getDate() - 1);
      for (;;) {
        const k = A.dayKey(d);
        if (S.activity[k] != null) n++; else if (!(S.shieldDays || {})[k]) break; /* ngày được bảo vệ: chuỗi nối tiếp nhưng không tính thêm ngày */
        d.setDate(d.getDate() - 1);
      }
      return n;
    },
    addTest(r) { S.tests.unshift(Object.assign({ date: new Date().toISOString() }, r)); S.tests = S.tests.slice(0, 50); save(); if (r.skill === 'mock' && A.titles) A.titles.check(900); /* điểm thi thử có thể mở danh hiệu */ }
  };
})(window.App);
