import { useLayoutEffect, useReducer, useRef, type ReactNode } from 'react';
import { A, chu } from '../nen/app';
import { Icon, NghiaThe, TocDoDoc } from '../nen/chung';
import { Html } from '../nen/html';
import { PhuongAn } from '../nen/lam-bai';
import { DongHo, KhungCau, useNhip } from '../nen/may';
import { coQT, dangThem, loaiPhan, type MayBaiHoc } from './may';
import type { Cau } from './kieu';

/* Thân câu hỏi theo từng dạng. Dạng của qt.js (điền từ, kéo thả, bài đọc...) do qt.js vẽ */
type O = { M: MayBaiHoc; q: Cau };
const VN = /[ăâđêôơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữự]/i; /* đề nói có chỉ dẫn tiếng Việt: hiện như đề bài, không phải lời giám khảo */

const Chon = ({ M, q }: O) => (
  <PhuongAn
    opts={q.opts!}
    chon={M.G.picked}
    dung={M.G.checked ? q.a : undefined}
    cls={A.qt.ngan(q.opts).trim()}
    khoa={(i) => ({ 'data-pick': String(i) })}
    bam={(i) => M.chon(i)}
    loa={M.loa}
  />
);
/* Thanh nghe. children: lời thoại nhiều lượt trình bày theo người nói, nên nút chỉ ẩn, hiện khối đó, không in thêm khối chữ trơn trùng nội dung */
function ONghe({ M, q, doc, ten, children }: O & { doc: string; ten: string; children?: ReactNode }) {
  const { G } = M,
    o = useRef<HTMLDivElement>(null),
    file = !children && A.qt.isUrl(doc),
    loi = file ? q.script || '' : doc,
    khoa = !children && !G.checked && q.kind !== 'speak' && A.tts.ok && !G.showScript /* bài nghe có câu hỏi: kiểm tra xong mới xem được lời thoại */,
    hien = children ? !G.hideDlg : G.showScript;
  /* Đề bảo tự viết rồi mới nghe để kiểm tra (đoạn nghe đọc luôn đáp án): chấm xong mới hiện nút nghe */
  const sau = !G.checked && ['fill', 'open', 'order'].includes(q.kind) && /nghe (để )?kiểm tra/i.test([q.p, q.s, q.instr].join(' '));
  /* Nghe dở rồi quay lại: thanh tua hiện lại đúng chỗ. Đang phát thì util.js tự gắn thanh tua vào khung này */
  useLayoutEffect(() => {
    const n = o.current!;
    if (file && !sau && !n.querySelector('.au-seek')) n.insertAdjacentHTML('beforeend', A.tts.seekHTML(doc));
  }, [file, doc, sau]);
  if (sau)
    return (
      <p className="muted">
        {chu('lsNgheSau', 'Bạn viết xong, bấm Kiểm tra thì nút nghe hiện ở đây.')}
      </p>
    );
  return (
    <>
      <div className="audio" ref={o}>
        <button className={'play' + (G.playing ? ' on' : '')} data-act="play" aria-label={G.playing ? 'Dừng' : 'Nghe'} onClick={() => M.phat(doc)}>
          <Icon ve={G.playing ? 'stop' : 'play'} />
        </button>
        <TocDoDoc />
        <div className="meta">
          <b>{ten}</b>
          {A.tts.ok
            ? chu('lsNghe', 'Bấm để nghe, nghe lại được nhiều lần.') +
              (loaiPhan(M.phan) === 'exam' ? ' ' + (M.khoa.exam === 'APTIS' ? 'Khi thi được nghe hai lần.' : 'Khi thi chỉ được nghe một lần.') : '')
            : 'Trình duyệt này chưa hỗ trợ đọc to, bạn bấm Xem lời thoại nhé.'}
        </div>
        {khoa && loi ? (
          <Html h={A.qt.khoaBtn(A)} />
        ) : children || loi ? (
          <button className="btn btn-sm b-o" data-act="script" onClick={() => M.batLoiThoai()}>
            {hien ? 'Ẩn lời thoại' : 'Xem lời thoại'}
          </button>
        ) : null}
      </div>
      {children ? hien ? children : null : G.showScript && loi ? <div className="transcript">{loi}</div> : null}
    </>
  );
}
function TracNghiem({ M, q }: O) {
  const nghe = q.audio ? <ONghe M={M} q={q} doc={q.audio} ten="Đoạn ghi âm" /> : null,
    P = q.passage;
  if (!P)
    return (
      <div className="q-body">
        {nghe}
        <Chon M={M} q={q} />
      </div>
    );
  /* Bài đọc: bấm vào câu hỏi thì đoạn liên quan sáng lên; làm xong thì tự sáng đoạn chứa đáp án */
  const K = M.khoaDoc(),
    hl = A.rl.paras(P.text, { para: q.para, q: q.p, ex: q.ex, ev: q.ev });
  if (M.G.checked && hl) A.rl.set(K, 0, hl);
  return (
    <div className="q-body has-side" data-rlwrap={K} data-rlt={A.rl.dang(K)}>
      <div>
        <Html h={A.rl.passage({ key: K, title: P.title, paras: P.text, num: P.text.length > 1 } as never)} />
        {nghe}
      </div>
      <div className={'stack' + A.rl.cur(K, 0)} data-rlq={0} data-rlp={hl ? hl.join(',') : undefined} tabIndex={-1}>
        {hl && P.text.length > 1 ? (
          <div>
            <Html h={A.rl.chip(hl, P.text)} />
          </div>
        ) : null}
        <Chon M={M} q={q} />
      </div>
    </div>
  );
}
const LyThuyet = ({ M, q }: O) => (
  <div className="q-body has-side">
    <div className="theory-box">
      <h4>{q.title}</h4>
      <div className="table-wrap">
        <table className="format">
          <thead>
            <tr>
              {q.head!.map((h, i) => (
                <th key={i}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {q.rows!.map((r, k) => (
              <tr key={k}>
                {r.map((x, i) => (
                  <td key={i} data-l={i && q.head!.length > 2 ? q.head![i] || '' : undefined}>
                    {i ? x : q.head![0] === 'Sai' ? <s style={{ color: 'var(--bad)' }}>{x}</s> : <b>{x}</b>}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {q.note ? <div className="note">{q.note}</div> : null}
    </div>
    <div className="stack">
      <div className="text-17 font-semibold">{'Kiểm tra nhanh: ' + (q.p || '')}</div>
      <Chon M={M} q={q} />
    </div>
  </div>
);
const HoiThoai = ({ M, q }: O) => (
  <div className="q-body has-side">
    <div className="stack">
      <ONghe M={M} q={q} doc={q.lines!.map((l) => l[0] + ': ' + l[1]).join(' ')} ten={`Lời thoại ${q.lines!.length} lượt`}>
        <div className="dlg">
          {q.lines!.map((l, i) => (
            <p key={i}>
              <b>{l[0] + ':'}</b>
              {' ' + l[1]}
            </p>
          ))}
        </div>
      </ONghe>
    </div>
    <div className="stack">
      <div className="text-17 font-semibold">{q.p}</div>
      <Chon M={M} q={q} />
    </div>
  </div>
);
/* Tô đậm từ đang học ngay trong câu ví dụ (cùng cách với Sổ tay từ vựng) */
function ViDu({ cau, tu }: { cau: string; tu: string }) {
  const i = cau.toLowerCase().indexOf(tu.toLowerCase());
  if (i < 0) return <i>{cau}</i>;
  const n = i + tu.length + cau.slice(i + tu.length).match(/^[a-z]*/i)![0].length;
  return (
    <i>
      {cau.slice(0, i)}
      <b>{cau.slice(i, n)}</b>
      {cau.slice(n)}
    </i>
  );
}
/* Thẻ từ: w = [từ, nghĩa, câu ví dụ, hình, phiên âm] */
function TheTu({ M, q }: O) {
  const { G } = M,
    hinh = (w: string[]) => {
      const h = A.theHinh ? A.theHinh(w) : w[3];
      return h && !A.picBad(h) ? h : '';
    },
    /* Hình chỉ hiện khi MỌI thẻ của bộ đều có hình (hình OLMS hoặc emoji của app); thiếu dù một thẻ thì cả bộ để chữ, để thẻ cao bằng nhau và không có hình đại diện chung chung */
    duHinh = q.items!.every((w) => hinh(w) || A.wordArt(w[0]).own);
  return (
    <div className="q-body">
      {q.note ? (
        <div className="note">
          <b>{chu('lsNote', 'Lưu ý')}</b>
          <p className="pl">{q.note}</p>
        </div>
      ) : null}
      {q.audio ? <ONghe M={M} q={q} doc={q.audio} ten={chu('lsNgheBo', 'Nghe cả bộ')} /> : null}
      <div className="flash">
        {q.items!.map((w, i) => {
          const mo = G.flipped.includes(i) && !(G.up || []).includes(i),
            pic = duHinh && hinh(w),
            art = A.wordArt(w[0], 'Bài ' + M.S.no);
          return (
            <button
              key={i}
              className={'fc flex flex-col items-start text-left rounded-14 border-2 min-h-26 px-3.5 py-3 gap-1 max-600:min-h-0 max-600:p-2.5 fc-art' + (pic ? ' fc-img' : duHinh ? '' : ' fc-topic fc-chu') + (mo ? ' on' : '')}
              data-pic={art.pic}
              data-flip={i}
              aria-pressed={mo}
              onClick={() => M.lat(i)}
            >
              <em className="fc-pic not-italic text-30 leading-none max-600:text-24" aria-hidden="true">
                {pic ? <img src={pic} alt="" loading="lazy" /> : art.pic}
              </em>
              <b>{w[0]}</b>
              {w[4] ? (
                <small className="fc-ipa">
                  {w[4].split(' ').map((x, k) => [
                    k ? ' ' : null,
                    <bdi key={k} className="r-ipa whitespace-nowrap">
                      {x}
                    </bdi>,
                  ])}
                </small>
              ) : null}
              {w[2] ? <ViDu cau={w[2]} tu={w[0]} /> : null}
              <span className="fc-nghia">
                <u>{mo ? <NghiaThe m={w[1]} /> : 'Xem nghĩa'}</u>
                {mo ? null : (
                  <u className="cho" aria-hidden="true">
                    <NghiaThe m={w[1]} />
                  </u>
                )}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
function SapXep({ M, q }: O) {
  const { G } = M,
    c = G.checked,
    mau = c ? (G.res === true ? 'good' : 'bad') : '';
  return (
    <div className="q-body">
      {q.audio ? <ONghe M={M} q={q} doc={q.audio} ten="Đoạn ghi âm" /> : null}
      <div className="line" aria-label="Câu bạn ghép">
        {G.sel.length ? (
          G.sel.map((bi, k) => (
            <button key={bi} className={'tile ' + mau} data-rm={k} disabled={c} onClick={() => M.go1(k)}>
              {q.bank![bi]}
            </button>
          ))
        ) : (
          <span className="muted" style={{ fontSize: 14 }}>
            Bấm các ô chữ bên dưới…
          </span>
        )}
      </div>
      <div className="bank">
        {q.bank!.map((x, bi) => {
          const dung = G.sel.includes(bi);
          return (
            <button key={bi} className={'tile ' + (dung ? 'ghost' : '')} data-add={bi} disabled={dung || c} onClick={() => M.ghep(bi)}>
              {x}
            </button>
          );
        })}
      </div>
    </div>
  );
}
/* Nối xong từng cặp thì hai ô mang cùng một số; bấm lại ô đã nối là gỡ ra. Bấm Kiểm tra mới chấm */
function NoiCap({ M, q }: O) {
  const { G } = M,
    P = q.pairs!,
    nghe = q.audio ? (
      <div className="q-body">
        <ONghe M={M} q={q} doc={q.audio} ten="Đoạn ghi âm" />
      </div>
    ) : null;
  if (G.checked)
    return (
      <>
        {nghe}
        <div className="q-body">
          <ul className="mt-kq [list-style:none] m-0 p-0 grid gap-2 [&_svg]:flex-none [&_svg]:mt-0.75">
            {P.map((p, i) => {
              const y = P[G.mp[i]],
                ok = M.noiDung(q, i);
              return (
                <li key={i} className={ok ? 'ok' : 'no'}>
                  <b>{p[0]}</b>
                  <span>
                    <Icon ve={ok ? 'check' : 'x'} s={16} />
                    {' ' + (y ? y[1] : '')}
                  </span>
                  {ok ? null : (
                    <span className="mt-dung">
                      {chu('lsMatchFix', 'Cặp đúng') + ': '}
                      <b>{p[1]}</b>
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </>
    );
  const so: Record<string, number> = {};
  Object.keys(G.mp).forEach((l, k) => {
    so['L' + l] = so['R' + G.mp[+l]] = k + 1;
  });
  const O1 = (ben: 'L' | 'R', i: number, x: string) => {
    const n = so[ben + i];
    return (
      <button
        key={ben + i}
        className={'tile wide ' + (n ? 'mt-on' : (ben === 'L' ? G.l : G.r) === i ? 'sel' : '')}
        data-m={ben + i}
        aria-label={n ? `${x}, cặp số ${n}, bấm để gỡ` : undefined}
        onClick={() => M.noi(ben, i)}
      >
        {n ? <i className="mt-so flex-none inline-flex items-center justify-center w-6 h-6 mr-2.5 rounded-[50%] bg-grn text-white text-13">{n}</i> : null}
        <span>{x}</span>
      </button>
    );
  };
  const dai = P.some((p) => p[0].length > 40 || p[1].length > 40); /* câu dài: điện thoại xếp một cột, ô đang chọn đứng yên trên đầu để chọn ô ghép */
  return (
    <>
      {nghe}
      <div className={'q-body match' + (dai ? ' dai' : '')}>
        <div>
          {dai ? <small className="mt-n text-[13.5px] font-semibold text-mute min-641:hidden">{chu('lsMatchA', '1. Chọn một câu ở nhóm này')}</small> : null}
          {P.map((p, i) => O1('L', i, p[0]))}
        </div>
        <div>
          {dai ? <small className="mt-n text-[13.5px] font-semibold text-mute min-641:hidden">{chu('lsMatchB', '2. Chọn câu đi cùng ở nhóm này')}</small> : null}
          {q.ro!.map((i) => O1('R', i, P[i][1]))}
        </div>
      </div>
    </>
  );
}
/* Ô gõ: chữ nằm ở máy trạng thái, gõ chỉ vẽ lại ô này và nút Kiểm tra (kênh 'go') */
function GoDapAn({ M }: O) {
  useNhip(M, 'go');
  const { G } = M,
    c = G.checked;
  return (
    <div className="q-body">
      <input
        id="ans"
        aria-label="Câu trả lời của bạn"
        className={'inp ' + (c ? (G.res === true ? 'good' : 'bad') : '')}
        autoComplete="off"
        autoCapitalize="off"
        spellCheck={false}
        placeholder="Nhập đáp án…"
        value={G.typed}
        disabled={c}
        onChange={(e) => M.goDapAn(e.target.value)}
      />
    </div>
  );
}
const TuCham = ({ M, q }: O) => (
  <div className="checks">
    <span>Tự chấm:</span>
    {(q.checks || []).map((x, i) => (
      <button key={i} className="ck" data-ck={i} aria-pressed={!!M.G.checks[i]} onClick={() => M.tich(i)}>
        <Icon ve={M.G.checks[i] ? 'check' : 'circle'} s={16} />
        {' ' + x}
      </button>
    ))}
  </div>
);
/* Chỗ soạn bài trước khi nói: soan-noi.js vẽ. mo: đã xong, xem lại bài soạn */
const Soan = ({ M, q, mo }: O & { mo?: boolean }) => <Html h={A.sn.html({ ...M.soan(q)!, ...(mo == null ? {} : { open: mo }) })} />;
function LuyenNoi({ M, q }: O) {
  const { G } = M,
    c = G.checked,
    lim = q.lim || 30,
    con = () => (G.time == null ? lim : G.time),
    gio = con(),
    hoi = q.q || '',
    nhieu = /^1\. .+ 2\. /.test(hoi);
  return (
    <div className="q-body">
      {VN.test(hoi) ? (
        <div className="[border-left:0] px-4.5 py-4 rounded-12 bg-ambT text-ink text-16 leading-[1.6] whitespace-pre-line">{hoi}</div>
      ) : (
        <div className="ask">
          <span className="bub">
            <Icon ve="chat" />
          </span>
          <span className="who">Giám khảo hỏi</span>
          <div className={'say' + (nhieu ? ' say-ds text-left text-18 leading-[1.5]' : '')}>{nhieu ? hoi.split(/ (?=[2-6]\. \S)/).map((x, i) => <p key={i}>{x}</p>) : `“${hoi}”`}</div>
        </div>
      )}
      {q.audio ? <ONghe M={M} q={q} doc={q.audio} ten="Nghe câu hỏi" /> : null}
      {(q.hints || []).length ? (
        <div className="note">
          <b>{chu('lsHints', 'Gợi ý triển khai')}</b>
          <ul>
            {q.hints!.map((x, i) => (
              <li key={i}>{x}</li>
            ))}
          </ul>
        </div>
      ) : null}
      {c ? null : <Soan M={M} q={q} />}
      <div>
        <span className="pill">{'Nói trong ' + A.fmt(lim)}</span>
      </div>
      <div className="rec">
        <button className={'btn btn-sm ' + (G.running ? 'b-dark' : 'b-r')} data-act="rec" disabled={c && !G.wrote} onClick={M.noiGhi}>
          <Icon ve="mic" />
          {' ' + (G.running ? 'Dừng' : gio <= 0 ? 'Nói lại' : gio < lim ? (c ? 'Nói lại' : chu('lsRecGo', 'Nói tiếp')) : 'Bắt đầu nói')}
        </button>
        <span className="hint">
          {G.running
            ? 'Đang tính giờ, nói to câu trả lời của bạn…'
            : gio <= 0
              ? 'Hết giờ rồi! Bạn tự chấm bên dưới rồi bấm Xong nhé.'
              : 'Bấm để bắt đầu tính giờ và nói to câu trả lời.'}
        </span>
        <DongHo M={M} id="clock" cls="clock" role="timer" con={con} thap={(n) => G.running && n <= 5} />
        {G.audioURL ? <audio controls src={G.audioURL} /> : null}
      </div>
      {c ? <Soan M={M} q={q} mo={G.running} /> : null}
      <TuCham M={M} q={q} />
    </div>
  );
}
function OViet({ M, q }: O) {
  useNhip(M, 'go');
  const { G } = M,
    n = A.words(G.text),
    min = q.min!,
    it = M.tuItNhat(q);
  return (
    <>
      <textarea
        id="essay"
        className="write"
        placeholder={chu('lsWritePh', 'Viết bài của bạn ở đây…')}
        disabled={G.checked}
        value={G.text}
        onChange={(e) => M.goBaiViet(e.target.value)}
      />
      <div className="row">
        <span className={'wc ' + (n >= min ? 'ok' : '')} id="wc">
          {n + ' từ'}
        </span>
        <span className="muted" style={{ fontSize: 14 }}>
          {(q.max ? `Đề yêu cầu ${min}–${q.max} từ` : `Đề yêu cầu khoảng ${min} từ`) + (it < min ? `, từ ${it} từ là nộp được` : '') + '.'}
        </span>
      </div>
    </>
  );
}
const LuyenViet = ({ M, q }: O) => (
  <div className="q-body">
    <div className="[border-left:0] px-4.5 py-4 rounded-12 bg-ambT text-ink text-16 leading-[1.6] whitespace-pre-line">{q.prompt}</div>
    <label htmlFor="essay" className="vh">
      Bài viết của bạn
    </label>
    <OViet M={M} q={q} />
    <TuCham M={M} q={q} />
  </div>
);
/* Video tương tác: trình phát, câu hỏi trong video do views/tvideo.js chạy trong khung này (khung YouTube không được gỡ ra gắn lại), React không vẽ gì bên trong */
function KhungVideo({ M }: { M: MayBaiHoc }) {
  const o = useRef<HTMLDivElement>(null),
    [be, doiBe] = useReducer((n: number) => n + 1, 0);
  useLayoutEffect(() => {
    M.gan1Video(o.current!);
    window.addEventListener('buddy:change', doiBe); /* đổi bé: màn che, lời bé trong video vẽ theo bé mới */
    return () => {
      window.removeEventListener('buddy:change', doiBe);
      A.tv!.stop();
    };
  }, [M, be]);
  return (
    <div className="q-body gap-3">
      <div className="tv" data-tv="1" ref={o} />
    </div>
  );
}
/* Câu do qt.js vẽ: bọc trong thẻ không chiếm chỗ (display: contents) nên bố cục như cũ */
const vo = { style: { display: 'contents' } };
/* Câu viết, câu nói kèm bài giảng: máy tính bài giảng ở cột trái, bài làm ở cột phải; dưới 1100px là hai thẻ (docs/10 mục 64) */
function CotGiang({ M, q, g, dau, children }: O & { g: Cau; dau: boolean; children: ReactNode }) {
  const K = M.khoaDoc();
  A.rl.start(K, dau ? 'p' : 'q');
  return (
    <div className={'q-body qt-pass has-side ls-kem' + (A.richWide(g.text) ? ' rong' : '')} data-rlwrap={K} data-rlt={A.rl.dang(K)}>
      <Html h={A.rl.tabs(K, 0, 0, A.qt.tenGiang(g), chu('lsKemQ', 'Bài làm'))} />
      <div className="stack ls-gi rl-col-p">
        <div className="theory-box rich">
          {g.title ? <h4>{A.qt.boHinhT(g.title)}</h4> : null}
          {/* Câu nói đã có nút nghe câu hỏi của nó thì không thêm nút nghe thứ hai */}
          {g.audio && !q.audio ? <ONghe M={M} q={{ ...g, kind: 'speak' }} doc={g.audio} ten={chu('lsNgheT', 'Bài nghe')} /> : null}
          {g.p ? <p className="pl">{g.p}</p> : null}
          {g.img ? (
            <div className="pic pic-img">
              <img src={g.img} alt="" loading="lazy" />
            </div>
          ) : null}
          <Html h={A.rich(g.text)} />
        </div>
      </div>
      <div className="stack rl-col-q">{children}</div>
    </div>
  );
}
/* children: bài mẫu của câu viết, đứng ngay dưới bài của học viên để so */
export function ThanCau({ M, q, children }: O & { children?: ReactNode }) {
  const k = M.kem(),
    than = (
      <>
        <ThanTran M={M} q={q} />
        {children}
      </>
    );
  if (!k) return than;
  return (
    <CotGiang M={M} q={q} g={k.q} dau={k.moi && !M.G.checked && !M.coNhap()}>
      {than}
    </CotGiang>
  );
}
function ThanTran({ M, q }: O) {
  const { G } = M,
    c = G.checked;
  if (q.kind === 'tvideo' && A.tv && !c) return <KhungVideo M={M} />;
  if (q.kind === 'tvideo') return <KhungCau {...vo} lan={0} h={A.qt.body(q, M.X(), { checked: c })} />;
  if (q.kind === 'passage')
    return <KhungCau {...vo} lan={0} h={A.qt.body(q, M.X(), { checked: c, khoaSc: !M.xongHD(), gon: !q._gom, noTitle: true, key: M.khoaDoc(), loa: M.loa })} />;
  if (coQT(q.kind)) {
    const o = M.soan(q);
    return (
      <div className="q-body">
        {q.audio && q.kind !== 'ar' && !dangThem(q).ownsAudio ? <ONghe M={M} q={q} doc={q.audio} ten="Đoạn ghi âm" /> : null}
        <KhungCau {...vo} lan={0} h={A.qt.body(q, M.X(), { checked: c, main: true, sn: o ? A.sn.html(o) : '', again: G.wrote, loa: M.loa })} />
      </div>
    );
  }
  const T = {
    mc: TracNghiem,
    theory: LyThuyet,
    dialogue: HoiThoai,
    cards: TheTu,
    order: SapXep,
    match: NoiCap,
    type: GoDapAn,
    speak: LuyenNoi,
    write: LuyenViet,
  }[q.kind];
  return T ? <T M={M} q={q} /> : null;
}
