import { A } from '../gio';
import { K, S, esc } from './trang-thai';

/* Admin › Mentor › Đang trực › Phòng và tài khoản Zoom (30/12/2026, thay cho sửa Script Properties trong Apps Script).
   Máy chủ (mentor.gs, mentor.ts: zoomget, zoomset, roomset) kiểm với Zoom rồi mới lưu và không trả khóa về. Khóa gõ vào hộp chỉ nằm trong biến V tới khi gửi xong, không vào nháp, nhật ký hay localStorage. */

const nhan = (r: any) => {
  S.zcfBusy = '';
  S.zcfAt = Date.now();
  if (r && r.zcf) {
    S.ZCF = r.zcf;
    S.zcfErr = '';
  } else
    S.zcfErr = !r
      ? 'Máy chủ chưa trả lời. Kiểm tra mạng rồi bấm Kiểm tra lại.'
      : r.error === 'uid' || r.error === 'action'
        ? 'Máy chủ chưa cập nhật bản mới nên chưa cấu hình Zoom ở đây được. Bấm Kiểm tra lại sau vài phút.'
        : r.error === 'key'
          ? 'Máy chủ không nhận lần đăng nhập này. Đăng nhập lại ở ô phía trên.'
          : r.error === 'busy'
            ? 'Máy chủ đang bận. Bấm Kiểm tra lại sau ít giây.'
            : r.error || 'Chưa đọc được cấu hình Zoom.';
};
/* Hỏi máy chủ một lần khi mở trang; force: bấm Kiểm tra lại */
export const zoomTai = (force?: boolean) => {
  if (S.zcfBusy || (!force && S.zcfAt)) return;
  S.zcfBusy = 'Đang hỏi Zoom…';
  A.mq.zoomGet().then((r: any) => {
    nhan(r);
    if (K.route === 'mentorq') K.rerender();
  });
};

