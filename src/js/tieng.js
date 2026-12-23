/* Tiếng báo đúng, sai khi chấm từng câu: A.tieng('ok' | 'some' | 'no'). Dùng chung ở buổi học, video TOEIC, Luyện tập, Luyện nhanh, Sổ câu sai, module.
   Âm tự tạo bằng Web Audio, không cần tải file. Không dùng trong Thi thử, bài kiểm tra trình độ (lúc thi không báo đúng sai).
   Tắt chung: admin › Quy tắc học (RULES.ansSound, ansVol). Học viên tự tắt: công tắc A.tiengSw ở mục lục buổi học và Hồ sơ › Giao diện (profile.mute). */
(function (A) {
  let ac = null, last = 0;
  /* [tần số, bắt đầu (giây), dài (giây), to]: đúng đi lên, đúng một phần đi ngang, sai đi xuống. Không dùng nốt dưới 350 Hz: loa điện thoại không phát ra được */
  const NOTE = { ok: [[784, 0, .22, 1], [1175, .1, .4, 1]], some: [[659, 0, .2, .9], [659, .15, .34, .9]], no: [[494, 0, .22, 1], [370, .14, .4, 1]] };
  const prof = () => { const s = A.store.get(); return (s.profile = s.profile || {}); };
  const all = () => A.rule('ansSound') !== false && +A.rule('ansVol') > 0, off = () => !all() || !!prof().mute;
  function play(k) {
    const t0 = ac.currentTime + .02, vol = Math.max(0, Math.min(100, +A.rule('ansVol'))) / 100 * .5;
    NOTE[k].forEach(([f, at, len, v]) => [[f, 1], [f * 2, k === 'no' ? .4 : .18]].forEach(([hz, m]) => { /* nốt chính và một họa âm nhẹ, tắt dần như tiếng gõ phím đàn */
      const o = ac.createOscillator(), g = ac.createGain(), t = t0 + at;
      o.type = 'sine'; o.frequency.value = hz; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol * v * m, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + len);
      o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + len + .02);
    }));
  }
  /* Gọi ngay trong lúc học viên bấm: trình duyệt chỉ cho phát tiếng sau một lần bấm */
  A.tieng = (k) => {
    if (!NOTE[k] || off() || A.PV) return false;
    A.tieng.last = k; A.tieng.n = (A.tieng.n || 0) + 1;
    try { const C = window.AudioContext || window.webkitAudioContext; if (!C) return false; if (ac && ac.state === 'closed') ac = null; ac = ac || new C(); const t = last = Date.now(); if (ac.state === 'running') play(k); else ac.resume().then(() => { if (last === t && Date.now() - t < 400) play(k); }).catch(() => { ac = null; }); /* mở tiếng chậm quá thì bỏ, không kêu trễ sang câu sau */ } catch (e) { ac = null; return false; }
    return true;
  };
  A.tiengSw = () => (!all() ? '' : `<button type="button" class="switch" role="switch" data-tieng aria-checked="${!prof().mute}"><span class="sw-l">${A.esc((A.UI_TEXT || {}).ansSndL || 'Tiếng báo đúng, sai')}</span><span class="sw" aria-hidden="true"><i></i></span></button>`);
  document.addEventListener('click', (e) => {
    const b = e.target.closest && e.target.closest('[data-tieng]'); if (!b) return;
    const p = prof(); p.mute = !p.mute; A.store.save(); document.querySelectorAll('[data-tieng]').forEach((x) => x.setAttribute('aria-checked', String(!p.mute))); if (!p.mute) A.tieng('ok');
  });
})(window.App = window.App || {});
