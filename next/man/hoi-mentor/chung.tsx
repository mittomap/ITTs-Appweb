import { useEffect, useReducer } from 'react';
import { A } from '../nen/app';
import { Icon } from '../nen/chung';
import type { Luot, Phong, Tep } from './kieu';

export const Q = A.mq!;
/* Chữ trên trang lấy từ admin (A.MENTOR_ROOM.text, xem A.MQ_TEXT) */
export const T: typeof Q.tx = (k, v) => Q.tx(k, v);
export const C = () => Q.cfg();
export const mmss = (ms: number) => {
  const s = Math.max(0, Math.ceil(ms / 1000));
  return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
};
export const noi = (ds: (string | false | null | undefined | 0)[], giua = ' · ') => ds.filter(Boolean).join(giua);
export const phongCua = (id?: string): Partial<Phong> => Q.rooms().find((x) => x.id === id) || {};
export const tenPhongChon = (id?: string) => (id ? Q.roomLabel(Q.roomsAll().find((r) => r.id === id)) || T('wLabel') : T('wAny'));
/* Chữ cái đầu của tên Mentor, số của phòng */
export const chuCai = (n: string) =>
  String(n || '')
    .trim()
    .split(/\s+/)
    .slice(-2)
    .map((w) => w.charAt(0))
    .join('')
    .toUpperCase() || 'M';
export const soPhong = (r: Partial<Phong>) => {
  const n = String(Q.roomName(r)),
    d = n.match(/\d+/);
  return d
    ? d[0]
    : n
        .replace(/^(Phòng|Phong)\s*/i, '')
        .charAt(0)
        .toUpperCase() || 'P';
};
/* Mọi Mentor đang trực (want: chỉ phòng đó) đều đang tạm nghỉ: không nói "đang sẵn sàng", "sắp tới lượt" */
export const dangNghi = (want?: string) => {
  const L = Q.liveNow().filter((id) => !want || id === want);
  return L.length > 0 && L.every((id) => Q.liveBy(id)?.pause);
};
export const dienThoai = () => matchMedia('(max-width: 760px), (pointer: coarse)').matches;
export const sapHet = (e: Luot) => Q.turnLeft(e) <= (C().warnMins || 1) * 6e4;
export const coKyNang = (e: { skill?: string }) => !!e.skill && e.skill !== T('skillAny');

/* Mảnh có số đếm (giờ chờ, đồng hồ lượt) vẽ lại mỗi giây; phần còn lại của trang chỉ vẽ lại khi trạng thái đổi */
export function useMoiGiay() {
  const ve = useReducer((n: number) => n + 1, 0)[1];
  useEffect(() => Q.moiGiay(() => ve()), []);
}
export const DsTep = ({ ds }: { ds?: Tep[] }) =>
  ds && ds.length ? (
    <span className="mq-files flex flex-wrap gap-1.5">
      {ds.map((f, i) => (
        <span className="mq-file" key={i}>
          <Icon ve="clip" s={13} /> {f.name}
        </span>
      ))}
    </span>
  ) : null;
/* Học viên xếp hàng không ghi câu hỏi: máy lưu câu mặc định (noText). Không hiện câu đó như thể học viên đã viết, hiện lời giải thích nhẹ */
export const ChuHoi = ({ e, trong = 'qNone' }: { e: { text: string }; trong?: string }) =>
  Q.noQ(e.text) ? <p className="muted mq-noq">{T(trong)}</p> : <p>{e.text}</p>;
/* Câu có một chỗ in đậm: khoa có {o}, thay bằng phần tử */
export function CauDam({ khoa, o, v, children }: { khoa: string; o: string; v?: Record<string, string | number>; children: React.ReactNode }) {
  const [a, b] = T(khoa, { ...v, [o]: '\u0000' }).split('\u0000');
  return (
    <>
      {a}
      {children}
      {b}
    </>
  );
}
/* Hình minh họa ở khối đầu trang, khối mời mua (anh gửi 31/12/2026). Đổi hình ở admin › Mentor (heroImg), trống thì ẩn */
export const HinhMentor = ({ className }: { className?: string }) =>
  T('heroImg') ? <img src={A.tep(T('heroImg'))} alt="" width={560} height={345} decoding="async" className={'block h-auto ' + (className || '')} /> : null;