/* Dán cả lời mời Zoom: tách số phòng, mật mã, link. Mật mã trong link (pwd=) đã mã hóa nên không dùng */
export const tachMoi = (t: string) => {
  const url = (t.match(/https:\/\/[\w.-]*zoom\.us\/[^\s<>"]+/) || [''])[0],
    so = (url.match(/\/(?:j|s|w|wc)\/(\d{9,12})/) || t.match(/(?:Meeting ID|ID cuộc họp|Mã cuộc họp)\D{0,4}(\d[\d ]{8,14})/i) || ['', ''])[1].replace(/\D/g, ''),
    ma = (t.match(/(?:Passcode|Password|Mật mã|Mật khẩu)\s*:\s*([^\s]+)/i) || ['', ''])[1];
  return { url, so, ma };
};

type Gt = Record<string, string>;
const o = (id: string, ten: string, V: Gt, them = '') =>
  `<label class="qtr-f"><span>${ten}</span><input id="${id}" class="qtr-in" value="${esc(V[id] || '')}" autocomplete="off" spellcheck="false" ${them}></label>`;
const kin = (id: string, ten: string, V: Gt) => o(id, ten, V, 'type="password" autocomplete="new-password"').replace('autocomplete="off" ', '');
const oPhong = (r: any, V: Gt) =>
  o('zp-num-' + r.id, 'Số phòng họp (Meeting ID)', V, 'placeholder="Dán cả lời mời Zoom vào đây cũng được"') +
  o('zp-pw-' + r.id, 'Mật mã phòng (Passcode)', V, 'placeholder="Để trống thì máy chủ tự lấy từ Zoom"') +
  o('zp-url-' + r.id, 'Link mời', V, 'placeholder="Không bắt buộc"');
const loi = (e: string) => (e ? `<p class="mq-err" role="alert">${esc(e)}</p>` : '');

/* Mở hộp nhập, giữ chữ đang gõ trong V. Lưu hỏng thì mở lại đúng hộp đó kèm lý do, không bắt gõ lại */
const hop = (o1: { title: string; html: (V: Gt) => string; ok: string; cls: string; gui: (V: Gt) => Promise<any>; xong: (r: any) => void }, V: Gt = {}, e = '') => {
  const go = (ev: any) => {
    if (ev.target && /^z[pk]-/.test(ev.target.id)) V[ev.target.id] = ev.target.value;
  };
  const dan = (ev: any) => {
    const id = (ev.target && ev.target.id) || '',
      t = ev.clipboardData ? ev.clipboardData.getData('text') : '';
    if (!/^zp-(num|url)-/.test(id) || !/zoom\.us|Meeting ID/i.test(t)) return;
    const m = tachMoi(t),
      p = id.replace(/^zp-(num|url)-/, '');
    if (!m.so && !m.url) return;
    ev.preventDefault();
    Object.entries({ num: m.so, pw: m.ma, url: m.url }).forEach(([k, v]) => {
      const el = document.getElementById(`zp-${k}-${p}`) as HTMLInputElement | null;
      if (el && v) V[el.id] = el.value = v;
    });
  };
  document.addEventListener('input', go);
  document.addEventListener('paste', dan);
  A.dialog({ title: o1.title, cls: o1.cls, ok: o1.ok, cancel: 'Hủy', html: loi(e) + o1.html(V) }).then((ok: any) => {
    document.removeEventListener('input', go);
    document.removeEventListener('paste', dan);
    if (!ok) return;
    const truoc = (S.ZCF && S.ZCF.old) || 0;
    S.zcfBusy = 'Đang kiểm tra với Zoom rồi lưu…';
    K.rerender();
    o1.gui(V).then((r: any) => {
      S.zcfBusy = '';
      if (!r || !r.ok) {
        K.rerender();
        /* Mất mạng giữa chừng: hỏi lại xem máy chủ đã lưu chưa (giờ của lần đổi gần nhất có mới không). Chưa lưu thì mở lại hộp, còn nguyên chữ đã nhập */
        if (!r) {
          S.zcfBusy = 'Mạng chậm, đang xem máy chủ đã lưu chưa…';
          K.rerender();
          A.mq.zoomGet().then((z: any) => {
            nhan(z);
            K.rerender();
            if (z && z.zcf && z.zcf.old !== truoc) {
              Object.keys(V).forEach((k) => delete V[k]);
              A.mq.poll(true);
              o1.xong({});
            } else hop(o1, V, z && z.zcf ? 'Mạng chậm, máy chủ chưa lưu. Bấm lại lần nữa.' : 'Chưa nối được máy chủ nên chưa lưu. Kiểm tra mạng rồi bấm lại.');
          });
          return;
        }
        hop(o1, V, r.error === 'key' ? 'Máy chủ không nhận lần đăng nhập này. Đăng nhập lại rồi thử lại.' : r.error === 'busy' ? 'Máy chủ đang bận, bấm lại sau ít giây.' : r.error || 'Chưa lưu được, thử lại sau.');
        return;
      }
      Object.keys(V).forEach((k) => delete V[k]);
      zoomTai(true);
      A.mq.poll(true);
      o1.xong(r);
      K.rerender();
    });
  });
};
const tenPhong = (id: string) => ((S.ZCF && S.ZCF.rooms) || []).find((r: any) => r.id === id) || { id, name: id };
const gtPhong = (V: Gt, id: string) => ({ id, num: (V['zp-num-' + id] || '').trim(), pw: (V['zp-pw-' + id] || '').trim(), url: (V['zp-url-' + id] || '').trim() });

export const zoomBam = (a: string, b: HTMLElement) => {
  if (S.zcfBusy) return;
  if (a === 'mqzxem') {
    zoomTai(true);
    return K.rerender();
  }
  const r = tenPhong(b.dataset.room || '');
  if (a === 'mqzroom') {
    const V: Gt = r.set ? { ['zp-num-' + r.id]: r.num } : {};
    return hop(
      {
        title: (r.set ? 'Đổi Zoom của ' : 'Nối Zoom cho ') + esc(r.name),
        cls: '',
        ok: 'Lưu phòng',
        html: (v) =>
          `<div class="flex flex-col gap-3 text-left"><p class="muted m-0">Trên zoom.us, tạo cuộc họp định kỳ, không cố định giờ, có mật mã. Rồi chép lời mời của cuộc họp đó.</p>${oPhong(r, v)}</div>`,
        gui: (v) => {
          const p = gtPhong(v, r.id);
          return A.mq.roomSet(r.id, { num: p.num, pw: p.pw, url: p.url });
        },
        xong: () => {
          K.log((r.set ? 'Đổi' : 'Nối') + ' phòng Zoom của ' + r.name);
          A.toast('Đã lưu phòng Zoom của ' + r.name);
        },
      },
      V,
    );
  }
  if (a === 'mqzgo') {
    const con = ((S.ZCF && S.ZCF.rooms) || []).filter((x: any) => x.set && x.on && x.id !== r.id).length;
    return hop({
      title: 'Gỡ Zoom khỏi ' + esc(r.name) + '?',
      cls: 'dlg-sm',
      ok: 'Gỡ phòng',
      html: () =>
        `<p class="muted">${con ? `${esc(r.name)} sẽ ẩn khỏi trang Hỏi Mentor, Mentor không vào trực phòng này được.` : 'Đây là phòng cuối cùng. Gỡ xong học viên không gặp Mentor qua video được, chỉ còn nhắn tin hỏi.'} Cuộc họp trên zoom.us vẫn còn.</p>`,
      gui: () => A.mq.roomSet(r.id, { clear: '1' }),
      xong: () => {
        K.log('Gỡ phòng Zoom khỏi ' + r.name);
        A.toast('Đã gỡ phòng Zoom khỏi ' + r.name);
      },
    });
  }
  if (a === 'mqzlui')
    return hop({
      title: 'Quay lại cấu hình trước?',
      cls: 'dlg-sm',
      ok: 'Quay lại',
      html: () => `<p class="muted">Bỏ lần đổi lúc ${esc(A.mq.hm(S.ZCF.old))} ngày ${esc(new Date(S.ZCF.old).toLocaleDateString('vi-VN'))}, dùng lại ${S.ZCF.oldKey ? 'tài khoản và phòng Zoom' : 'phòng Zoom'} trước đó. Đổi ý thì bấm lại lần nữa.</p>`,
      gui: () => A.mq.zoomSet({ undo: '1', at: S.ZCF.old }),
      xong: () => {
        K.log('Zoom: quay lại cấu hình trước');
        A.toast('Đã quay lại cấu hình Zoom trước');
      },
    });
  if (a === 'mqztk') {
    const lanDau = !(S.ZCF && (S.ZCF.sdk.set || S.ZCF.api.set));
    const quyen = ['meeting:read:meeting:admin', 'user:read:zak:admin', 'meeting:update:meeting:admin'].map((q) => `<code class="mt-1 block">${q}</code>`).join('');
    const P = ((S.ZCF && S.ZCF.rooms) || []).filter((x: any) => x.set);
    const khoi = (t: string, phu: string, trong: string) => `<section class="flex flex-col gap-2.5"><div><h3 class="m-0 text-[16px]">${t}</h3><p class="muted m-0">${phu}</p></div>${trong}</section>`;
    return hop({
      title: lanDau ? 'Nhập khóa Zoom' : 'Đổi tài khoản Zoom',
      cls: '',
      ok: 'Kiểm tra và lưu',
      html: (v) =>
        `<div class="flex flex-col gap-5 text-left"><p class="muted m-0">Mở <a href="https://marketplace.zoom.us" target="_blank" rel="noopener">marketplace.zoom.us</a> bằng tài khoản Zoom ${lanDau ? 'của trung tâm' : 'mới'}, tạo hai app rồi chép khóa vào đây.${lanDau ? '' : ' Phần nào để trống thì giữ như cũ.'}</p>` +
        khoi('App Meeting SDK', 'Loại General App, bật Meeting SDK. Khóa ở mục App Credentials.', o('zk-sdkId', 'Client ID', v) + kin('zk-sdkSec', 'Client Secret', v)) +
        khoi(
          'App Server-to-Server OAuth',
          `Khóa ở mục App Credentials. Ở mục Scopes thêm 3 quyền dưới đây, rồi bấm Kích hoạt (Activate).${quyen}`,
          o('zk-apiAcc', 'Account ID', v) + o('zk-apiId', 'Client ID', v) + kin('zk-apiSec', 'Client Secret', v),
        ) +
        P.map((x: any) => khoi('Phòng Zoom mới của ' + esc(x.name), 'Cần nhập khi sang tài khoản Zoom khác, vì phòng cũ nằm ở tài khoản cũ.', oPhong(x, v))).join('') +
        '</div>',
      gui: (v) => {
        const f: any = {},
          R = P.map((x: any) => gtPhong(v, x.id)).filter((x: any) => x.num || x.pw || x.url);
        ['sdkId', 'sdkSec', 'apiAcc', 'apiId', 'apiSec'].forEach((k) => {
          const g = (v['zk-' + k] || '').trim();
          if (g) f[k] = g;
        });
        if (R.length) f.rooms = R;
        return A.mq.zoomSet(f);
      },
      xong: (r) => {
        const z = r.zset || {},
          thieu = (z.miss || []).length;
        K.log(lanDau ? 'Nhập khóa Zoom' : 'Đổi tài khoản Zoom');
        A.toast(
          thieu
            ? 'Đã lưu, nhưng app Server-to-Server còn thiếu quyền: ' + z.miss.join(', ') + '. Thêm quyền trên Zoom rồi bấm Kiểm tra lại.'
            : z.sdk === 'bad' || z.sdk === ''
              ? 'Đã lưu, nhưng chưa kiểm được khóa Meeting SDK. Mở Cổng Mentor, bấm Vào trực để thử phòng.'
              : lanDau && !P.length
                ? 'Đã lưu khóa. Giờ bấm Nối phòng cho từng phòng.'
                : 'Đã lưu. Mở Cổng Mentor, bấm Vào trực để thử phòng.',
          { type: thieu || z.sdk === 'bad' || z.sdk === '' ? 'warn' : 'ok', long: true },
        );
      },
    });
  }
};
