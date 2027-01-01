# Luồng học VSTEP, APTIS

> Luồng của repo [app]. Bảng chọn luồng, file dùng chung, quy ước giữa các luồng: `docs/00-so-do-tri-thuc.md`. Đổi file, hàm chính của luồng thì sửa file này cùng lần đẩy.

Bài học, luyện tập, thi thử, sổ câu sai, lộ trình, module. VSTEP và APTIS **chung một cấu trúc** (bài học → phần → trang câu hỏi; đề theo kỹ năng), chỉ khác dữ liệu, nên sửa một chỗ phải thử cả hai kỳ thi. TOEIC là luồng khác: `luong/hoc-toeic.md`.

## Trang

| URL | Hàm | File |
|---|---|---|
| `#/khoa-hoc/<mã>/buoi-N[/phan-M\|/tu-danh-gia]` | `lesson` | React `next/man/bai-hoc/` (trạng thái, chấm, lưu: `may.ts`; + `notes.js` ngăn sổ tay) |
| `#/khoa-hoc/<mã>/so-cau-sai` | `mistakes` | React `next/man/hoc-vien/SoCauSai.tsx`; thẻ câu, danh sách `views/mistakes.js` |
| `#/lo-trinh` | `plan` | React `next/man/lo-trinh/LoTrinh.tsx`, đường mỗi ngày một nút `DuongNgay.tsx` (docs/10 mục 76, kiểm `duong-ngay-test.js`), ô ngày thi, mục tiêu mỗi kỳ thi một dòng `next/man/nen/DongKyThi.tsx` (dùng chung với Hồ sơ, kiểm `dong-ky-thi-test.js`), thẻ và mảnh `manh.tsx`; lịch, số phút, Nhà tiên tri: `A.loTrinh` ở `views/plan.js` |
| Chặng bắt đầu, chọn chặng rồi tốc độ, hộp Đổi chặng, tốc độ | | `start-stage.js` (`A.startOf`, `A.startNeed`, `A.startAsk`, `A.startPick`, `A.startGo`, `A.startFast`: chặng tốc độ Nhanh) |
| Ghi âm, nghe lại bài Nói (Luyện tập, Thi thử) | | `ghi-am.js` (`A.ghi`); bản ghi chỉ nằm trong phiên, không gửi đi |
| `#/luyen-tap/kho-de-<vstep\|aptis\|toeic>` (`#/luyen-tap`: kho đang theo) | `practice` | Ba tab kỳ thi: `next/man/luyen-tap/LuyenTap.tsx`, theo dạng và đề mini: `TheoDang.tsx`, tab `TabKho` ở `the-de.tsx`; kiểm `scripts/kho-de-test.js` |
| `#/luyen-tap/<doc\|nghe\|viet\|noi\|core>/<đề>[/bam-gio, /khong-bam-gio]` | `exam` | React `next/man/luyen-tap/` (`MotDe.tsx`); bài làm dở, bài đã nộp, hộp chọn có bấm giờ hay không: `views/practice.js` (kiểm `chon-gio-test.js`) |
| `#/luyen-tap/tong-hop/<đề>` | `exam` | React `next/man/luyen-tap/TongHop.tsx`, `mayTongHop.ts` (mỗi phần chạy như một đề một kỹ năng, `MotDe.tsx`); đề con, tình trạng đề: `views/mix.js` |
| `#/luyen-tap/luyen-nhanh`, `/dang-cau/<dạng>`, `/bai-mentor/<mã>` | `drill` | React `next/man/luyen-tap/LuyenNhanh.tsx`; chọn câu (`A.luyenNhanh`), dạng câu (`A.QTYPES`), thống kê: `views/qbank.js` |
| `#/luyen-tap/<kỹ năng>/<đề>/ket-qua` | `exam` (xem lại bài đã nộp) | `next/man/luyen-tap/MotDe.tsx`, `A.lastResult` ở `views/practice.js` |
| Hàng thẻ nối ba sổ câu sai | `A.wrongTabs` | `views/hub.js` |
| `#/luyen-tap/so-cau-sai`, `#/thi-thu/so-cau-sai` | `wbook` | React `next/man/luyen-tap/SoCauSaiDe.tsx`; ghi câu sai: `views/wbook.js` |
| `#/thi-thu/kho-de-<vstep\|aptis\|toeic>` (`#/thi-thu`: kỳ thi đang theo), `#/thi-thu/<đề>` | `mocks`, `mock` | Tab `TabKho` chung với Luyện tập (`luyen-tap/the-de.tsx`). React `next/man/thi-thu/` (`ThiThu.tsx`, `ThiVstep.tsx`; đề nhiều phần A2, APTIS: `ThiNhieuPhan.tsx`); đánh số câu, giờ: `views/mock.js`, `views/mock-a2.js` |
| `#/module` | `more` | `next/man/module/ModuleKhac.tsx` (React); mục con ở menu trái: `tachMod` trong `app.js`, ô `MODULES.<mã>.menu` |
| `#/module/tu-vung[/<topic>\|/so-tay]` | `vocab`, `vocabMine` | `next/man/module/TuVung.tsx`, `SoTayTu.tsx` (mở ra lọc sẵn từ tự lưu); gom từ: `views/tools.js` |
| `#/module/nghe-chep[/<bài>]` | `chep` | `next/man/module/NgheChep.tsx`; bài: `A.CHEP` |
| `#/module/luyen-go[/<bài>]` | `write` | `next/man/module/LuyenGo.tsx`; kho bài `A.copyTexts`: `views/tools.js` |
| `#/module/nhin-tranh[/<bộ>]` | `pic` | `next/man/module/NhinTranh.tsx`; `views/modules.js` (`A.PIC_SETS`, `A.MODULES`, `A.modDs`, `A.modSo`). Module mở hết cho học viên thật (30/12/2026); bản học thử khóa phần không chọn: `KhoaModule.tsx`, `A.modCo` |
| `#/module/shadowing[/<mã>]`, `/cau-mau[/<mã>]` | `shadow`, `phrases` | `next/man/module/Shadowing.tsx`, `CauMau.tsx`; nội dung: `views/modules2.js` |

