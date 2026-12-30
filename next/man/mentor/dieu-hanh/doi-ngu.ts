import { A } from '../gio';
import { K, S, PORTAL } from './trang-thai';

/* Tổng quan của Mentor: trạng thái lúc này, ca tới, số liệu, học viên gần đây, việc cần làm */
/* Học viên đã gặp: gom theo học viên, các lượt kèm đánh giá, ghi chú, lời dặn; sửa ghi chú tại chỗ */
/* Báo sự cố cho quản trị */
/* Đường kết nối gọn cho Điều hành buổi trong cổng (thay ô máy chủ, mật khẩu của admin) */

/* ---------------- Admin › Tài khoản Mentor ---------------- */
/* Token dùng thử của Cổng Mentor (anh 18/12/2026): một token cố định hiện ở dòng gợi ý dưới khung đăng nhập cổng, vào cổng với tên Mentor chọn ở đây.
     Máy chủ giữ (MENTOR_DEMO, mentor.gs); bản demo giữ trên máy này. Mặc định mentor-12345 = MQ_DEMO_TOK của mentor.gs */
export const TEAMDEMO0 = { tok: 'mentor-12345', id: '' };
export const mtTokErr = () => (S.TEAMDEMO.tok && S.TEAMDEMO.tok.length < 8 ? 'Mã cần ít nhất 8 ký tự.' : '');
export const teamLive = () => A.mq && A.mq.api() && A.mq.srv() === 'ok' && !!localStorage.getItem(A.mq.AKEY);
export const teamSeed = (L: any) => {
  if (!Array.isArray(L) || L.length) return L;
  const mau = (A.MENTOR_ROOM || {}).team || [];
  if (!mau.length) return L;
  S.teamDirty = true;
  return mau.map((m, i) => ({ id: 'm' + Date.now().toString(36) + i, name: m.name, on: true, rooms: [], shifts: [], hasCode: false }));
};
export const teamLoad = (force?: boolean, soft?: boolean) => {
  /* soft: tải ngầm mỗi phút, không vẽ lại trang đang gõ dở */
  if (!A.mq) return;
  if (!teamLive()) {
    if (!S.TEAM) {
      S.teamSrc = 'demo';
      S.TEAM = teamSeed(K.readJSON('itts-mq-team', []));
      S.TEAMISS = K.readJSON('itts-mp-issues', []);
      K.navRedraw();
    }
    return;
  }
  if (S.teamSrc === 'demo') {
    S.TEAM = null;
    S.teamDirty = false;
    S.teamCodes = {};
    S.teamSrc = '';
  } /* máy chủ vừa sẵn sàng: bỏ danh sách demo */
  if (S.teamBusy || (!force && S.TEAM && Date.now() - S.teamAt < 120000)) return;
  S.teamBusy = true;
  A.mq.send('team').then((r: any) => {
    S.teamBusy = false;
    S.teamAt = Date.now();
    if (r && r.ok && r.team) {
      if (!S.teamDirty) {
        S.teamSrc = 'srv';
        S.TEAM = teamSeed(r.team);
        if (r.demo) S.TEAMDEMO = { tok: String(r.demo.tok || ''), id: String(r.demo.id || '') };
      }
      S.TEAMISS = r.issues || [];
    }
    K.navRedraw();
    if (
      soft &&
      ((K.route !== 'mtiss' && K.route !== 'dash') ||
        /INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName || '') ||
        document.querySelector<any>('.dlg-back'))
    )
      return;
    if (K.route === 'mteam' || K.route === 'mentorq' || K.route === 'mtiss' || K.route === 'dash' || K.route === 'moban') K.rerender();
  });
};
export const teamSave = () => {
  if (mtTokErr()) {
    A.toast(mtTokErr(), 'warn');
    const i = K.root.querySelector<any>('.mt-tok');
    if (i) i.focus();
    return Promise.resolve(false);
  }
  if (!teamLive()) {
    S.TEAM!.forEach((m) => {
      if (S.teamCodes[m.id]) m.hasCode = true;
    });
    localStorage.setItem('itts-mq-team', JSON.stringify(S.TEAM));
    localStorage.setItem('itts-mq-demo', JSON.stringify(S.TEAMDEMO));
    S.teamDirty = false;
    S.demoDirty = false;
    S.teamCodes = {};
    A.toast('Đã lưu trên máy này (bản demo)');
    return Promise.resolve(true);
  }
  const codes = S.teamCodes;
  return A.mq
    .send(
      'teamset',
      Object.assign(
        {
          team: JSON.stringify(
            S.TEAM!.map((m) => ({ id: m.id, name: m.name, on: m.on, k: m.k || 0, xung: m.xung || 'thầy', voice: m.voice || 'nu', rooms: [], shifts: [] })),
          ),
          codes: JSON.stringify(codes),
        },
        S.demoDirty ? { demo: JSON.stringify(S.TEAMDEMO) } : {},
      ),
    )
    .then((r: any) => {
      if (r && r.ok && r.team) {
        S.TEAM = r.team;
        S.demoDirty = false;
        if (r.demo) S.TEAMDEMO = { tok: String(r.demo.tok || ''), id: String(r.demo.id || '') };
        S.TEAMISS = r.issues || S.TEAMISS;
        S.teamDirty = false;
        S.teamCodes = {};
        K.log('Tài khoản Mentor: lưu danh sách Mentor');
        A.toast('Đã lưu danh sách Mentor');
        K.rerender();
        return true;
      }
      A.toast((r && r.error) || 'Chưa lưu được, thử lại');
      return false;
    });
};
export const newCode = () => {
  const a = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789',
    b = new Uint8Array(12);
  crypto.getRandomValues(b);
  const s = [...b].map((x) => a[x % a.length]).join('');
  return 'MT-' + s.slice(0, 4) + '-' + s.slice(4, 8) + '-' + s.slice(8);
};
export const portalUrl = () => A.mq.cfg().portalUrl || (A.loc.clean ? A.loc.root + 'mentor/' : location.href.replace(/[^/]*([?#].*)?$/, '') + 'mentor.html');

/* Chạy một lần lúc trang quản trị, Cổng Mentor mở (quan-tri.ts gọi): nhịp hẹn giờ, sự kiện của phần này */
export function batDau() {
  S.TEAMDEMO = Object.assign({}, TEAMDEMO0, K.readJSON('itts-mq-demo', null) || {});
  setInterval(() => {
    if (!PORTAL && A.mq && K.route === 'mteam' && S.teamSrc === 'demo' && teamLive()) K.rerender();
  }, 1500); /* admin › Tài khoản Mentor: máy chủ trả lời sau lần vẽ đầu */
}
