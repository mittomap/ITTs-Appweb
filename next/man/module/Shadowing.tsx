import { useEffect, useRef, useState } from 'react';
import { A } from '../nen/app';
import { CuoiBai, DauTrang, Icon, KhungModule, LocDoKho, NhanKhoa, TocDoDoc } from '../nen/chung';
import { dangKy, di, tinhNgayHoc, useChan, useDuLieu } from '../nen/man';

/* Shadowing: nghe câu mẫu, ghi âm nói theo, nghe lại. Bài: A.SHADOW; số câu "Giống rồi" cao nhất: store.shadowBest. Bản ghi chỉ ở trên máy, rời câu là xóa */
const GOC = '#/module/shadowing';
const diem = () => {
  const s = A.store.get();
  return (s.shadowBest = s.shadowBest || {});
};
const doc = (t: string, xong: () => void) => {
  const ok = A.tts.play(t, xong);
  if (!ok) A.toast('Trình duyệt này chưa hỗ trợ đọc to.');
  return ok;
};

function DanhSach() {
  useDuLieu();
  const [loc, setLoc] = useState('all');
  return (
    <div className="stack">
      <DauTrang
        tren="Module · Shadowing"
        ten="Nghe, nói theo, nghe lại"
        phu="Mỗi bài có 5 câu mẫu cho phần Nói. Bạn ghi âm nói theo rồi nghe lại để so sánh. Bản ghi âm chỉ ở trên máy của bạn."
      />
      <KhungModule
        id="shadow"
        thu={`${A.MODULES.shadow.trial} bài đầu`}
        moi={`miễn phí. Mở khóa cả ${A.SHADOW.length} bài với giá ${A.money(A.MODULES.shadow.price)}.`}
      />
      <LocDoKho ds={A.SHADOW} muc={(x) => x.lv} dang={loc} doi={setLoc} />
      <div className="luoi g-other">
        {A.SHADOW.map((x, i) => {
          if (!A.diffOk(loc, x.lv)) return null;
          const khoa = A.modLocked('shadow', i),
            b = diem()[x.id];
          return (
            <button
              key={x.id}
              className={'card sh-set' + (khoa ? ' locked' : '')}
              {...(khoa ? { 'data-buymod': 'shadow' } : { 'data-go': `${GOC}/${x.id}`, onClick: () => di(`${GOC}/${x.id}`) })}
            >
              <span className="row">
                <span className="tag t-gray">{A.diff(x.lv).name}</span>
                {khoa ? (
                  <NhanKhoa />
                ) : b != null ? (
                  <span className="tag t-grn">
                    <Icon ve="check" s={12} />
                    {` ${b}/5 giống mẫu`}
                  </span>
                ) : (
                  <span className="tag t-gray">5 câu</span>
                )}
              </span>
              <b>{`Bài ${i + 1} · ${x.name}`}</b>
              <small className="muted">{`“${x.s[0]}”`}</small>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function LamBai({ so }: { so: number }) {
  const bai = A.SHADOW[so],
    [cau, setCau] = useState(0),
    [an, setAn] = useState(false),
    [tt, setTt] = useState<'nghi' | 'mau' | 'ghi'>('nghi'),
    [ban, setBan] = useState<string | null>(null),
    [cham, setCham] = useState<(number | undefined)[]>([]);
  const may = useRef<MediaRecorder | null>(null),
    tieng = useRef<HTMLAudioElement | null>(null),
    banRef = useRef<string | null>(null),
    con = useRef(true),
    dangXin = useRef(false),
    cauNay = useRef(0);
  cauNay.current = cau;
  useChan(tt === 'ghi' ? 'Bạn đang ghi âm. Nếu thoát ra, bản ghi này sẽ bị xóa.' : null);
  const xoaBan = () => {
    if (banRef.current) URL.revokeObjectURL(banRef.current);
    banRef.current = null;
  };
  const dung = () => {
    A.tts.stop();
    setTt((t) => (t === 'mau' ? 'nghi' : t));
    tieng.current?.pause();
    tieng.current = null;
    if (may.current?.state === 'recording') may.current.stop();
  };
  useEffect(() => {
    con.current = true;
    return () => {
      con.current = false;
      dung();
      xoaBan();
    };
  }, []);

  const ghi = async () => {
    if (tt === 'ghi') {
      may.current?.stop();
      return;
    }
    if (dangXin.current) return; /* bấm nhanh hai lần: không mở hai micro */
    dung();
    if (!navigator.mediaDevices || !window.MediaRecorder) {
      A.toast('Trình duyệt chưa cho ghi âm. Bạn vẫn có thể nói theo mẫu.');
      return;
    }
    dangXin.current = true;
    try {
      const luong = await navigator.mediaDevices.getUserMedia({ audio: true }),
        tat = () => luong.getTracks().forEach((t) => t.stop());
      if (!con.current || cauNay.current !== cau) {
        tat();
        return;
      } /* rời màn, sang câu khác lúc trình duyệt còn đang hỏi quyền: tắt micro */
      const manh: Blob[] = [],
        m = new MediaRecorder(luong);
      may.current = m;
      m.ondataavailable = (e) => manh.push(e.data);
      m.onstop = () => {
        tat();
        if (!con.current || may.current !== m) return;
        /* đã sang câu khác: bỏ bản ghi */ xoaBan();
        banRef.current = URL.createObjectURL(new Blob(manh, { type: m.mimeType || 'audio/webm' }));
        setBan(banRef.current);
        setTt('nghi');
      };
      m.start();
      setTt('ghi');
    } catch {
      A.toast('Chưa có quyền dùng micro. Bạn cho phép micro trong trình duyệt nhé.');
    } finally {
      dangXin.current = false;
    }
  };
  const nghe = () => {
    dung();
    setTt('mau');
    if (
      !doc(bai.s[cau], () => {
        if (con.current) setTt('nghi');
      })
    )
      setTt('nghi');
  };
  const soSanh = () => {
    dung();
    doc(bai.s[cau], () => {
      if (!con.current || !banRef.current) return;
      tieng.current = new Audio(banRef.current);
      tieng.current.play().catch(() => {});
    });
  };
  const sangCau = () => {
    dung();
    may.current = null;
    if (cham[cau] != null) tinhNgayHoc();
    xoaBan();
    setBan(null);
    setCau(cau + 1);
    setTt('nghi');
    if (cau + 1 >= bai.s.length) {
      const D = diem();
      D[bai.id] = Math.max(D[bai.id] || 0, cham.filter((r) => r === 2).length);
      A.store.save();
    }
  };
  const ve = () => di(GOC); /* đang ghi thì app hỏi trước khi rời; rời thật mới dừng (lúc gỡ màn) */
  const baiSau = () => {
    if (A.modLocked('shadow', so + 1)) A.showModule('shadow');
    else di(`${GOC}/${A.SHADOW[so + 1].id}`);
  };

  if (cau >= bai.s.length) {
    const n = cham.filter((r) => r === 2).length;
    return (
      <div className="stack">
        <CuoiBai dung={n} ten={`${n}/5 câu giống mẫu`} moc={n >= 4 ? ['win', 'win'] : n >= 2 ? ['ok', 'ok'] : ['meh', 'meh']}>
          <button className="btn b-o" data-act="back" onClick={ve}>
            Danh sách bài
          </button>
          <button
            className="btn b-o"
            data-act="again"
            onClick={() => {
              setCau(0);
              setCham([]);
            }}
          >
            Luyện lại
          </button>
          {so + 1 < A.SHADOW.length ? (
            <button className="btn b-r" data-act="nextset" onClick={baiSau}>
              {'Bài tiếp '}
              <Icon ve="next" s={16} />
            </button>
          ) : null}
        </CuoiBai>
      </div>
    );
  }
  return (
    <div className="stack">
      <section className="card pad flex flex-col gap-3.5">
        <div className="row">
          <button className="btn btn-sm b-o" data-act="back" onClick={ve}>
            <Icon ve="back" />
            {' Danh sách'}
          </button>
          <span className="muted">{`Bài ${so + 1} · ${bai.name} · ${cau + 1}/5`}</span>
        </div>
        <div className="bar" style={{ height: 8 }}>
          <i style={{ width: cau * 20 + '%' }} />
        </div>
        <div className={'shd-line rounded-16 bg-[#FDF2F8] border border-[#FBCFE8] px-5 py-4.5 [&_p]:m-0 [&_p]:text-20 [&_p]:leading-[1.5] [&_p]:font-semibold' + (an ? ' an-chu' : '')} aria-live="polite">
          {an ? <span className="vh">Câu đang ẩn</span> : null}
          <p aria-hidden={an || undefined}>{bai.s[cau]}</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <button className="sh-tog" data-act="hide" aria-pressed={an} onClick={() => setAn(!an)}>
            {an ? 'Hiện câu' : 'Ẩn câu (nghe không nhìn)'}
          </button>
          {A.tts.ok ? (
            <span className="inline-flex items-center gap-2 text-[13.5px] text-mute font-semibold">
              {'Tốc độ đọc '}
              <TocDoDoc />
            </span>
          ) : null}
        </div>
        <div className="grid grid-cols-[repeat(3,1fr)] gap-2.5 max-640:grid-cols-[1fr]">
          <button className="shd-step grid grid-cols-[32px_1fr] [grid-template-rows:auto_auto] gap-x-2.5 items-center text-left p-3 rounded-14 border border-line bg-card [font:inherit] cursor-pointer text-ink disabled:opacity-45 disabled:cursor-default [&_small]:text-[12.5px] [&_small]:text-ink2" data-act="listen" onClick={nghe}>
            <span>1</span>
            <b>{tt === 'mau' ? 'Đang phát…' : 'Nghe mẫu'}</b>
            <small>Nghe kỹ nhịp và trọng âm</small>
          </button>
          <button className={'shd-step grid grid-cols-[32px_1fr] [grid-template-rows:auto_auto] gap-x-2.5 items-center text-left p-3 rounded-14 border border-line bg-card [font:inherit] cursor-pointer text-ink disabled:opacity-45 disabled:cursor-default [&_small]:text-[12.5px] [&_small]:text-ink2' + (tt === 'ghi' ? ' rec' : '')} data-act="rec" onClick={ghi}>
            <span>2</span>
            <b>{tt === 'ghi' ? '■ Dừng ghi âm' : ban ? 'Ghi âm lại' : 'Ghi âm nói theo'}</b>
            <small>{tt === 'ghi' ? 'Đang ghi, nói xong bấm dừng' : 'Bấm và nói theo câu mẫu'}</small>
          </button>
          <button className="shd-step grid grid-cols-[32px_1fr] [grid-template-rows:auto_auto] gap-x-2.5 items-center text-left p-3 rounded-14 border border-line bg-card [font:inherit] cursor-pointer text-ink disabled:opacity-45 disabled:cursor-default [&_small]:text-[12.5px] [&_small]:text-ink2" data-act="compare" disabled={!ban} onClick={soSanh}>
            <span>3</span>
            <b>So sánh</b>
            <small>Phát mẫu rồi phát giọng bạn</small>
          </button>
        </div>
        {ban ? (
          <div className="shd-rate [&_b]:text-14">
            <b>Bạn thấy giống mẫu chưa?</b>
            <div className="chips">
              {['Chưa giống', 'Gần giống', 'Giống rồi'].map((x, k) => (
                <button
                  key={k}
                  className={'btn btn-sm ' + (cham[cau] === k ? 'b-r' : 'b-o')}
                  data-rate={k}
                  onClick={() =>
                    setCham((c) => {
                      const m = [...c];
                      m[cau] = k;
                      return m;
                    })
                  }
                >
                  {x}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <p className="muted" style={{ fontSize: 13.5 }}>
            Mẹo: nói cùng lúc hoặc ngay sau mẫu, bắt chước cả chỗ ngắt và lên xuống giọng.
          </p>
        )}
        <div className="chips">
          <button className="btn b-r" data-act="next" onClick={sangCau}>
            {(cau < 4 ? 'Câu tiếp' : 'Xong bài') + ' '}
            <Icon ve="next" s={16} />
          </button>
        </div>
      </section>
    </div>
  );
}

dangKy('shadow', (id) => {
  let so = id ? A.SHADOW.findIndex((x) => x.id === id) : -1;
  if (id && so < 0) return null;
  if (id && A.modLocked('shadow', so)) {
    A.lockedLink('shadow');
    so = -1;
  }
  return { title: 'Shadowing', crumb: ['#/module', 'Module khác'], edit: () => '#/shadowing', than: so < 0 ? <DanhSach /> : <LamBai so={so} /> };
});
