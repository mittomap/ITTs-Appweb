import { A } from '../nen/app';
import { dangKy } from '../nen/man';
import { MayNhieuPhan } from './mayNhieuPhan';
import { MayVstep } from './mayVstep';
import { ThiNhieuPhan } from './ThiNhieuPhan';
import { ThiVstep } from './ThiVstep';

/* Mở một đề thi thử: đề có secs là đề nhiều phần (A2, APTIS, TOEIC), còn lại là đề VSTEP bậc 3-5 */
dangKy('mock', (ma) => {
  const id = ma || '',
    de = A.MOCKS.find((x) => x.id === id);
  if (de && A.examOff(A.examOf(de))) return null; /* kỳ thi đang ẩn */
  if (!A.guestCan('m', id) && !A.testDone('m', id))
    return () => A.views.testWall('Thi thử', 'm', id); /* chưa có khóa còn hạn của kỳ thi: chỉ đề thử đầu; đề đã nộp vẫn mở để xem lại */
  const T = de;
  if (!T) return null;
  const soan = (phan: number | string) => '#/soan/thi-thu/' + A.MOCKS.indexOf(T) + (phan === '' ? '' : '/' + phan);
  if (T.secs) {
    const M = new MayNhieuPhan(T);
    return { title: T.title, full: true, edit: () => soan(M.D.sec >= 0 && !M.daNop ? M.D.sec : ''), than: <ThiNhieuPhan M={M} /> };
  }
  const M = new MayVstep(T);
  return { title: T.title, full: true, edit: () => soan(M.D.sec < 0 || M.daNop ? '' : M.D.sec + (M.D.sec < 2 ? '/' + (M.D.tab || 0) : '')), than: <ThiVstep M={M} /> };
});