## Lõi của luồng

| File | Việc |
|---|---|
| `qt.js` | Dạng bài tập (question templates), dùng tiền tố class `qt-` |
| `util.js` | Con số của một phần, một bài: `A.partTally(p, ps)` (đếm theo câu), `A.tallyPct`, `A.selfMark` (câu tự chấm), `A.khongCham` (câu không chấm điểm, docs/10 mục 60; kiểm `scripts/so-cau-test.js`); cả bài học: `A.sessionStats` (`pages.js`). Màn nào cần số thì gọi các hàm này |
| Mẹo trong bài (`A.lessonTips`, `A.tipLeaks` ở `lesson.js`), Mini-test (`A.lessonIsTest`) | Lọc mẹo có sẵn đáp án, đúng kỹ năng, không hiện ở bài kiểm tra; kiểm `scripts/meo-test.js` |
| Bấm nhanh hai lần (`bamT` ở `util.js`, `data-mot`), nút chuyển trang đứng yên, chỗ đặt mẹo (`Meo` ở `next/man/bai-hoc/CauHoi.tsx`) | docs/10 mục 56; kiểm `scripts/bam-test.js` |
| Mở tiếp chỗ đang dở (`toiChoDangDo`), Nối cặp (`G.mp`) ở `next/man/bai-hoc/may.ts`, đơn vị đếm (`donVi`) ở `PhanHoi.tsx` | Bài kiểm `scripts/hoc-test.js` |
| `dialog.js` (`A.backLayer`) | Nút Quay lại chỉ đóng hộp thoại, tour, ngăn sổ tay đang mở |
| `rich.js` | Bài giảng dạng chữ (`A.rich`: tiêu đề, gạch đầu dòng, bảng) cho trang `passage` có `plain` |
| `qt.js` › `passage()` | Vẽ bài đọc, bài nghe và câu hỏi của nó. Màn học đưa vào từng câu một (`mot()` ở `next/man/bai-hoc/may.ts`), các câu nghe chung một đoạn thì đưa cả nhóm (`nhom()`), Thi thử và Luyện tập đưa cả bộ |
| Một câu mỗi màn (NGUYÊN TẮC CỨNG, docs/10 mục 57) | `next/man/bai-hoc/may.ts`: `si`, `keCau`, `ttCau`; `util.js`: `A.nhieuCau`, `A.soMan`, `A.manXong`, `A.sttMan`; kiểm `scripts/mot-cau-test.js` |
| Các câu nghe chung một đoạn: chung một màn, chấm một lượt, lời thoại (docs/10 mục 57) | `util.js`: `A.gomNghe`; `may.ts`: `gom`, `nhom`, `xongNhom`, `napNhom`; `qt.js` › `passage()` (`_gom`, `thoai`); kiểm `scripts/nghe-chung-test.js` |
| Phần luyện thêm (`them: 1`): cuối bài, có nhãn, không chặn bài sau | `A.soChinh` ở `util.js`; kiểm `scripts/luyen-them-test.js` |
| Nhãn Học trước (`truoc: 1`, khóa Cấp tốc) và dòng "Ít thời gian thì học..." | `NhanPhan` ở `next/man/bai-hoc/ThanhTren.tsx`, `GhiTruoc` ở `MucLuc.tsx`; ô chọn ở `next/man/quan-tri/soan-khoa.tsx`; chữ `lsTruoc`, `lsTruocX`; kiểm `scripts/luyen-them-test.js` |
| Cấp tốc VSTEP mở theo gói tháng, tự học (không còn lớp bán riêng); chưa chọn tốc độ thì không tự đưa vào Cấp tốc | `GOAL.classes` để trống, `A.goalLegs` ở `views/pages.js`; kiểm `scripts/cap-toc-goi-thang-test.js` |
| Bài giảng nằm cạnh câu viết, nói, tự luận (docs/10 mục 64) | `util.js`: `A.kemGiang`, `A.gopGiang`; `may.ts`: `kem`, `cacMan`, `toi`, `coNhap`; `CotGiang` ở `ThanCau.tsx`; `.ls-kem` ở `app.css`; kiểm `scripts/kem-giang-test.js` |
| `qt-them.js` | 8 dạng thêm theo OLMS (`tn, lm, tb, lb, seq, mw, pic, rd`), cắm vào `qt.js` qua `A.qt.ext`, class `qx-`; soạn ở `src/admin/qt-them.js`; kiểm `scripts/qt-them-test.js`. Thêm dạng mới thì thêm vào file này. Bài làm đang giữ lệch khuôn (câu đổi dạng, thêm câu con) thì `A.qt.khop` nhận ra, `vua` ở `qt.js` bù phần thiếu; kiểm `test/don-vi/cham-bai.test.cjs` |
| `soan-noi.js` | Chỗ soạn bài trước khi nói (`A.sn`, class `sn-`) cho Luyện nói, Tả tranh, Luyện tập nói không Bộ đếm; link câu mẫu `#/cau-mau` (`A.views.demoQ`). Đặc tả: docs/13; kiểm `scripts/soan-noi-test.js` |
| Loại phần `qt` (đánh số ở `views/mock-a2.js`, vẽ ở `TheQT` trong `next/man/thi-thu/ThiNhieuPhan.tsx`) | Dạng câu khác trong Thi thử APTIS. Chấm từng phần: docs/02 mục 5d, hàm `A.qt.points`, `A.resPts`, `A.setPts`; kiểm `scripts/cham-diem-test.js` |
| `rl.js` | Bài Đọc / Nghe dùng chung (đoạn liên quan, đánh dấu, `soi` biết câu đang đọc, đo `--rl-top`, `--ghim`) |
| `ThanhGhim` (`next/man/nen/thanh-ghim.tsx`) | Thanh phần thi, số câu đứng yên ở Thi thử, Luyện tập; docs/10 mục 26, 42; kiểm `scripts/ghim-test.js` |
| `KhungDe` (`next/man/nen/khung-de.tsx`), class `kd-` ở `app.css` | Khung màn làm đề Thi thử, Luyện tập: cột trái `CotThi`, `CotLuyen`, chân thẻ `ChanDe`, bảng nghe `BangNghe`, bảng nói `BangNoi`, ô viết `OViet`; docs/10 mục 70; kiểm `scripts/khung-de-test.js` |
| `nhoCho`, `hetDoan` (`next/man/thi-thu/nghe-do.ts`), `D.cut` trong nháp bài thi | Đoạn nghe dở: giây đã nghe tới, để nghe tiếp mà không thêm lượt; kiểm `scripts/nghe-do-test.js` |
| `cuon.js` | Khung cuộn, cột đứng yên cao hơn màn hình: dấu báo còn chữ, giữ chỗ đang đọc (dùng chung app, admin) |
| `pace.js`, `timing.js`, `examclock.js` | Đo nhịp học, nhận xét thời gian, đồng hồ thi chống gian lận |
| `sessionsload.js` | Tải sau các gói `dist/hoc`, `sau`, `de`, `bai-<khóa>` (docs/03 mục 3) |

