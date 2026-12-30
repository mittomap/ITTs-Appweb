import { A, type DeLuyen } from '../nen/app';
import { Icon } from '../nen/chung';
import { useDuLieu } from '../nen/man';

/* Từ vựng đáng nhớ trong bài đọc: nghe, lưu vào Sổ tay (store.pvocab) */
export function TuDangNho({ T }: { T: DeLuyen }) {
  const ve = useDuLieu(),
    V = T.passage && T.passage.vocab;
  if (!V) return null;
  const S = A.store.get(),
    so = (S.pvocab = S.pvocab || {});
  const doi = (w: string, nghia: string) => {
    if (so[w]) delete so[w];
    else {
      so[w] = [nghia, T.title];
      A.toast('Đã lưu "' + w + '" vào sổ tay');
    }
    A.store.save();
    ve();
  };
  return (
    <section className="card pad stack">
      <b>Từ vựng đáng nhớ trong bài</b>
      <div className="flex flex-wrap gap-2">
        {V.map(([w, nghia]) => (
          <span key={w} className={'pv' + (so[w] ? ' on' : '')}>
            <button className="pv-say" data-pvsay={w} aria-label={'Nghe ' + w} onClick={() => A.tts.play(w)}>
              <Icon ve="headphones" s={14} />
            </button>
            <b>{w}</b>
            <small>{nghia}</small>
            <button
              className="pv-add"
              data-pvadd={w}
              aria-pressed={!!so[w]}
              aria-label={`${so[w] ? 'Đã lưu' : 'Lưu vào sổ tay'}: ${w}`}
              onClick={() => doi(w, nghia)}
            >
              {so[w] ? <Icon key="1" ve="check" s={14} /> : '＋'}
            </button>
          </span>
        ))}
      </div>
      <small className="muted">Từ đã lưu nằm trong Sổ tay của tôi.</small>
    </section>
  );
}
