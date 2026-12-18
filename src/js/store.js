/* Lưu tiến độ học trên trình duyệt (localStorage). Bản demo chưa có máy chủ. */
(function (A) {
  const KEY = 'itts-app-v1';
  const blank = () => ({
    profile: { name: '', target: 'B2', examDate: '', dailyGoal: 0, /* 0 = theo mục tiêu mặc định trong admin (A.dailyGoal) */ theme: 'light' },
    course: 'vstep-b1',
    xp: 0,
    activity: {},
    lessons: {},
    tests: [],
    lastLesson: null
  });
  const load = () => { let n; try { n = Object.assign(blank(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { return null; } n.profile = Object.assign(blank().profile, n.profile || {}); return n; };
  let S = load() || blank();
  if (!S.mig2) { S.unlockAll = false; S.mig2 = 1; delete S.mig1; } /* mặc định khóa: học theo thứ tự 90% */

  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* bộ nhớ đầy hoặc bị chặn */ } };

  /* Mở app ở hai tab (audit 4): tab kia vừa ghi thì tab này đọc lại ngay và vẽ lại màn hình, để lần ghi sau không đè mất đơn hay tiến độ của tab kia.
     Bản thật ghi đơn ở máy chủ (docs/04). */
  window.addEventListener('storage', (e) => {
    if (e.key !== (A.auth ? A.auth.key(KEY) : KEY) || e.newValue == null) return; /* khóa thật có đuôi theo người đăng nhập (auth.js) */
    const n = load(); if (!n) return; S = n;
    if (A.reroute && document.getElementById('app')) A.reroute();
  });

  A.store = {
    get: () => S,
    save,
    reload() { const n = load(); if (n) S = n; return S; },
    reset() { S = blank(); save(); },
    addXP(n) {
      if (!n) return;
      S.xp += n;
      const d = A.today();
      S.activity[d] = (S.activity[d] || 0) + n;
      save();
    },
    lesson(id) {
      if (!S.lessons[id]) S.lessons[id] = { picks: {}, typed: {}, spoken: {}, checks: {}, writing: {}, idx: 0, done: false };
      return S.lessons[id];
    },
    todayXP: () => S.activity[A.today()] || 0,
    streak() {
      let n = 0; const d = new Date();
      if (!S.activity[A.today()]) d.setDate(d.getDate() - 1);
      for (;;) {
        const k = A.dayKey(d);
        if (!S.activity[k]) break;
        n++; d.setDate(d.getDate() - 1);
      }
      return n;
    },
    addTest(r) { S.tests.unshift(Object.assign({ date: new Date().toISOString() }, r)); S.tests = S.tests.slice(0, 50); save(); if (r.skill === 'mock' && A.titles) A.titles.check(900); /* điểm thi thử có thể mở danh hiệu */ }
  };

  A.applyTheme = () => {
    const t = S.profile.theme;
    const dark = t === 'dark' || (t === 'system' && matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  };
})(window.App);