Cột bài ở màn học tự đứng ở bài, phần đang mở: `dungBai` trong `next/man/bai-hoc/MucLuc.tsx`, tên bài dính dưới tên chặng (`--chang`, `.stg-b .ses.here` ở app.css); luật docs/10 mục 91, kiểm `dung-bai-test.js`.

Trang khóa (mọi chặng của một kỳ thi: một hàng nút chặng, một hàng 3 ô tốc độ `A.tocDoCua`, `A.oTocDo`, danh sách bài ở cột phải; docs/10 mục 92): React `next/man/khoa-hoc/MotKhoa.tsx` (đầu trang, chọn chặng), `bai.tsx` (bốn ô thông tin, danh sách bài, phần kể kỹ), số giờ tính thời lượng `A.hpdCua` (`views/plan.js`), phần tính `views/khoa.js`; các chặng khác trong cột bài của màn học: `stgRow` (`views/lesson.js`). Kiểm: `scripts/khoa-test.js`. Ô đang mở nền hồng nhạt chữ đỏ (cùng kiểu đang chọn ở hộp Đổi chặng), ô đang học có chấm cam (nền trắng khi không mở). Cấp tốc không nằm trong `A.PATHS`: tài khoản demo, quản trị có quyền nhờ `applyOwned` (`views/checkout.js`); thêm chương trình tốc độ mới thì chạy `scripts/doi-chang-test.js`.

