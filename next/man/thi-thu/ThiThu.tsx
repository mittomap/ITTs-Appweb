import { useState } from 'react';
import { A, chu, type DeThi } from '../nen/app';
import { DauTrang, Icon } from '../nen/chung';
import { Html } from '../nen/html';
import { dangKy, useDuLieu, useGiuCho } from '../nen/man';
import { NhomDe, NutSoSai, TabKho, TamKhoa, TheDe, diemCao, moKho } from '../luyen-tap/the-de';

/* Thi thử: cấu trúc đề và danh sách đề của một kỳ thi. Làm đề: ThiVstep.tsx (VSTEP bậc 3-5), ThiNhieuPhan.tsx (A2, APTIS, TOEIC) */
const t = A.uiTx;
const phan = (T: DeThi) => (T.secs || A.mockSecs()) as { k: string; mins?: number }[];
const phut = (T: DeThi) => phan(T).reduce((n, x) => n + (x.mins || 0), 0);
/* Phần đang thi dở, không dở thì -1 */
const dangO = (T: DeThi) => {
  const D = A.mockDraft(T.id);
  return D && D.sec >= 0 && D.sec < phan(T).length ? D.sec : -1;
};
const soCau = (T: DeThi) => T.secs!.reduce((n, S) => n + S.parts.reduce((m, P) => m + (P.sets || []).reduce((k, s) => k + (s.qs || []).length, 0), 0), 0);

