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
  let S;
  try { S = Object.assign(blank(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { S = blank(); }
  S.profile = Object.assign(blank().profile, S.profile || {});
  if (!S.mig2) { S.unlockAll = false; S.mig2 = 1; delete S.mig1; } /* mặc định khóa: học theo thứ tự 90% */

  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* bộ nhớ đầy hoặc bị chặn */ } };

  A.store = {
    get: () => S,
    save,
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
