# Danh sách việc kèm theo: repo APP (itts-appweb)

> Lập 17/12/2026 theo yêu cầu của anh: "đừng chờ anh nhắc mấy cái hiển nhiên cần làm để mọi thứ đồng bộ". Rút từ các lần anh phải nhắc (lịch sử commit, docs/10, docs/03, project chat).
> **Trước khi báo xong**, thread chạy hết phần A, rồi mọi dòng ở phần B khớp với việc vừa làm. Báo cáo ghi ngắn đã làm dòng nào, dòng nào không áp dụng vì sao.
> Web giới thiệu, Quản trị web, landing, SEO, đo lường, **fanpage**: danh sách riêng ở `docs/checklist-dong-bo.md` của repo `itts-app-web-info`. Việc ở app thường kéo theo việc ở đó (dòng "Web giới thiệu" dưới đây).
> **Việc kèm theo là tự làm, không hỏi anh** (anh dặn 17/12), **nhưng phải báo**: tin báo xong luôn có mục ngắn **"Đã đồng bộ kèm theo"** liệt kê việc kèm đã tự làm (clip, ảnh, SEO, đo lường, giá, tour, Sổ tay...). Riêng việc công khai ra ngoài (đăng, sửa bài fanpage, gửi tin) vẫn chờ anh duyệt.
> **Thấy việc kèm theo mới** (anh phải nhắc thêm một lần, hoặc tự phát hiện) thì thêm một dòng vào bảng trong cùng lần đẩy. Kiểm được bằng máy thì thêm vào `scripts/smoke-test.js` thay vì chỉ ghi chữ.

**Gợi ý nhanh từ những file vừa đổi:** `node scripts/viec-kem-theo.js` (đọc `git diff` so với `origin/main`, in các dòng phần B liên quan). Chỉ là lời nhắc, vẫn đọc bảng.

**Thứ tự khi việc chạm nhiều nơi:** app đẩy xong → đồng bộ web (repo web `node scripts/sync-from-app.js ../itts-appweb --chi-du-lieu`, hoặc chạy tay workflow `dong-bo-app.yml`; tự chờ thì tới 8:00 sáng hôm sau web mới đổi) → kiểm web (`kiem-tra.js`) → fanpage (`kiem-tra-fanpage.js`). Kiểm web trước khi đồng bộ thì so dữ liệu cũ với dữ liệu cũ, báo ok giả.

**Mẫu báo cáo** (chép vào tin báo xong):
```
Đã đồng bộ kèm theo: <việc kèm đã tự làm: clip ..., ảnh ..., SEO/og ..., đo lường ..., giá ..., tour/Sổ tay ...>
Việc kèm theo (docs/checklist-dong-bo.md): đã làm B: <dòng...>; không áp dụng: <dòng> vì <...>
Web giới thiệu: <đã cập nhật chữ / ảnh nào> hoặc <không ảnh hưởng, đã tìm từ khóa ... trong repo web>
Fanpage: <đã kiểm / không ảnh hưởng vì ...>
docs/ đã sửa: <danh sách file>
Kiểm: smoke-test <all passed>, <script khác>; ảnh TRƯỚC/SAU máy tính + điện thoại: <đường dẫn>; người duyệt độc lập / chuyên gia: <bắt được gì>
```

**Ảnh TRƯỚC và SAU (anh yêu cầu 17/12/2026, mọi lần báo kết quả có đổi giao diện):** chụp thật cả bản đang chạy (trước khi sửa: `git worktree add /tmp/truoc HEAD` rồi mở bằng một cổng khác, vd. 8766) và bản mới, cùng trang, cùng cỡ màn, ghép cạnh nhau có nhãn TRƯỚC / SAU (máy tính + điện thoại), đính kèm trong tin báo. Hoạt cảnh thì ghép vài khung hình theo thời gian. Khi chạy thử Cổng Mentor / Hỏi Mentor bằng Playwright luôn chặn `script.google.com` (`page.route(..., r => r.abort())` hoặc trả lời giả): không chặn là đụng máy chủ thật, vd. bấm tên Mentor sẽ vào trực thật.

## A. Mọi lần đẩy (không có ngoại lệ)