function CauTrucDe({ ky }: { ky: string }) {
  return (
    <details className="card mk-fmt [&>summary]:px-4.5 [&>summary]:py-3.5 [&>summary]:cursor-pointer">
      <summary>
        <b>{chu('guestFmt', 'Cấu trúc đề')}</b>
      </summary>
      <div className="card">
        <div className="table-wrap">
          <table className="format">
            <thead>
              <tr>
                {['Kỹ năng', 'Thời gian', 'Số phần / câu', 'Nội dung'].map((x) => (
                  <th key={x}>{x}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {(A.examFormat(ky) || []).map((f) => {
                const m = A.skMeta(f.skill);
                return (
                  <tr key={f.skill}>
                    <td>
                      <span className="row" style={{ justifyContent: 'flex-start', gap: 8, flexWrap: 'nowrap' }}>
                        <span className="ico" style={{ width: 32, height: 32, borderRadius: 9, background: m.tint, color: m.color }}>
                          <Icon ve={m.icon} s={16} />
                        </span>
                        <b>{m.name}</b>
                      </span>
                    </td>
                    <td data-l="Thời gian">{f.time}</td>
                    <td data-l="Số phần / câu">{f.parts}</td>
                    <td data-l="Nội dung">{f.what}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </details>
  );
}
function ThiThu({ ky, thieu }: { ky: string; thieu?: string }) {
  useDuLieu();
  const giu = useGiuCho(),
    [mo, datMo] = useState<string[]>([]),
    tam = A.deTam(ky);
  const ds = A.MOCKS.filter((T) => A.examOf(T) === ky) /* kỳ thi chưa có đề: vẫn hiện cấu trúc đề, phần danh sách nói rõ vì sao trống */,
    olms = ds.filter((T) => T.src === 'olms'),
    /* Đề OLMS: đề để dành (không câu nào có ở Luyện tập) đứng trước, rồi tới các đề đã trích câu sang Luyện tập (de-luyen.js) */
    giuDe = olms.filter(A.deGiu),
    conDe = olms.filter((T) => !A.deGiu(T)),
    G = A.testGroups(
      ds.filter((T) => T.src !== 'olms'),
      ky,
    );
  /* Không có khối mở đầu (anh 30/12/2026: "bỏ phần tab tiêu đề này"): đề đang thi dở đứng đầu danh sách, không dở đề nào thì đề đầu chưa làm mang nhãn nhỏ Nên làm trước */
  const lam = [...giuDe, ...conDe, ...G.flatMap((g) => g.list)].filter((T) => A.guestCan('m', T.id)),
    dangDo = lam.filter((T) => dangO(T) >= 0),
    nen = dangDo.length || lam.length < 2 ? undefined : lam.find((T) => diemCao(T.id, true) < 0),
    dau = dangDo[0] || nen;
  /* it: số đề hiện sẵn; đề nên làm trước nằm sau nút Xem đủ thì kéo lên đầu nhóm */
  const xep = (L: DeThi[], it = L.length) => {
    const len = L.filter((T) => dangDo.includes(T) || (T === nen && L.indexOf(T) >= it));
    return len.length ? [...len, ...L.filter((T) => !len.includes(T))] : L;
  };
  /* Mỗi nhóm hiện vài đề đầu, bấm Xem đủ để mở hết: nhóm trọn vẹn là nhóm chính nên hiện nhiều hơn */
  const hep = matchMedia('(max-width: 700px)').matches;
  const the = (T: DeThi) => {
    const o = dangO(T),
      b = diemCao(T.id, true),
      khoa = !A.guestCan('m', T.id) && !A.testDone('m', T.id); /* đề đã làm vẫn mở lại được */
    return (
      <TheDe
        key={T.id}
        id={T.id}
        ky={ky}
        khoa={khoa}
        tam={tam}
        cls="mock-card"
        tour="mock-card"
        hinh={
          /* Logo The Tutors thay biểu tượng đồng hồ (anh 30/12/2026) */
          <img src="assets/favicon.png" width="32" height="32" alt="" className="mk-logo flex-none block w-8 h-8" />
        }
        loai={A.testKinds(phan(T).map((x) => x.k))}
        dang={o >= 0}
        goi={T === nen}
        tt={o >= 0 ? t('tcGoing') : A.testBest(b)}
        ten={T.title}
        ta={T.theme ? t('tcTheme', { chude: T.theme }) : ''}
        so={[
          T.secs ? t('tcMins', { phut: phut(T) }) : t('tcFull'),
          !T.secs ? t('tcLv') : T.src === 'olms' && T.no && !A.deGiu(T) && !khoa && A.daLuyen(T) >= 30 ? t('mkDaLuyen', { n: A.daLuyen(T) }) : ky === 'TOEIC' ? t('tcQs', { n: soCau(T) }) : '' /* số câu từng phần đã có ở bảng cấu trúc đề phía trên */,
          o >= 0 && A.testBest(b),
        ]}
        chan={
          <a className={'btn btn-sm ' + (o >= 0 ? 'b-r' : 'b-o')} href={A.url.mock(T.id)}>
            {o >= 0 ? t('tcGo', { phan: A.skMeta(phan(T)[o].k).name }) : t(b >= 0 ? 'tcAgain' : 'tcMock')}
          </a>
        }
      />
    );
  };
  const nhomOlms = (ma: string, ten: string, moTa: string, L: DeThi[], it: number) => {
    const het = mo.includes(ma);
    return L.length ? (
      <NhomDe
        loai="m"
        ky={ky}
        ten={ten}
        phu=""
        moTa={moTa}
        ds={xep(L, it)}
        hien={het ? undefined : it}
        the={the}
        them={
          L.length > it ? (
            <button className="btn b-o btn-sm" data-allg={ma} style={{ alignSelf: 'center' }} onClick={(e) => giu(e.currentTarget, () => datMo(het ? mo.filter((x) => x !== ma) : [...mo, ma]))}>
              {het ? t('practiceLess') : t('practiceMore', { n: L.length })}
            </button>
          ) : null
        }
      />
    ) : null;
  };
  /* Đề cần làm tiếp nằm ở nhóm sau thì nhóm đó lên trước, khỏi phải kéo xuống tìm */
  const conTruoc = !!dau && conDe.includes(dau),
    nhomCon = nhomOlms('con', t('mkCon'), t('mkConS'), conDe, 3);
  return (
    <>
      <TabKho loai="m" ky={ky} thieu={thieu} />
      {ds.length ? null : <DauTrang ten={`Thi thử ${ky}`} phu={tam ? undefined : chu('fmtNoteToeic', '')} />}
      {tam ? <TamKhoa ky={ky} /> : ds.length ? <Html h={A.testNote(ky)} /> : null}
      <CauTrucDe key={ky} ky={ky} />
      {ds.length ? (
        <>
          <div className="row c-tabs gap-2.5 flex-wrap">
            <h3 className="sec-h">Chọn đề</h3>
            <NutSoSai loai="m" ky={ky} tour="wrongbook" />
          </div>
          <div className={'grp-flow flex flex-wrap gap-y-6 gap-x-4 items-stretch' + (!olms.length && G.every((g) => g.list.length < 2) ? ' g1' : '')}>
            {conTruoc ? nhomCon : null}
            {nhomOlms('giu', t('mkGiu'), t('mkGiuS'), giuDe, hep ? 4 : 9)}
            {conTruoc ? null : nhomCon}
            {G.map((g) => (
              <NhomDe key={g.id} loai="m" ky={ky} ten={g.title} phu={g.sub} ds={xep(g.list)} the={the} />
            ))}
          </div>
          <p className="muted mk-note text-13">
            {t(ky === 'TOEIC' ? 'mkNoteToeic' : ky === 'APTIS' ? 'mkNoteAptis' : 'mkNoteVstep')}
          </p>
        </>
      ) : (
        <Html h={A.testEmpty(ky, 'thi thử')} />
      )}
    </>
  );
}
/* maKho: kỳ thi ghi trên địa chỉ (#/thi-thu/kho-de-aptis), cùng cách với Luyện tập */
dangKy('mocks', (maKho) => {
  const M = moKho('m', maKho);
  return M && { title: 'Thi thử', edit: () => '#/soan/thi-thu', path: M.path, than: <ThiThu ky={M.ky} thieu={M.thieu} /> };
});
