/* Tiếng báo đúng, sai khi chấm từng câu: A.tieng('ok' | 'some' | 'no'). Dùng chung ở buổi học, video TOEIC, Luyện tập, Luyện nhanh, Sổ câu sai, module.
   Âm tự tạo bằng Web Audio, không cần tải file. Không dùng trong Thi thử, bài kiểm tra trình độ (lúc thi không báo đúng sai).
   Tắt chung: admin › Quy tắc học (RULES.ansSound, ansVol). Học viên tự tắt: công tắc A.tiengSw ở mục lục buổi học và Hồ sơ › Giao diện (profile.mute). */
(function (A) {
  let ac = null, last = null;
  /* [tần số, bắt đầu (giây), dài (giây), to] */
  const NOTE = { ok: [[784, 0, .22, 1], [1175, .1, .38, 1]], some: [[659, 0, .3, .9]], no: [[330, 0, .2, .9], [247, .13, .34, .9]] };
  const prof = () => { const s = A.store.get(); return (s.profile = s.profile || {}); };
  const off = () => A.rule('ansSound') === false || !!prof().mute;
  function play(k) {
    const t0 = ac.currentTime + .02, vol = Math.max(0, Math.min(100, +A.rule('ansVol'))) / 100 * .5;
    if (!(vol > 0)) return;
    NOTE[k].forEach(([f, at, len, v]) => [[f, 1], [f * 2, .18]].forEach(([hz, m]) => { /* nốt chính và một họa âm nhẹ, tắt dần như tiếng gõ phím đàn */
      const o = ac.createOscillator(), g = ac.createGain(), t = t0 + at;
      o.type = 'sine'; o.frequency.value = hz; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol * v * m, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + len);
      o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + len + .02);
    }));
  }
  /* Gọi ngay trong lúc học viên bấm: trình duyệt chỉ cho phát tiếng sau một lần bấm */
  A.tieng = (k) => {
    if (!NOTE[k] || off() || A.PV) return false;
    A.tieng.last = last = k; A.tieng.n = (A.tieng.n || 0) + 1;
    try { const C = window.AudioContext || window.webkitAudioContext; if (!C) return false; ac = ac || new C(); if (ac.state === 'running') play(k); else ac.resume().then(() => { if (last === k) play(k); }).catch(() => {}); } catch (e) { return false; }
    return true;
  };
  A.tiengSw = () => (A.rule('ansSound') === false ? '' : `<button type="button" class="switch" role="switch" data-tieng aria-checked="${!prof().mute}"><span class="sw-l">${A.esc((A.UI_TEXT || {}).ansSndL || 'Tiếng báo đúng, sai')}</span><span class="sw" aria-hidden="true"><i></i></span></button>`);
  document.addEventListener('click', (e) => {
    const b = e.target.closest && e.target.closest('[data-tieng]'); if (!b) return;
    const p = prof(); p.mute = !p.mute; A.store.save(); document.querySelectorAll('[data-tieng]').forEach((x) => x.setAttribute('aria-checked', String(!p.mute))); if (!p.mute) A.tieng('ok');
  });
})(window.App = window.App || {});
