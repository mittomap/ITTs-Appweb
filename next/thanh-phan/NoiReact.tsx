'use client';
import * as React from 'react';
import * as jsx from 'react/jsx-runtime';
import * as ReactDOM from 'react-dom';
import * as client from 'react-dom/client';

/* Các màn trong ../man dùng chung React với Next, không tải thêm bản thứ hai (69 KB). Gói màn (/goi/react-n) tới trước thì xếp hàng ở ITTS_CHO_REACT, đợi ở đây.
   Chỉ dùng ở trang học viên: trang quản trị, Cổng Mentor nạp gói có sẵn React */
const W = (typeof window === 'undefined' ? {} : window) as unknown as { ITTS_REACT?: Record<string, unknown>; ITTS_CHO_REACT?: (() => void)[] | null };
if (typeof window !== 'undefined' && !W.ITTS_REACT) {
  W.ITTS_REACT = { react: React, 'react-dom': ReactDOM, 'react-dom/client': client, 'react/jsx-runtime': jsx };
  /* Đợi lượt sau: file này có thể chạy ngay giữa lúc React đang vẽ, khi đó flushSync của các màn không vẽ ngay được */
  setTimeout(() => { const cho = W.ITTS_CHO_REACT || []; W.ITTS_CHO_REACT = null; cho.forEach((f) => f()); }, 0);
}
export const NoiReact = () => null;
