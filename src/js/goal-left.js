/* Người đã mua đổi đầu ra hoặc đổi kỳ thi trong cùng gói (anh 23/12/2026): so thời gian còn lại với lộ trình vừa chọn.
   A.goalLeft(R): R = kết quả A.goalRun. Trả null khi chưa mua gì, hoặc chọn lớp có giáo viên.
   { st: 'du' | 'thieu' | 'het' | 'khac', du, conNgay, canNgay, thieuNgay, thang (số tháng cần gia hạn), gio (số giờ mỗi ngày để kịp trong hạn còn lại, 0 = không có), cau, nhanh }
   khac = kỳ thi này không nằm trong gói đang có (TOEIC mua riêng). Hạn chung của gói: A.packTerm (account.js). Chữ: GOAL.text.left*, sửa ở admin › Trang chọn lộ trình › Chữ kết quả */
(function (A) {
  A.goalLeftTx = (k, V) => A.dien(((A.GOAL || {}).text || {})['left' + k[0].toUpperCase() + k.slice(1)] || '', V);

  A.goalLeft = (R) => {
    if (!R || !R.ok || R.cls || R.done || !A.packTerm) return null;
    const T = A.packTerm(R.exam) || {};
    if (!T.has && !T.end) { const own = A.account().items.map((x) => (A.findCourse(x.cid) || {}).exam).find((ex) => ex && !A.packSame(ex, R.exam)); if (!own) return null;
      return { st: 'khac', du: false, conNgay: 0, canNgay: 0, thieuNgay: 0, thang: 0, gio: 0, nhanh: '', cau: A.goalLeftTx('khac', { kythi: R.exam, goi: A.packName(own) }) }; }
    const con = Math.max(0, Math.round(+T.left || 0)), can = Math.max(1, Math.round(+R.needD || (R.ownW || R.weeks) * 7)), min = Math.min(can, +R.needMin || can), thieu = con >= min ? 0 : can - con; /* đủ khi hạn phủ được số ngày ít nhất, cùng quy tắc với số tháng gợi ý */
    let thang = 0; if (thieu) { thang = 1; while (thang < 12 && A.moDays(thang) + con < min) thang++; }
    /* Học nhanh hơn cho kịp hạn: mức giờ nhỏ nhất trong các nút chọn đủ để xong trong số ngày còn lại; không có mức nào thì không nói */
    const du = R.days || 6, tuan = Math.floor(con / 7), stops = ((A.GOAL || {}).hpdOptions || [0.5, 1, 1.5, 2, 3]).map(Number).filter((x) => x > +R.hpd).sort((a, b) => a - b), tong = (R.ownW || R.weeks) * du * R.hpd;
    const gio = thieu && tuan > 0 ? stops.find((h) => Math.ceil(tong / (h * du) - 1e-9) <= tuan) || 0 : 0;
    const tre = +R.W > 0 && (R.ownW || R.weeks) > +R.W; /* xong sau ngày thi: chọn đủ giờ hoặc dời ngày thi trước, chưa vội nói đủ hạn hay mời gia hạn */
    const sat = A.moTight(con, { nw: R.ownW || R.weeks, nm: min, nc: R.needDay, wd: R.wd });
    const st = !con ? 'het' : thieu ? 'thieu' : 'du', V = { con, can, thieu, thieuT: A.lauNgay(thieu), thang, kythi: R.exam, gio: gio ? A.goalHm(gio) : '', tuan: A.lauR(R), bot: sat.bot, toi: con < (+R.exD || 0) ? 'sát ngày thi' : 'ngày thi' };
    return { st, du: st === 'du', conNgay: con, canNgay: can, thieuNgay: thieu, thang, gio, tre, cau: A.goalLeftTx(st === 'thieu' && !tre && R.W && con >= (R.lesD || 0) && A.goalLeftTx('thieuThi') ? 'thieuThi' : tre ? (st === 'het' ? 'hetTre' : thieu ? 'treHan' : 'tre') : st === 'du' && con < can ? (sat.bot ? 'duBot' : 'duSat') : st === 'du' && R.W && A.goalLeftTx('duThi') ? 'duThi' : st, V), nhanh: gio && !tre ? A.goalLeftTx('nhanh', V) : '' };
  };
})(window.App);
