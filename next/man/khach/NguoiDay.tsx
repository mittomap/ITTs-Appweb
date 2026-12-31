import { useRef } from 'react';
import { A } from '../nen/app';
import { KhoiNguoiDay } from '../nen/kem1';
import { dangKy, useDuLieu } from '../nen/man';
import { GioiThieuGv, gioiGv } from './GioiThieuGv';
import { U, chonKy } from './chung';

/* Hai trang riêng của khách trên thanh trên cùng: Học cùng Mentor (#/hoc-cung-mentor), Giáo viên 1-1 (#/giao-vien-1-1). Anh 30/12/2026: "Thêm các tab trên cùng học cùng mentor, giáo viên 1 - 1".
   Mỗi trang: tên, một câu, link sang trang kia cho người phân vân, thẻ giá trọn một màn, ba thẻ giải thích. Trang Học phí chỉ còn hai thẻ dẫn (DanHaiTrang) để khách không đọc lặp.
   Đang bật hay tắt: A.nguoiKy (ban.js). Chữ: nd* ở admin › Chữ trên app */
type Ai = 'mentor' | 'gv';
const phut = () => ({ phut: (A.TUTOR as { mins?: number }).mins || 60 });
const kyCua = (ai: Ai) => chonKy(A.nguoiKy(ai));

