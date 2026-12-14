'use client';
/* Hộp thoại xác nhận và thông báo ngắn dùng chung, cùng kiểu với app (lớp .dlg / .toast trong app.css).
   Dùng:  const { confirm, toast } = useFeedback();  if (await confirm({ title, text, ok: 'Xóa' })) ... ; toast('Đã lưu') */
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';

export interface ConfirmOpts { title: string; text?: ReactNode; ok?: string; cancel?: string | false; size?: 'sm' | 'md' }
interface Ctx { confirm: (o: ConfirmOpts) => Promise<boolean>; toast: (msg: string) => void }
const FeedbackCtx = createContext<Ctx | null>(null);

export function FeedbackProvider({ children }: { children: ReactNode }) {
  const [dlg, setDlg] = useState<(ConfirmOpts & { done: (v: boolean) => void }) | null>(null);
  const [msg, setMsg] = useState<{ text: string; id: number } | null>(null);
  const okRef = useRef<HTMLButtonElement>(null);
  const confirm = useCallback((o: ConfirmOpts) => new Promise<boolean>((done) => setDlg({ ...o, done })), []);
  const toast = useCallback((text: string) => setMsg({ text, id: Date.now() }), []);
  useEffect(() => { if (!msg) return; const t = setTimeout(() => setMsg(null), 2600); return () => clearTimeout(t); }, [msg]);
  useEffect(() => {
    if (!dlg) return;
    okRef.current?.focus();
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') { e.stopPropagation(); end(false); } };
    document.addEventListener('keydown', key, true);
    return () => document.removeEventListener('keydown', key, true);
  });
  const end = (v: boolean) => { dlg?.done(v); setDlg(null); };
  return (
    <FeedbackCtx.Provider value={{ confirm, toast }}>
      {children}
      {dlg && (
        <div className="dlg-back" onClick={(e) => { if (e.target === e.currentTarget) end(false); }}>
          <section className={'dlg dlg-' + (dlg.size || 'sm')} role="dialog" aria-modal="true" aria-labelledby="dlg-t">
            <button className="dlg-x" aria-label="Đóng" onClick={() => end(false)}>×</button>
            <h2 id="dlg-t">{dlg.title}</h2>
            {dlg.text && <div className="muted">{dlg.text}</div>}
            <div className="dlg-acts">
              {dlg.cancel !== false && <button className="btn b-o" onClick={() => end(false)}>{dlg.cancel || 'Hủy'}</button>}
              <button ref={okRef} className="btn b-r" onClick={() => end(true)}>{dlg.ok || 'Đồng ý'}</button>
            </div>
          </section>
        </div>
      )}
      {msg && <div key={msg.id} className="toast" role="status">{msg.text}</div>}
    </FeedbackCtx.Provider>
  );
}
export function useFeedback(): Ctx {
  const c = useContext(FeedbackCtx);
  if (!c) throw new Error('useFeedback cần FeedbackProvider');
  return c;
}