Kỳ thi, khóa của một đề: `A.examOf`, `A.courseOfT` (`data/courses.js`). Bài học của khóa: `A.sessionsOf`, `A.findSession`, `A.courseHasLessons` (`data/vstep.js`). Quyền mở bài học: `A.courseAccess`, `A.sessionOpen`; kỳ thi được thấy: `A.myExams`, `A.startExam` (`views/pages.js`). Dạng trang trong bài học vẽ theo `q.kind` ở `views/lesson.js`.

## Dữ liệu (`src/js/data/`)

| Dữ liệu | File |
|---|---|
| Nội dung bài học khóa chính `A.VSTEP_SESSIONS` (vstep-b1ft, chặng A2 lên B1 tốc độ Nhanh) | `sessions-vstep-b1ft.js` (từ OLMS, tự cập nhật mỗi sáng: `.github/workflows/olms.yml` → `scripts/olms/chay.sh`, docs/06 mục "Nội dung lấy từ OLMS"). Công cụ trong `scripts/olms/`: `chuyen.js` đổi định dạng, `khung.js` + `khung.json` danh mục dạng bài đã biết, `sua.js` + `sua-cau*.js` luật sửa (`sua-cau-pre.js`: Pre-VSTEP), `loi-giai.js` + `loi-giai.json` lời giải, bài mẫu, mẹo soạn thêm, `cap-nhat.js` gộp vào app; chỗ sửa sau audit 30/12/2026 ở `scripts/olms/sua-audit.json`, `sua-audit.js` (docs/06) |
| Nội dung bài học khóa phụ `A.COURSE_SESSIONS[<mã>]` (tải sau ở bản đóng gói) | `sessions-vstep-{a2,a2ft,a2ct,b1,b1ct,b2,b2ft,b2ct}.js`, `sessions-aptis-{a2,a2ft,a2ct,b1,b1ft,b1ct,b2,b2ft,b2ct}.js`. `vstep-{a2,b1,b2}` là 36 bài tự soạn (Bình thường, mã `-tc-`, tên bài ở `syllabus-vstep.js`), `vstep-{a2,b1,b2}ft` là 24, 27, 30 bài OLMS (Nhanh), `vstep-{a2,b1,b2}ct` là 12, 12, 15 bài trung tâm tự soạn (Cấp tốc). `aptis-{a2,b1,b2}` là 36 bài tự soạn (Bình thường), `aptis-{a2,b1,b2}ft` là 24 bài OLMS (Nhanh), `aptis-{a2,b1,b2}ct` là 12 bài tự học (Cấp tốc), docs/06. `vstep-ld` (Luyện đề) đã bỏ 17/12, `content.js` (`GONE`) tự lọc khỏi nháp cũ |
| Đề luyện `A.PRACTICE` | VSTEP, APTIS: `src/js/de-luyen.js` tách từ đề thi thử OLMS lúc app chạy (docs/02 mục 3). TOEIC: `practice-mix.js` |
| Đề thi thử `A.MOCKS` | `mock-olms-vstep.js`, `mock-olms-aptis.js` (sinh ra bởi `scripts/olms/de.js`, không sửa tay), `mock-toeic.js`. APTIS Core và Đọc Part 4 ghép từ `scripts/olms/aptis-bo-sung.json` qua `bo-sung.js` (nguồn Word trên Drive, đọc bằng `doc-drive-aptis.py`; docs/06). File nghe, ảnh ghi `~/<tên>`, địa chỉ gốc ở `UI_TEXT.deGoc`, đọc qua `A.tep` |
| Danh sách bài giống OLMS và tên bài theo OLMS (app không hiện nhãn OLMS, Demo từ 30/12/2026) | `src/js/data/nguon.js` (máy ghi, không sửa tay): tên bài chép vào A.SYLLABUS cho hộp chương trình, web; kiểm `scripts/nguon-test.js`; docs/06 |
| Bài nghe chép `A.CHEP` | `chep.js` (máy ghi từ OLMS: `scripts/olms/kho.js`) |
| File nghe Aptis tốc độ Bình thường (trung tâm tự tạo bằng Voice1) | `assets/aptis/<chặng>/bai-NN-<phần>-<câu>.mp3`, mono 64 kbps; gắn vào `audio` (bộ thẻ, lời thoại, bài đọc) hoặc `sampleAudio` (câu nói: nút Nghe bài mẫu hiện sau khi nói xong, `PhanHoi.tsx`) |
| Ảnh, file nghe của OLMS | `assets/olms/`, sổ `scripts/olms/tep.json` (máy tải và nén: `scripts/olms/tep.js`, docs/06) |
| Từ vựng | `vtopics.js` (Topic, máy ghi từ OLMS), `extra.js` (`VOCAB_TOPICS`), `wordpics.js` (emoji flashcard), `the-hinh.js` (hình thẻ tra theo từ cho khóa Nhanh A1 → A2). Thẻ lật: `TheTu` ở `next/man/bai-hoc/ThanCau.tsx`, màu ở `app.css` (tìm "Thẻ lật"), kiểm `scripts/the-lat-test.js`, docs/10 mục 82 |
| Hình thẻ từ tự vẽ của bài tự soạn | `assets/aptis/a1-a2/the/`, `assets/aptis/b1-b2/the/`, mã vẽ `scripts/hinh-the/ve.py`; kiểu hình, cách thêm: docs/06 mục "Hình thẻ từ" |

`A.COURSES`, `A.SYLLABUS`, `A.PATHS`, `VSTEP_FORMAT`, `APTIS_FORMAT` dùng chung với trang bán: xem `luong/ban-khoa.md`.

## Docs và test

- docs/02 mục 1 đến 13 (`grep -n '^### '`), "Làm lại cả phần" và "Dãy số hoạt động"; docs/06 (nội dung mẫu các khóa); docs/05 + skill `itts-import-noi-dung` (nhập Word, Excel, PDF); docs/10 mục 26, 27, 32.
- `node scripts/check-sessions.js` (sửa nội dung bài học), `rl-test.js` (Đọc, Nghe), `pace-test.js` (nhịp học), `muc-tieu-test.js` (mục tiêu, nhóm đề theo đầu ra `A.testGroups`, chặng đang học `A.stageOf`), `filter-jump-test.js` (hàng lọc), `para-coverage.js` (thêm câu Đọc).
- Soạn nội dung trong admin: `luong/quan-tri.md`.