| Bước | Kiểm bằng |
|---|---|
| Kéo `main` ngay trước khi đẩy: `git fetch origin main && git merge origin/main` (nhiều thread song song). Xung đột ở file sinh ra: lấy bản nào cũng được rồi build lại | `git log origin/main..HEAD` chỉ còn commit của mình + commit gộp |
| `./scripts/build.sh` (tự `git add` `dist/` + trang HTML) | `git status` không còn `dist/` chưa thêm |
| `python3 -m http.server 8765 & node scripts/smoke-test.js` | in `all passed`. Đụng URL thì thêm `node scripts/url-test.js` |
| Đẩy `main` và `claude/project-thread-hwxu91` (GitHub Pages) | `git ls-remote origin main claude/project-thread-hwxu91` cùng mã commit |
| Đăng artifact app `LSCkJMtjztdv6jK8soFxGh` (và admin `3hkMLTCkHBXALd3whKPkYc` nếu đổi admin) **từ bản đã gộp main** | danh sách file: docs/03 mục 5 |
| docs/: 02 (tính năng), 03 (vận hành), 04 (việc dev còn làm) cho việc vừa làm; đổi cấu trúc thì `docs/00-so-do-tri-thuc.md` + `CLAUDE.md` | báo cáo liệt kê **file docs/ đã sửa** |
| Báo kết quả việc giao diện, luồng dùng: kèm **ảnh TRƯỚC và SAU chụp thật, đặt cạnh nhau** (máy tính + điện thoại; anh yêu cầu 17/12/2026). Ảnh "trước": chạy bản `origin/main` cũ trong `git worktree` ở cổng khác (vd 8766), chụp cùng trạng thái, ghép hai ảnh có nhãn TRƯỚC / SAU | ảnh ghép trong `/mnt/project-files/<việc>/truoc-sau/` đính kèm báo cáo |
| Báo cáo có mục **"Web giới thiệu"**: đã cập nhật nội dung, ảnh nào trên web, hoặc vì sao không ảnh hưởng (đã tìm từ khóa nào trong repo web) | dòng "Web giới thiệu" ở phần B |

Thói quen ngoài lần đẩy: dùng Chrome của anh (khi được phép) thì xong việc tự đóng mọi tab, nhóm tab Claude đã mở; cuối ngày làm việc rà docs/ và bảng theo dõi (`/mnt/project-files/bang-theo-doi/`) cho khớp app thật.

## B. Khi bạn đổi X → làm kèm Y → kiểm bằng Z

