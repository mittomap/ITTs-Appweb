/* Thêm 2 module: Shadowing (nghe, ghi âm nói theo, nghe lại) và Câu mẫu Writing (kho cụm câu + ghép câu).
   Nội dung trung tâm tự soạn theo dạng đề VSTEP / APTIS. */
(function (A) {
  const { esc, icon, cam, store } = A;
  Object.assign(A.MODULES, {
    shadow: { id: 'shadow', name: 'Shadowing', href: '#/module/shadowing', price: A.MODULE_PRICE, trial: 2, desc: 'Nghe câu mẫu, ghi âm giọng mình nói theo rồi nghe lại để so. Luyện phát âm, ngữ điệu và độ trôi chảy cho phần Nói.', color: '#BE185D', tint: '#FDECF4' },
    phrase: { id: 'phrase', name: 'Câu mẫu Writing', unit: 'nhóm', href: '#/module/cau-mau', price: A.MODULE_PRICE, trial: 2, desc: 'Kho cụm câu mở bài, chuyển ý, kết luận cho thư và bài luận VSTEP, APTIS. Kèm bài tập ghép câu để nhớ lâu.', color: '#4338CA', tint: '#EEF0FF' }
  });
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const trialBox = (id, n, unit) => A.modBanner(id, `<div class="mod-trial">${icon.lock(16)}<span>Bạn đang dùng thử <b>${A.MODULES[id].trial} ${unit} đầu</b> miễn phí. Mở khóa cả ${n} ${unit} với giá ${A.money(A.MODULES[id].price)}.</span><button class="btn btn-sm b-o combo-btn" data-buymod="${id}">${icon.cart(16)} Mua module</button></div>`);

  /* ================= Shadowing ================= */
  A.SHADOW = [
    { id: 'me', name: 'Giới thiệu bản thân', lv: 'B1', s: ['My name is Lan, and I come from a small town in the north.', 'I’m currently working as an accountant in Hanoi.', 'In my free time, I usually go jogging in the park near my house.', 'I’ve been learning English for about three years.', 'I want to improve my speaking so that I can travel more confidently.'] },
    { id: 'weekend', name: 'Sở thích và cuối tuần', lv: 'B1', s: ['At the weekend, I like to sleep a bit later than usual.', 'On Saturday mornings, I often have coffee with my old friends.', 'I’m really into cooking, especially traditional Vietnamese dishes.', 'Sometimes we go for a short trip to the countryside.', 'It helps me relax and get ready for the new week.'] },
    { id: 'home', name: 'Quê hương', lv: 'B1', s: ['My hometown is famous for its beautiful beaches and fresh seafood.', 'It’s much quieter than big cities like Ho Chi Minh City.', 'The people there are friendly and always ready to help.', 'However, there aren’t many job opportunities for young people.', 'I hope my hometown will develop without losing its charm.'] },
    { id: 'work', name: 'Công việc và học tập', lv: 'B1–B2', s: ['What I like most about my job is meeting new people every day.', 'The most difficult part is dealing with tight deadlines.', 'I usually make a to-do list at the beginning of each week.', 'Working in a team has taught me to listen to other opinions.', 'In the future, I’d like to take on more responsibility.'] },
    { id: 'opinion', name: 'Nêu ý kiến (Part 3)', lv: 'B2', s: ['In my opinion, learning a foreign language opens many doors.', 'First of all, it gives you a clear advantage when looking for a job.', 'Another benefit is that you can understand other cultures better.', 'For example, I made friends with people from Japan through English.', 'All things considered, I believe it’s an investment worth making.'] },
    { id: 'solution', name: 'Thảo luận giải pháp (Part 2)', lv: 'B2', s: ['I think the best option would be a weekly sports day.', 'The main reason is that it encourages everyone to take part.', 'A free gym membership sounds good, but many people wouldn’t use it.', 'A healthy lunch menu is useful, although it doesn’t involve exercise.', 'That’s why I’d choose the sports day over the other two options.'] }
  ];
  const SB = () => (store.get().shadowBest = store.get().shadowBest || {});

  A.views.shadow = (sid) => {
    const si = sid ? A.SHADOW.findIndex((x) => x.id === sid) : -1, S = A.SHADOW[si];
    if (sid && !S) return A.views.notFound();
    if (S && A.modLocked('shadow', si)) { setTimeout(() => A.showModule('shadow'), 50); return A.views.shadow(); }
    let sDiff = 'all', qi = 0, hide = false, slow = false, rec = null, chunks = [], myURL = null, myAudio = null, rate = [], phase = 'idle', root;
    const stopAll = () => { A.tts.stop(); if (myAudio) { myAudio.pause(); myAudio = null; } if (rec && rec.state === 'recording') rec.stop(); };
    const say = (t, cb) => { const ok = A.tts.play(t, cb, slow ? 0.75 : undefined); if (!ok) A.toast('Trình duyệt chưa hỗ trợ đọc to.'); return ok; };
    function list() {
      return `<section class="card pad v-head">${cam('happy', 72)}<div><div class="eyebrow">Module · Shadowing</div><h2 style="font-size:24px">Nghe, nói theo, nghe lại</h2><p class="muted" style="font-size:14px">Mỗi bài 5 câu nói mẫu cho phần Nói VSTEP. Nghe mẫu, bấm ghi âm và nói theo đúng nhịp, rồi nghe lại để so với mẫu. Giọng của bạn chỉ lưu tạm trong trình duyệt, không gửi đi đâu.</p></div></section>
        ${trialBox('shadow', A.SHADOW.length, 'bài')}
        ${A.diffChips(A.SHADOW, (x) => x.lv, sDiff)}
        <div class="grid g-other">${A.SHADOW.map((x, i) => { if (!A.diffOk(sDiff, x.lv)) return ''; const lk = A.modLocked('shadow', i), b = SB()[x.id]; return `<button class="card sh-set${lk ? ' locked' : ''}" ${lk ? 'data-buymod="shadow"' : `data-go="#/module/shadowing/${x.id}"`}><span class="row"><span class="tag t-gray">${A.diff(x.lv).name}</span>${lk ? A.lockTag() : b != null ? `<span class="tag t-grn">${icon.check(12)} ${b}/5 giống mẫu</span>` : '<span class="tag t-gray">5 câu</span>'}</span><b>Bài ${i + 1} · ${esc(x.name)}</b><small class="muted">“${esc(x.s[0])}”</small></button>`; }).join('')}</div>`;
    }
    function play() {
      if (qi >= S.s.length) {
        const g = rate.filter((r) => r === 2).length;
        return `<section class="card pad pic-end">${cam(g >= 4 ? 'win' : g >= 2 ? 'ok' : 'meh', 96)}<h2>${g}/5 câu giống mẫu</h2><p class="bd-tease">${A.buddyName()}: ${A.line(g >= 4 ? 'win' : g >= 2 ? 'ok' : 'meh', g)}</p>
          <div class="chips"><button class="btn b-o" data-act="back">Danh sách bài</button><button class="btn b-o" data-act="again">Luyện lại</button>${si + 1 < A.SHADOW.length ? `<button class="btn b-r" data-act="nextset">Bài tiếp ${icon.next(16)}</button>` : ''}</div></section>`;
      }
      const t = S.s[qi];
      return `<section class="card pad shd">
        <div class="row"><button class="btn btn-sm b-o" data-act="back">${icon.back()} Danh sách</button><span class="muted">Bài ${si + 1} · ${esc(S.name)} · ${qi + 1}/5</span></div>
        <div class="bar" style="height:8px"><i style="width:${qi * 20}%"></i></div>
        <div class="shd-line${hide ? ' blur' : ''}" aria-live="polite">${hide ? '<span class="vh">Câu đang ẩn</span>' : ''}<p ${hide ? 'aria-hidden="true"' : ''}>${esc(t)}</p></div>
        <div class="shd-opts"><button class="sh-tog" data-act="hide" aria-pressed="${hide}">${hide ? 'Hiện câu' : 'Ẩn câu (nghe không nhìn)'}</button><button class="sh-tog" data-act="slow" aria-pressed="${slow}">${slow ? 'Tốc độ: chậm' : 'Tốc độ: thường'}</button></div>
        <div class="shd-steps">
          <button class="shd-step" data-act="listen"><span>1</span><b>${phase === 'model' ? 'Đang phát…' : 'Nghe mẫu'}</b><small>Nghe kỹ nhịp và trọng âm</small></button>
          <button class="shd-step${phase === 'rec' ? ' rec' : ''}" data-act="rec"><span>2</span><b>${phase === 'rec' ? '■ Dừng ghi âm' : myURL ? 'Ghi âm lại' : 'Ghi âm nói theo'}</b><small>${phase === 'rec' ? 'Đang ghi, nói xong bấm dừng' : 'Bấm và nói theo câu mẫu'}</small></button>
          <button class="shd-step" data-act="compare" ${myURL ? '' : 'disabled'}><span>3</span><b>So sánh</b><small>Phát mẫu rồi phát giọng bạn</small></button>
        </div>
        ${myURL ? `<div class="shd-rate"><b>Bạn thấy giống mẫu chưa?</b><div class="chips">${['Chưa giống', 'Gần giống', 'Giống rồi'].map((x, k) => `<button class="btn btn-sm ${rate[qi] === k ? 'b-r' : 'b-o'}" data-rate="${k}">${x}</button>`).join('')}</div></div>` : `<p class="muted" style="font-size:13.5px">Mẹo: nói cùng lúc hoặc ngay sau mẫu, bắt chước cả chỗ ngắt và lên xuống giọng.</p>`}
        <div class="chips"><button class="btn b-r" data-act="next">${qi < 4 ? 'Câu tiếp' : 'Xong bài'} ${icon.next(16)}</button></div></section>`;
    }
    const draw = () => { if (root) root.innerHTML = S ? play() : list(); };
    async function record() {
      if (phase === 'rec') { rec.stop(); return; }
      stopAll();
      if (!navigator.mediaDevices || !window.MediaRecorder) { A.toast('Trình duyệt chưa cho ghi âm. Bạn vẫn có thể nói theo mẫu.'); return; }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        chunks = []; rec = new MediaRecorder(stream);
        rec.ondataavailable = (e) => chunks.push(e.data);
        rec.onstop = () => { stream.getTracks().forEach((t) => t.stop()); if (myURL) URL.revokeObjectURL(myURL); myURL = URL.createObjectURL(new Blob(chunks, { type: rec.mimeType || 'audio/webm' })); phase = 'idle'; draw(); };
        rec.start(); phase = 'rec'; draw();
      } catch (e) { A.toast('Chưa có quyền dùng micro. Hãy cho phép micro trong trình duyệt.'); }
    }
    return {
      title: 'Shadowing', crumb: ['#/module', 'Module khác'],
      guard: () => (phase === 'rec' ? 'Bạn đang ghi âm. Thoát ra thì bản ghi này sẽ bị bỏ.' : null),
      html: () => '<div id="shd-root" class="stack"></div>',
      mount() { root = document.getElementById('shd-root'); draw(); },
      unmount() { stopAll(); if (myURL) URL.revokeObjectURL(myURL); },
      onClick(b) {
        const d = b.dataset;
        if (d.go) { location.hash = d.go; return; }
        if (d.diff) { sDiff = d.diff; draw(); return; }
        if (d.act === 'back') { stopAll(); location.hash = '#/module/shadowing'; return; }
        if (d.act === 'hide') { hide = !hide; draw(); return; }
        if (d.act === 'slow') { slow = !slow; draw(); return; }
        if (d.act === 'listen') { stopAll(); phase = 'model'; draw(); if (!say(S.s[qi], () => { phase = 'idle'; draw(); })) { phase = 'idle'; draw(); } return; }
        if (d.act === 'rec') { record(); return; }
        if (d.act === 'compare') { stopAll(); say(S.s[qi], () => { myAudio = new Audio(myURL); myAudio.play().catch(() => {}); }); return; }
        if (d.rate != null) { rate[qi] = +d.rate; draw(); return; }
        if (d.act === 'next') {
          stopAll(); if (rate[qi] != null) store.addXP([1, 2, 3][rate[qi]]);
          if (myURL) { URL.revokeObjectURL(myURL); myURL = null; } qi++; phase = 'idle';
          if (qi >= S.s.length) { const g = rate.filter((r) => r === 2).length; SB()[S.id] = Math.max(SB()[S.id] || 0, g); store.save(); store.addXP(5); }
          draw(); return;
        }
        if (d.act === 'again') { qi = 0; rate = []; draw(); return; }
        if (d.act === 'nextset') { if (A.modLocked('shadow', si + 1)) return A.showModule('shadow'); location.hash = '#/module/shadowing/' + A.SHADOW[si + 1].id; }
      }
    };
  };

  /* ================= Câu mẫu Writing ================= */
  A.PHRASES = [
    { id: 'open-mail', name: 'Mở thư', use: 'Thư / Email', p: [
      ['I am writing to enquire about the English course advertised on your website.', 'Tôi viết thư này để hỏi về khóa học tiếng Anh được quảng cáo trên trang web của quý vị.', 'Trang trọng'],
      ['I am writing with regard to my recent order.', 'Tôi viết thư liên quan đến đơn hàng gần đây của tôi.', 'Trang trọng'],
      ['Thank you for your email. It was great to hear from you.', 'Cảm ơn email của bạn. Rất vui khi nhận được tin bạn.', 'Thân mật'],
      ['Sorry I haven’t written for so long, but I’ve been really busy.', 'Xin lỗi lâu rồi mình không viết thư, dạo này mình bận quá.', 'Thân mật'],
      ['I hope this email finds you well.', 'Mong bạn vẫn khỏe khi nhận được thư này.', 'Thân mật / Trung tính'],
      ['Further to our phone conversation, I would like to confirm the details.', 'Tiếp theo cuộc điện thoại của chúng ta, tôi xin xác nhận lại các chi tiết.', 'Trang trọng']] },
    { id: 'request', name: 'Nêu mục đích và yêu cầu', use: 'Thư / Email', p: [
      ['I would be grateful if you could send me more information.', 'Tôi rất biết ơn nếu quý vị có thể gửi thêm thông tin.', 'Trang trọng'],
      ['Could you please let me know whether there are any places left?', 'Quý vị vui lòng cho tôi biết còn chỗ trống không?', 'Trang trọng'],
      ['I would like to request a full refund.', 'Tôi muốn yêu cầu hoàn tiền toàn bộ.', 'Phàn nàn'],
      ['I am afraid I must complain about the service I received.', 'Tôi e rằng tôi phải phàn nàn về dịch vụ tôi đã nhận.', 'Phàn nàn'],
      ['Would you mind helping me with something?', 'Bạn có phiền giúp mình một việc không?', 'Thân mật'],
      ['I was wondering if you could give me some advice.', 'Mình đang nghĩ không biết bạn có thể cho mình lời khuyên không.', 'Thân mật']] },
    { id: 'close-mail', name: 'Kết thư', use: 'Thư / Email', p: [
      ['I look forward to hearing from you.', 'Tôi mong sớm nhận được hồi âm của quý vị.', 'Trang trọng'],
      ['Please do not hesitate to contact me if you need any further information.', 'Xin đừng ngần ngại liên hệ nếu quý vị cần thêm thông tin.', 'Trang trọng'],
      ['Thank you in advance for your help.', 'Cảm ơn trước vì sự giúp đỡ của quý vị.', 'Trang trọng'],
      ['Write back soon and tell me all your news.', 'Viết thư lại sớm và kể mình nghe mọi chuyện nhé.', 'Thân mật'],
      ['Give my love to your family.', 'Gửi lời thăm gia đình bạn nhé.', 'Thân mật'],
      ['Let me know what you think.', 'Cho mình biết bạn nghĩ sao nhé.', 'Thân mật']] },
    { id: 'intro', name: 'Mở bài luận', use: 'Bài luận', p: [
      ['It is often argued that technology has made our lives easier.', 'Người ta thường cho rằng công nghệ đã làm cuộc sống dễ dàng hơn.', 'Diễn đạt lại đề'],
      ['In recent years, there has been a growing debate about online learning.', 'Những năm gần đây, có nhiều tranh luận về việc học trực tuyến.', 'Đặt vấn đề'],
      ['This essay will discuss both views before giving my own opinion.', 'Bài luận này sẽ bàn về cả hai quan điểm trước khi đưa ra ý kiến riêng.', 'Nêu hướng bài'],
      ['There are several reasons for this trend, as well as some possible solutions.', 'Có vài nguyên nhân cho xu hướng này, cũng như một số giải pháp khả thi.', 'Nêu hướng bài'],
      ['While some people believe that cities are better places to live, others disagree.', 'Trong khi một số người cho rằng thành phố là nơi tốt hơn để sống, những người khác không đồng ý.', 'Hai quan điểm'],
      ['Nowadays, more and more young people are choosing to work from home.', 'Ngày nay, ngày càng nhiều người trẻ chọn làm việc tại nhà.', 'Đặt vấn đề']] },
    { id: 'opinion', name: 'Nêu quan điểm', use: 'Bài luận', p: [
      ['In my opinion, the advantages clearly outweigh the disadvantages.', 'Theo tôi, ưu điểm rõ ràng nhiều hơn nhược điểm.', 'Quan điểm'],
      ['I strongly believe that education should be free for everyone.', 'Tôi tin chắc rằng giáo dục nên miễn phí cho mọi người.', 'Quan điểm mạnh'],
      ['From my point of view, this is a positive development.', 'Theo quan điểm của tôi, đây là một bước phát triển tích cực.', 'Quan điểm'],
      ['I partly agree with this statement.', 'Tôi đồng ý một phần với nhận định này.', 'Đồng ý một phần'],
      ['It seems to me that the government should take more action.', 'Với tôi, có vẻ như chính phủ nên hành động nhiều hơn.', 'Quan điểm nhẹ'],
      ['Personally, I am in favour of a four-day working week.', 'Cá nhân tôi ủng hộ tuần làm việc bốn ngày.', 'Quan điểm']] },
    { id: 'add', name: 'Thêm ý và ví dụ', use: 'Bài luận', p: [
      ['Firstly, online courses allow students to study at their own pace.', 'Thứ nhất, khóa học trực tuyến cho phép học viên học theo tốc độ riêng.', 'Liệt kê'],
      ['In addition, it saves a great deal of time and money.', 'Thêm vào đó, nó tiết kiệm rất nhiều thời gian và tiền bạc.', 'Thêm ý'],
      ['Another important point is that people become more independent.', 'Một điểm quan trọng khác là con người trở nên tự lập hơn.', 'Thêm ý'],
      ['For example, many students in Vietnam now learn English through apps.', 'Ví dụ, nhiều học sinh ở Việt Nam hiện học tiếng Anh qua ứng dụng.', 'Ví dụ'],
      ['A good illustration of this is the rise of electric motorbikes.', 'Một minh họa rõ cho điều này là sự phát triển của xe máy điện.', 'Ví dụ'],
      ['As a result, air quality in big cities has improved.', 'Kết quả là chất lượng không khí ở các thành phố lớn đã cải thiện.', 'Kết quả']] },
    { id: 'contrast', name: 'Đối lập và nhượng bộ', use: 'Bài luận', p: [
      ['However, there are also some serious drawbacks.', 'Tuy nhiên, cũng có một số nhược điểm nghiêm trọng.', 'Đối lập'],
      ['On the other hand, studying alone can be lonely.', 'Mặt khác, học một mình có thể cô đơn.', 'Đối lập'],
      ['Although public transport is cheap, it is often crowded.', 'Mặc dù giao thông công cộng rẻ, nó thường đông đúc.', 'Nhượng bộ'],
      ['Despite these benefits, many people are still unconvinced.', 'Bất chấp những lợi ích này, nhiều người vẫn chưa bị thuyết phục.', 'Nhượng bộ'],
      ['It is true that cities offer more jobs; nevertheless, living costs are high.', 'Đúng là thành phố có nhiều việc làm; tuy vậy, chi phí sống cao.', 'Nhượng bộ'],
      ['In contrast, life in the countryside is slower and more relaxed.', 'Ngược lại, cuộc sống ở nông thôn chậm và thư thái hơn.', 'Đối lập']] },
    { id: 'conclude', name: 'Kết luận', use: 'Bài luận', p: [
      ['In conclusion, I believe that both sides have valid points.', 'Tóm lại, tôi tin rằng cả hai phía đều có lý.', 'Kết luận'],
      ['To sum up, the benefits of this trend are greater than its problems.', 'Tóm lại, lợi ích của xu hướng này lớn hơn vấn đề của nó.', 'Kết luận'],
      ['All things considered, governments and individuals must work together.', 'Xét mọi mặt, chính phủ và cá nhân phải cùng hành động.', 'Kết luận'],
      ['Overall, it is clear that this problem has no simple solution.', 'Nhìn chung, rõ ràng vấn đề này không có giải pháp đơn giản.', 'Kết luận'],
      ['For these reasons, I would recommend investing in public transport.', 'Vì những lý do này, tôi đề xuất đầu tư vào giao thông công cộng.', 'Đề xuất'],
      ['If these steps are taken, the situation will improve in the near future.', 'Nếu thực hiện các bước này, tình hình sẽ cải thiện trong tương lai gần.', 'Dự đoán']] }
  ];
  const PB = () => (store.get().phraseBest = store.get().phraseBest || {});
  /* Chia câu thành 4–5 cụm để ghép */
  const chunkify = (s) => { const w = s.split(' '), n = w.length > 12 ? 5 : 4, size = Math.ceil(w.length / n), out = []; for (let i = 0; i < w.length; i += size) out.push(w.slice(i, i + size).join(' ')); return out; };

  A.views.phrases = (gid) => {
    const gi = gid ? A.PHRASES.findIndex((x) => x.id === gid) : -1, G = A.PHRASES[gi];
    if (gid && !G) return A.views.notFound();
    if (G && A.modLocked('phrase', gi)) { setTimeout(() => A.showModule('phrase'), 50); return A.views.phrases(); }
    let mode = 'learn', ex = null, root;
    const newEx = () => { const Q = shuffle(G.p).slice(0, 4).map((p) => { const c = chunkify(p[0]); return { p, c, pool: shuffle(c.map((x, i) => i)), built: [], state: null }; }); return { Q, i: 0, right: 0 }; };
    function list() {
      return `<section class="card pad v-head">${cam('happy', 72)}<div><div class="eyebrow">Module · Câu mẫu Writing</div><h2 style="font-size:24px">Cụm câu “ăn điểm” cho thư và bài luận</h2><p class="muted" style="font-size:14px">${A.PHRASES.length} nhóm, mỗi nhóm 6 câu mẫu có nghĩa tiếng Việt và cách dùng. Học xong thì làm bài ghép câu để nhớ lâu.</p></div></section>
        ${trialBox('phrase', A.PHRASES.length, 'nhóm')}
        <div class="grid g-other">${A.PHRASES.map((x, i) => { const lk = A.modLocked('phrase', i), b = PB()[x.id]; return `<button class="card ph-set${lk ? ' locked' : ''}" ${lk ? 'data-buymod="phrase"' : `data-go="#/module/cau-mau/${x.id}"`}><span class="row"><span class="tag t-gray">${esc(x.use)}</span>${lk ? A.lockTag() : b != null ? `<span class="tag t-grn">${icon.check(12)} Ghép đúng ${b}/4</span>` : '<span class="tag t-gray">6 câu</span>'}</span><b>Nhóm ${i + 1} · ${esc(x.name)}</b><small class="muted">${esc(x.p[0][0])}</small></button>`; }).join('')}</div>`;
    }
    function learn() {
      return `<section class="card pad stack"><div class="row"><button class="btn btn-sm b-o" data-act="back">${icon.back()} Danh sách</button><span class="muted">Nhóm ${gi + 1} · ${esc(G.name)} · ${esc(G.use)}</span></div>
        <ul class="ph-list">${G.p.map((p) => `<li><div><b>${esc(p[0])}</b><span>${esc(p[1])}</span></div><div class="ph-act"><span class="tag t-gray">${esc(p[2])}</span><button class="nt-ib" data-say="${esc(p[0])}" aria-label="Nghe câu">${icon.ear(16)}</button></div></li>`).join('')}</ul>
        <div class="chips"><button class="btn b-r" data-act="ex">Làm bài ghép câu ${icon.next(16)}</button></div></section>`;
    }
    function exercise() {
      if (ex.i >= ex.Q.length) {
        return `<section class="card pad pic-end">${cam(ex.right >= 3 ? 'win' : ex.right >= 2 ? 'ok' : 'meh', 96)}<h2>Ghép đúng ${ex.right}/4 câu</h2><p class="bd-tease">${A.buddyName()}: ${A.line(ex.right >= 3 ? 'win' : ex.right >= 2 ? 'ok' : 'meh', ex.right)}</p>
          <div class="chips"><button class="btn b-o" data-act="learn">Xem lại câu mẫu</button><button class="btn b-o" data-act="ex">Làm lại</button>${gi + 1 < A.PHRASES.length ? `<button class="btn b-r" data-act="nextset">Nhóm tiếp ${icon.next(16)}</button>` : ''}</div></section>`;
      }
      const q = ex.Q[ex.i], ans = q.built.map((k) => q.c[k]).join(' ');
      return `<section class="card pad stack ph-ex"><div class="row"><button class="btn btn-sm b-o" data-act="learn">${icon.back()} Câu mẫu</button><span class="muted">Ghép câu ${ex.i + 1}/4</span></div>
        <div class="bar" style="height:8px"><i style="width:${ex.i * 25}%"></i></div>
        <p class="ph-vi">${esc(q.p[1])}</p>
        <div class="ph-built${q.state ? ' ' + q.state : ''}" aria-live="polite">${q.built.length ? q.built.map((k, j) => `<button class="ph-chip on" data-un="${j}" ${q.state ? 'disabled' : ''}>${esc(q.c[k])}</button>`).join('') : '<span class="muted">Bấm các cụm bên dưới theo đúng thứ tự</span>'}</div>
        <div class="ph-pool">${q.pool.filter((k) => !q.built.includes(k)).map((k) => `<button class="ph-chip" data-pick="${k}" ${q.state ? 'disabled' : ''}>${esc(q.c[k])}</button>`).join('')}</div>
        ${q.state ? `${q.state === 'ok' ? A.fbSay(true, `Chính xác: <b>${esc(q.p[0])}</b>`, 'ok', ex.i || 0) : A.fbSay(false, `Câu đúng: <b>${esc(q.p[0])}</b>`, 'tease', ex.i || 0)}<div class="chips"><button class="btn b-r" data-act="exnext">Tiếp ${icon.next(16)}</button></div>`
          : `<div class="chips"><button class="btn b-o" data-act="clear" ${q.built.length ? '' : 'disabled'}>Xóa</button><button class="btn b-r" data-act="check" ${q.built.length === q.c.length ? '' : 'disabled'}>Kiểm tra</button></div>`}
        <span class="vh">${esc(ans)}</span></section>`;
    }
    const draw = () => { if (root) root.innerHTML = !G ? list() : mode === 'ex' ? exercise() : learn(); };
    return {
      title: G ? 'Câu mẫu · ' + G.name : 'Câu mẫu Writing', crumb: G ? ['#/module/cau-mau', 'Câu mẫu Writing'] : ['#/module', 'Module khác'],
      guard: () => (mode === 'ex' && ex && ex.i < ex.Q.length && (ex.i > 0 || ex.Q[0].built.length) ? 'Bạn đang làm dở bài ghép câu. Thoát ra thì lượt này sẽ không được tính.' : null),
      html: () => '<div id="ph-root" class="stack"></div>',
      mount() { root = document.getElementById('ph-root'); draw(); },
      unmount() { A.tts.stop(); },
      onClick(b) {
        const d = b.dataset;
        if (d.go) { location.hash = d.go; return; }
        if (d.say) { A.tts.play(d.say); return; }
        if (d.act === 'back') { location.hash = '#/module/cau-mau'; return; }
        if (d.act === 'learn') { mode = 'learn'; draw(); return; }
        if (d.act === 'ex') { mode = 'ex'; ex = newEx(); draw(); return; }
        if (d.act === 'nextset') { if (A.modLocked('phrase', gi + 1)) return A.showModule('phrase'); location.hash = '#/module/cau-mau/' + A.PHRASES[gi + 1].id; return; }
        const q = ex && ex.Q[ex.i]; if (!q) return;
        if (d.pick != null) q.built.push(+d.pick);
        else if (d.un != null) q.built.splice(+d.un, 1);
        else if (d.act === 'clear') q.built = [];
        else if (d.act === 'check') { const ok = q.built.map((k) => q.c[k]).join(' ') === q.p[0]; q.state = ok ? 'ok' : 'no'; if (ok) { ex.right++; store.addXP(3); } A.tts.play(q.p[0]); }
        else if (d.act === 'exnext') { ex.i++; if (ex.i >= ex.Q.length) { PB()[G.id] = Math.max(PB()[G.id] || 0, ex.right); store.save(); } }
        draw();
      }
    };
  };
})(window.App);