function Trang({ ai }: { ai: Ai }) {
  useDuLieu();
  const gia = useRef<HTMLDivElement>(null);
  const mt = ai === 'mentor',
    gioi = !mt && !!gioiGv(),
    kia: Ai = mt ? 'gv' : 'mentor',
    cach: string[] = mt ? A.k1Cach(A.TUTOR, { ex: kyCua(ai), ai }) : [],
    the = mt
      ? [
          { t: U('ndM1T', 'Theo ngày'), s: U('ndM1S', 'Hợp khi chỉ vướng bài vài hôm. Hôm nào vào phòng mới trừ một ngày.'), k: 'day' },
          { t: U('ndM2T', 'Theo tháng'), s: U('ndM2S', 'Hợp khi muốn hỏi bài thường xuyên. Ngày nào cũng vào phòng được.'), k: 'month' },
          { t: U('ndM3T', 'Theo buổi'), s: U('ndM3S', 'Hợp khi cần chữa kỹ một phần. Bạn hẹn giờ trước, Mentor kèm riêng bạn {phut} phút.', phut()), k: 'buoi' },
        ].filter((x) => cach.includes(x.k))
      : [
          { t: U('ndG1T', 'Nhắn tư vấn viên'), s: U('ndG1S', 'Bạn cho biết mục tiêu, ngày thi và giờ rảnh.'), k: '' },
          { t: U('ndG2T', 'Hẹn giờ học'), s: U('ndG2S', 'Tư vấn viên xếp giáo viên và giờ học cho bạn.'), k: '' },
          { t: U('ndG3T', 'Học từng buổi'), s: U('ndG3S', 'Giáo viên xem bạn mất điểm ở đâu, rồi dạy theo kế hoạch của riêng bạn.'), k: '' },
        ],
    sang = (cls: string) =>
      A.nguoiKy(kia).length ? (
        <p className={'text-15 leading-[1.5] text-ink2 m-0 ' + cls}>
          {(mt ? U('ndMQ', 'Cần người lập kế hoạch học cho bạn?') : U('ndGQ', 'Chỉ cần hỏi bài khi vướng?')) + ' '}
          <a className="b-link whitespace-nowrap" href={mt ? '#/giao-vien-1-1' : '#/hoc-cung-mentor'}>
            {mt ? U('ndMQb', 'Xem Giáo viên 1-1') : U('ndGQb', 'Xem Học cùng Mentor')}
          </a>
        </p>
      ) : null;
  return (
    <>
      <section className="gx-paper gx-bleed gx-fhero">
        <div className="gx-in flex flex-col gap-3">
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <h1 className="gx-h1 text-[length:clamp(24px,2.4vw,30px)] leading-[1.2] tracking-[-.022em] m-0">{mt ? U('gNavMen', 'Học cùng Mentor') : U('gNavGv', 'Giáo viên 1-1')}</h1>
            <p className={'text-15 leading-[1.5] text-ink2 m-0' + (gioi ? ' max-759:hidden' : '')}>
              {mt ? U('ndMS', 'Vướng bài thì gọi video hỏi Mentor, hoặc hẹn buổi học riêng.') : U('ndGS', 'Giáo viên lập kế hoạch và dạy riêng bạn, mỗi buổi {phut} phút.', phut())}
            </p>
            {sang('max-759:hidden min-[1100px]:ml-auto')}
          </div>
          {gioi ? <GioiThieuGv toi={gia} /> : null}
          <div ref={gia} tabIndex={-1} data-the-gia className={'outline-none scroll-mt-[calc(var(--topH,64px)+8px)]' + (gioi ? ' mt-6 max-900:mt-2' : '')}>
          <KhoiNguoiDay key={ai} ex={kyCua(ai)} chi={ai} canApp={mt ? `${A.esc(U('ndMCan', 'Cần có gói app còn hạn.'))} <a class="b-link" href="${A.url.courses()}">${A.esc(U('ndMCanB', 'Xem học phí'))}</a>` : ''} />
          </div>
          {/* điện thoại: để dưới thẻ, cho giá và nút lên màn đầu */}
          {sang('min-[760px]:hidden')}
        </div>
      </section>
      <section className="gx-sec">
        <h2 className="gx-h2">{mt ? U('ndMT', 'Nên chọn cách nào?') : U('ndGT', 'Học thế nào?')}</h2>
        <ol className="list-none m-0 p-0 grid grid-cols-3 gap-4 max-900:grid-cols-1 max-900:gap-3">
          {the.map((x, i) => (
            <li key={x.t} className="rounded-18 bg-card border border-line p-4.5 flex flex-col gap-1.5 max-900:p-4">
              <b className="text-17">{mt ? x.t : `${i + 1}. ${x.t}`}</b>
              <span className="text-15 leading-[1.5] text-ink2">{x.s}</span>
              {mt ? <span className="mt-auto pt-1.5 text-14 font-semibold">{x.k === 'buoi' ? U('ndMKo', 'Không cần gói app') : U('ndMApp', 'Cần có gói app')}</span> : null}
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}

/* Trang Học phí: hai thẻ ngang nhau dẫn sang hai trang trên, chỉ ghi khác nhau chỗ nào và một giá có đơn vị rõ */
export function DanHaiTrang({ ex }: { ex: string }) {
  const X = (A.TUTOR as { text?: Record<string, string> }).text || {},
    cach: string[] = A.k1Cach(A.TUTOR, { ex, ai: 'mentor' }),
    c = cach.includes('month') ? 'month' : cach.includes('day') ? 'day' : '',
    u = c ? A.k1Unit({ ex, ai: 'mentor', cach: c }) : null,
    gv = A.k1Gia(A.TUTOR, 'gv', 1),
    the = [
      A.nguoiKy('mentor').length
        ? { h: '#/hoc-cung-mentor', t: U('gNavMen', 'Học cùng Mentor'), s: U('ndHM', 'Hỏi bài qua video khi vướng.'), mo: c, g: u ? U('ndHMg', '{gia} mỗi {dv}, cần có gói app', { gia: A.money(u.gia), dv: c === 'day' ? X.ngay : X.thang }) : '' }
        : null,
      A.nguoiKy('gv').length
        ? { h: '#/giao-vien-1-1', t: U('gNavGv', 'Giáo viên 1-1'), mo: 'buoi', s: U('ndHG', 'Dạy riêng theo kế hoạch của bạn, không cần gói app.'), g: gv ? U('ndHGg', '{gia} một buổi, học nhiều buổi giá thấp hơn', { gia: A.money(gv) }) : '' }
        : null,
    ].filter((x) => !!x);
  if (!the.length) return null;
  return (
    <section className="gx-sec" data-tour-at="mentor-giao-vien">
      <h2 className="gx-h2">{U('ndHT', 'Cần người kèm thêm?')}</h2>
      <div className="grid grid-cols-2 gap-4 max-759:grid-cols-1 max-759:gap-3">
        {the.map((x) => (
          <a key={x.h} href={x.h} onClick={() => void (x.mo && A.k1Giu(Object.assign(A.k1Coi(ex), { cach: x.mo })))} data-dan={x.h.slice(2)} className="rounded-18 bg-card border border-line p-4.5 flex flex-col gap-1 no-underline text-ink hover:bg-soft2 max-759:p-4">
            <b className="text-19">{x.t}</b>
            <span className="text-15 leading-[1.5] text-ink2">{x.s}</span>
            {x.g ? <span className="text-15 leading-[1.5] font-semibold">{x.g}</span> : null}
            <span className="mt-1.5 text-15 font-semibold text-redI">{U('ndHX', 'Xem chi tiết')}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
dangKy('guestNguoi', (ai) => ({ title: ai === 'gv' ? U('gNavGv', 'Giáo viên 1-1') : U('gNavMen', 'Học cùng Mentor'), edit: () => '#/chu-giao-dien', than: <Trang ai={ai === 'gv' ? 'gv' : 'mentor'} /> }));
