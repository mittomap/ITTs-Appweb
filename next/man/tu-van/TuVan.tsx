import { A } from '../nen/app';
import { dangKy, useDuLieu, veLai } from '../nen/man';
import { BoTuVan, KiemTra } from './BoTuVan';
import { G } from './chung';
import { MayTuVan } from './may';

/* Trang Tư vấn đạt mục tiêu (#/chon-lo-trinh[/<kỳ thi>]). Cùng form với khối tư vấn ở trang Khóa học */
function TuVan({ M }: { M: MayTuVan }) {
  useDuLieu();
  return (
    <div className="tv-trang">
      {G().intro ? <p className="gl-intro">{G().intro}</p> : null}
      <BoTuVan M={M} />
    </div>
  );
}
dangKy('goal', (ky) => ({
  title: G().title || 'Tư vấn đạt mục tiêu',
  crumb: [A.url.courses(), 'Khóa học'],
  edit: () => '#/chon-lo-trinh',
  than: <TuVan M={new MayTuVan(ky)} />,
}));

/* Trang riêng #/kiem-tra-dau-vao[/<kỳ thi>]: giữ cho đường dẫn cũ, link ngoài. Trong app, bài làm ngay ở form tư vấn */
function KiemTraDauVao({ ex }: { ex: string }) {
  useDuLieu();
  return (
    <KiemTra
      ex={ex}
      trang
      lam={(nut, f) => {
        f();
        veLai(nut);
      }}
      dung={(muc) => {
        A.goalState!.set({ exam: ex, nowMode: 'test', tested: muc, now: muc, tOpen: false });
        A.tuVan!.de.daDung(ex);
        A.loc.hash = A.url.goal(ex);
      }}
    />
  );
}
dangKy('placement', (ky) => {
  const XS = A.tuVan!.kyThi(),
    ex = XS.find((x) => x.toLowerCase() === String(ky || '').toLowerCase()) || A.goalState!.get().exam || XS[0];
  return {
    title: (G().test || {}).title || 'Kiểm tra trình độ',
    crumb: [A.url.goal(ex), G().title || 'Chọn lộ trình'],
    edit: () => '#/chon-lo-trinh',
    than: <KiemTraDauVao ex={ex} />,
  };
});