| Khi đổi | Phải làm kèm | Kiểm bằng |
|---|---|---|
| **Giao diện, luồng học viên** (trang, thẻ, nút, popup, thông báo) | Tour (`src/js/tour.js`, `A.TOUR` trong `settings.js`; giữ `data-tour-at`), mẹo lần đầu, Sổ tay bằng ảnh (`scripts/guidebook/`, chụp lại), docs/02; chụp ảnh **máy tính + điện thoại** và tự xem tận mắt; **người duyệt độc lập** (subagent mới, chỉ nhận ảnh + code + docs/10) soát mọi loại học viên (chỉ VSTEP, chỉ APTIS, cả hai, chưa mua, hết hạn), trạng thái trống / lỗi / đang tải | smoke test (tour thiếu chỗ chỉ, chữ đè, tràn, chặn quảng cáo), `node scripts/float-audit.js` (docs/09: 0,3s/1s/3s, 5 cỡ màn, vai khách + admin) |
| **Trang, tính năng cần tài khoản; khóa localStorage mới** (từ 18/12/2026 có khách chưa đăng nhập) | Quyết định khách thấy gì: thêm vào `GUEST_WALL` (app.js) nếu cần đăng nhập, `A.guestCan` nếu cho làm thử, ẩn nút vô nghĩa với khách; khóa localStorage riêng học viên thêm vào `USER` trong `auth.js`; docs/02 mục 14c, docs/03 mục 8b | smoke phần "đăng nhập" (vai khách bằng `sessionStorage 'itts-login'=''`), tự chụp vai khách + demo |
| **Dữ liệu, giá, số bài thử của module** (`A.MODULES`, `VTOPICS`, `PIC_SETS`, `SHADOW`, `PHRASES`, `copyTexts`) | Khung thử ngay trên Trang chủ (`views/gtry.js` lấy bài thử đầu của từng module): mở Trang chủ khách và tài khoản chưa mua, thử từng khung; số bài ở nhãn "Dùng thử N…" khớp `trial`; chữ khung thử sửa được ở admin (`gt*`) | Playwright: Trang chủ khách VSTEP/APTIS/Chưa rõ, máy tính + điện thoại, không lỗi JS |
| **Giao diện admin, Cổng Mentor** | Tour quản trị `A.ADMIN_TOUR` (`data/admin-tour.js`), Hướng dẫn sử dụng `A.ADMIN_GUIDES`, Sổ tay ảnh trang quản trị; class `qtr-` / `st-`, không `ad-`; đăng thêm artifact admin | smoke test (hướng dẫn admin thiếu `<mã>`, nháp cũ 15/12 mở được, kiểu dáng) |
| **Buổi Mentor (Hỏi Mentor, Điều hành buổi, `mentorq.js`, `mentor.gs`)** | Bảng trạng thái hai phía docs/11 (sửa cùng lần đẩy); chạy `node scripts/mentor-e2e.js` (học viên + Mentor cùng lúc, máy chủ giả, Zoom giả; thêm tình huống mới vào bộ kiểm khi đổi hành vi); không bao giờ để bộ kiểm gọi `script.google.com` thật | `mentor-e2e.js` qua hết; CI job "Kiểm hai phía buổi Mentor" xanh |
| **Thông báo, toast, hộp báo, nút nổi, thanh dưới** | Luồng chính vẫn bấm được: **vào phòng Mentor**, nộp bài, thanh toán, Tiếp tục buổi học; không che nút chính trên điện thoại (docs/10 mục 13, 21, 22). Lỗi thật 17/12: bản thông báo mới làm học viên không vào được phòng Mentor | smoke "bấm Vào phòng từ trang Hỏi Mentor / hộp báo lớn / thanh báo nhỏ" (bấm chuột thật, bị che là FAIL); float-audit |
| **Chữ mới, nội dung mới, cài đặt mới** | Nối admin: giá trị mặc định trong `src/js/data/settings.js` (hoặc file dữ liệu), khóa trong `KEYS` của `content.js` nếu biến mới, ô trong `src/admin/admin.js`; sửa được bằng Sửa trực tiếp; nháp cũ thiếu khóa tự điền mặc định; giọng văn docs/10 mục 19 | smoke mở nháp `scripts/fixtures/admin-draft-15-12.json`; `grep` chữ mới trong `src/js/views` không còn viết cứng |
| **Giá, gói, quà, số tháng, chính sách bán** | Chỉ sửa ở **admin app › Bán hàng › Bảng giá** (giá, số tháng, quà; tên gói sửa cùng hàng). Chữ app không ghi tay số: dùng biến `A.priceSub` (`{gia}` `{moiThang}` `{tietKiem}` `{goc}` `{giam}` `{thang}` `{tangMentor}` `{tangModule}` `{thangMentor}` `{hanMentor}`), `UI_TEXT.priceLe/priceLeOr/priceGoi/priceUp` (docs/03 mục 6, docs/10 mục 19). Kèm: Early bird còn hợp lý, giỏ hàng / thanh toán / nâng cấp tính đúng, **đồng bộ web ngay** (xem Thứ tự ở trên) để web không hiện giá cũ tới sáng hôm sau, ảnh chia sẻ `og-*.jpg` dựng lại theo, fanpage bài hẹn giờ có nhắc giá | smoke (giá Early bird, nâng lên Trọn bộ, giỏ hàng); repo web `node scripts/kiem-tra-fanpage.js` (giá trong bài) |
| **Liên hệ** (hotline, Zalo, email, địa chỉ cơ sở), **tên thương hiệu** | Một chỗ: `A.CONTACT` (admin app › Cài đặt). Rà toàn bộ: `grep -rn "<số cũ>\|<tên cũ>" src/ scripts/ docs/` ở **cả hai repo**; web (schema, chân trang, landing) tự theo sau đồng bộ; fanpage (thông tin trang, nút CTA, bài hẹn giờ) theo danh sách bên repo web. Tên thương hiệu là **The Tutors** (câu nguồn gốc "đội ngũ giáo viên IELTS The Tutors" giữ) | repo web: `node scripts/kiem-tra-seo.js` (số, Zalo, email trên mọi trang khớp app), `node scripts/kiem-tra-fanpage.js` |
| **Tên gọi, nhãn** (đã xảy ra: "Chơi thử" → "Học thử", "Thầy" → "Mentor") | Sửa mọi nơi: code, chữ mặc định, **bản nháp và bản xuất bản admin** (`content-data.js`; chữ đã lưu trong admin tự đổi sang chữ mới hoặc ghi rõ cách đổi), tour, Sổ tay, docs; web (`noi-dung.json` và **bản nháp trong database của Quản trị web**, nhãn sự kiện GA4 `method`), bài fanpage hẹn giờ | `grep -rn "<tên cũ>"` cả hai repo + `content-data.js`; mở admin xem chữ đã lưu |
| **Sale gửi chính sách khóa học mới** (Sheet, bảng giá, lộ trình) | 1) Chụp bản cũ trước khi sửa và chép bản mới kèm link, ngày gửi, phần còn thiếu vào thư mục dự án `chinh-sach-khoa-hoc/` (link Sheet KHÔNG đưa vào repo vì repo công khai). 2) Cập nhật bảng đối chiếu `docs/chinh-sach-khoa-hoc.md` mục 3: từng mục Sheet ghi gì, app / web / fanpage đang ghi gì, trạng thái (Khớp, Đã sửa, Chờ anh, Chưa có chính sách mới). 3) Sửa ở nguồn chuẩn (mục 1 của file đó): `COURSES`, `COURSE_INFO`, `SYLLABUS`, `VSTEP_FORMAT`, bảng giá admin; web `noi-dung.json` (thẻ khóa, FAQ, SEO); fanpage cần anh duyệt. 4) Chỗ Sheet chưa rõ, mâu thuẫn, hoặc khác cách app tự học (lớp 2 giờ, chữa 1-1, thi theo cặp) thì KHÔNG tự đoán: ghi "Chờ anh" và hỏi gộp một lần. 5) Chuyên gia độc lập soát bảng đối chiếu | đồng bộ web rồi `kiem-tra.js`; `grep` chữ cũ cả hai repo; repo web `node scripts/kiem-tra-fanpage.js` và đọc bài hẹn giờ có nhắc khóa, buổi |
| **Câu khẳng định, số liệu** (số học viên, tỷ lệ đậu, số khóa, buổi, đề) | Phải có nguồn thật hoặc lấy từ dữ liệu app (biến), không bịa (docs/10 mục 19); rà cùng câu đó trên web, landing, ảnh chia sẻ, fanpage | `grep` câu đó cả hai repo; `kiem-tra-fanpage.js` |
| **Gọi video, mic, camera, Zoom, âm thanh** | Smoke chỉ chạy Chromium: thử thêm Safari iPhone (Playwright WebKit `webkit.launch()` nếu máy có, hoặc nhờ anh thử máy thật), `playsinline`, quyền mic bị từ chối, tai nghe; docs/07, 08 | báo rõ đã thử trên trình duyệt nào |
| **Địa chỉ app, tên miền app** (việc tồn chuyển sang `app.thetutors.edu.vn`) | Ô `settings.appUrl` của web (CSP tự theo), link Cổng Mentor gửi Mentor, `url-test.js`, link trong bài fanpage, quảng cáo; repo web `docs/bao-tri.md` mục 7 | repo web `kiem-tra.js` (link mở app, CSP); `kiem-tra-fanpage.js` |
| **Đổi hướng một tính năng** | Tìm và sửa **mọi chỗ còn nhắc cách cũ**: code, docs/ (02, 03, 10), tour, Sổ tay, chữ admin, web giới thiệu (README "Web luôn đi theo app", `noi-dung.json`), fanpage bài hẹn giờ | `grep -rn` theo tên cũ ở cả hai repo; ghi trong báo cáo đã tìm từ khóa nào |
| **Anh báo lỗi / góp ý ở một chỗ** | Coi là một loại lỗi: tìm nguyên nhân gốc, rà app, admin, Cổng Mentor, web cùng loại; chuyện thiết kế thì đúc thành nguyên tắc ở docs/10; thêm kiểm tự động nếu được | báo cáo ghi rõ đã rà những đâu, sửa thêm chỗ nào |
| **Tính năng, giao diện có trên web giới thiệu** (khóa, giá, bé, Hỏi Mentor, thi thử, sổ câu sai, học buổi...) | **Web giới thiệu**: chữ không hứa điều app không có; ảnh chụp lại từ app thật (repo web `node scripts/sync-from-app.js ../itts-appweb` bỏ `--chi-du-lieu`, hoặc chờ đồng bộ 8:00); clip `record-clips.js` nếu cảnh quay đổi; ảnh chia sẻ có `ogShot` | tìm từ khóa tính năng trong `src/noi-dung.json`, `scripts/render.js` repo web; xem ảnh `assets/img/app/` mới |
| **Giao diện, luồng có trong clip minh họa trên web, landing** (học buổi, sổ câu sai, luyện tập, thi thử, Hỏi Mentor...) | Quay lại clip từ app thật bằng script của repo web (`scripts/record-clips.js`, hoặc script quay clip mới khi có; clip ngắn, tự lặp, không tiếng, nhẹ), kiểm clip trên máy tính + điện thoại; route, class script bấm đổi thì sửa script cùng lúc | xem clip mới trong `assets/video/` của repo web; `kiem-tra.js` |
| **Biến dữ liệu, route, class mà web đọc** (`A.COURSES`, `APP_PLANS`, `EARLY`, `CONTACT`, `CONSULT`, `BUDDIES`, `*_FORMAT`, `#/luyen-tap/doc/<đề>/khong-bam-gio`, `.adm-menu`, `.chip-adm`, `.tutor-fab`, `src/admin/admin.css`) | Sửa `scripts/sync-from-app.js` / `record-clips.js` / `og-image.js` bên repo web cùng lúc (docs/00 mục 8) | repo web: `node scripts/sync-from-app.js ../itts-appweb --chi-du-lieu` rồi `node scripts/build.js && node scripts/kiem-tra.js` |
| **Thêm, bỏ, đổi tên file, thư mục, trang, mục admin, workflow** | `docs/00-so-do-tri-thuc.md`, `CLAUDE.md`, `dev.html` (thứ tự `<script>`), danh sách file artifact (docs/03 mục 5) | smoke "mọi file nội bộ trang HTML trỏ tới phải có thật" |
| **Dạng câu hỏi, loại phần đề mới** | Mẹo `kind:` / `part:` / `de:` trong admin, `howOf` trong `tour.js`, `A.QTYPES` | smoke (đủ mẹo cho mọi dạng) |
| **Nội dung buổi học, đề** | `node scripts/check-sessions.js`; số buổi, số đề trên web tự theo sau đồng bộ (đừng ghi số tay trong chữ web) | `check-sessions.js`, smoke |
| **Hỏi Mentor, Cổng Mentor, máy chủ `mentor.gs`** | Đẩy `scripts/apps-script/**` là workflow `apps-script.yml` tự lên Apps Script; chữ trên trang ở `MENTOR_ROOM.text` (admin); docs/07, 08 | smoke Hỏi Mentor (xếp hàng, đến lượt, vào phòng mọi đường, quyền) |
| **Lỗi trang trắng, cache** | docs/03 mục 9 | smoke + mở GitHub Pages thật sau 10 phút |
| **Việc cần theo dõi liên tục** (bài hẹn giờ, bình luận, trang chạy thật) | Tự đặt lịch kiểm định kỳ (`send_later` / `create_trigger`); lượt nào cũng báo, kể cả khi ổn | lịch đã tạo, ghi trong báo cáo |

## C. Kiểm tự động đang có (để biết dòng nào máy đã lo)

- `scripts/smoke-test.js`: lỗi JS mọi trang, tour và hướng dẫn admin thiếu chỗ chỉ, chữ đè / tràn thẻ, khối đầu trang điện thoại, chặn quảng cáo (14.644 quy tắc), nháp admin cũ, file `dist/` có trong git, giá Early bird, nâng cấp Trọn bộ, Hỏi Mentor: xếp hàng, đến lượt, **vào phòng bằng ba đường** (trang Hỏi Mentor, hộp báo lớn, thanh báo nhỏ; bấm chuột thật nên bị che là FAIL), Cổng Mentor.
- `scripts/viec-kem-theo.js`: in việc kèm theo theo file vừa đổi.
- `scripts/url-test.js`, `rl-test.js`, `pace-test.js`, `filter-jump-test.js`, `cover*-test.js`: docs/03 mục 4.
- Repo web: `kiem-tra.js` (gồm `kiem-tra-seo.js`: SEO, ảnh chia sẻ, sitemap, liên hệ khớp app, nút đo lường), `kiem-tra-fanpage.js` (thông tin trang, bài hẹn giờ).
