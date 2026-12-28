-- SINH RA bởi next/scripts/so-do.mjs (cd next && npm run so-do), không sửa tay, không chạy file này. Muốn đổi bảng thì thêm file trong next/bang.
-- Database app The Tutors, phiên bản 12: 29 bảng, 252 cột. Dấu ràng buộc: PK khóa chính, FK khóa ngoại.

-- ==================== Kho bài học và kho đề ====================
-- Khóa, bài học, đề Luyện tập, đề Thi thử, từng câu hỏi

-- Khóa học. Mỗi dòng là một chặng, vd VSTEP A2 lên B1.
create table courses (
  id                   uuid not null default gen_random_uuid(), -- PK. Khóa chính, uuid máy chủ tự sinh
  code                 text not null,                           -- Mã khóa, không trùng, vd vstep-b1, toeic-450
  sort_order           int not null default 0,                  -- Thứ tự hiện trên app
  exam                 text not null default '',                -- Kỳ thi: VSTEP, APTIS, TOEIC
  title                text not null default '',                -- Tên khóa
  data                 json not null,                           -- Thông tin khóa, trang giới thiệu, danh sách buổi
  last_changed_version bigint not null,                         -- Số bản xuất bản gần nhất đã đổi khóa này (content_versions.version_number)
  updated_by           text not null default '',                -- Người sửa gần nhất, là tên gõ tay
  updated_at           timestamptz not null default now(),      -- Lúc sửa gần nhất
  PRIMARY KEY (id),
  UNIQUE (code)
);

-- Bài học. Mỗi dòng là một buổi trong khóa.
create table lessons (
  id                   uuid not null default gen_random_uuid(), -- PK. Khóa chính, uuid máy chủ tự sinh. Sửa bài thì id giữ nguyên
  code                 text not null,                           -- Mã bài, không trùng trong một khóa, vd vb2-18
  sort_order           int not null default 0,                  -- Thứ tự trong khóa
  lesson_number        text not null default '',                -- Số buổi hiện cho học viên
  title                text not null default '',                -- Tên bài
  data                 json not null,                           -- Phần còn lại của bài: mục tiêu, tự đánh giá, tài liệu, bài thầy giao
  last_changed_version bigint not null,                         -- Số bản xuất bản gần nhất đã đổi bài này (content_versions.version_number)
  updated_by           text not null default '',                -- Người sửa gần nhất, là tên gõ tay
  updated_at           timestamptz not null default now(),      -- Lúc sửa gần nhất
  course_id            uuid not null,                           -- FK. Thuộc khóa nào
  FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE DEFERRABLE INITIALLY DEFERRED,
  PRIMARY KEY (id),
  UNIQUE (course_id, code)
);

-- Phần trong bài học. Một buổi chia nhiều phần: Từ vựng, Nghe, Mini-test...
create table lesson_parts (
  part_index int not null,             -- PK. Phần thứ mấy trong bài, đếm từ 0
  lesson_id  uuid not null,            -- PK. FK. Thuộc bài nào
  name       text not null default '', -- Tên ngắn, vd Mini-test
  title      text not null default '', -- Tiêu đề phần
  data       json not null,            -- Loại phần, số phút, mẹo
  FOREIGN KEY (lesson_id) REFERENCES lessons(id) ON DELETE CASCADE,
  PRIMARY KEY (lesson_id, part_index)
);

-- Câu hỏi, trang học. Một câu thuộc một phần bài học, hoặc thuộc một đề. Không bao giờ cả hai.
create table questions (
  id            uuid not null default gen_random_uuid(), -- PK. Khóa chính, uuid máy chủ tự sinh
  part_index    int,                                     -- FK. Câu của bài học: phần thứ mấy
  block_path    text not null default '',                -- Chỗ của câu trong đề, vd blocks/0/qs. Câu của bài học thì để trống
  sort_order    int not null,                            -- Thứ tự trong phần, trong đề
  question_type text not null default '',                -- Dạng câu: mc, dd, match... Câu của đề thường để trống, dạng suy ra từ cột block_path
  search_text   text not null default '',                -- Chữ gom từ câu hỏi, chỉ để tìm kiếm
  data          json not null,                           -- Nội dung câu, mỗi dạng có bộ trường riêng
  lesson_id     uuid,                                    -- FK. Câu của bài học: bài nào
  test_id       uuid,                                    -- FK. Câu của đề: đề nào
  CHECK ((((lesson_id IS NULL) <> (test_id IS NULL)) AND ((lesson_id IS NULL) = (part_index IS NULL)))),
  FOREIGN KEY (lesson_id, part_index) REFERENCES lesson_parts(lesson_id, part_index) ON DELETE CASCADE,
  FOREIGN KEY (test_id) REFERENCES tests(id) ON DELETE CASCADE,
  PRIMARY KEY (id)
);
create unique index questions_lesson_order_key on questions (lesson_id, part_index, sort_order) WHERE (lesson_id IS NOT NULL);
create unique index questions_test_order_key on questions (test_id, block_path, sort_order) WHERE (test_id IS NOT NULL);

-- Đề Luyện tập, đề Thi thử. Cả 3 kho đề VSTEP, TOEIC, APTIS nằm ở bảng này, chia bằng cột exam.
create table tests (
  id                   uuid not null default gen_random_uuid(), -- PK. Khóa chính, uuid máy chủ tự sinh. Sửa đề thì id giữ nguyên
  test_type            text not null,                           -- de là đề Luyện tập, thi là đề Thi thử
  code                 text not null,                           -- Mã đề, không trùng trong mỗi loại, vd reading-1, mix-toeic-450-1
  sort_order           int not null default 0,                  -- Thứ tự hiện trên app
  exam                 text not null default '',                -- Đề thuộc kho nào: VSTEP, TOEIC, APTIS. Máy chủ tự tính mỗi lần xuất bản
  skill                text not null default '',                -- reading, listening, writing, speaking, core, mixed (Tổng hợp). Đề Thi thử để trống
  title                text not null default '',                -- Tên đề
  data                 json not null,                           -- Phần còn lại của đề: bài đọc, đề Viết, thời gian. Câu hỏi nằm ở questions
  last_changed_version bigint not null,                         -- Số bản xuất bản gần nhất đã đổi đề này (content_versions.version_number)
  updated_by           text not null default '',                -- Người sửa gần nhất, là tên gõ tay
  updated_at           timestamptz not null default now(),      -- Lúc sửa gần nhất
  course_id            uuid,                                    -- FK. Khóa mà đề đi kèm. Xóa khóa thì đề còn, ô này trống
  CHECK ((test_type = ANY (ARRAY['de'::text, 'thi'::text]))),
  FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE SET NULL,
  PRIMARY KEY (id),
  UNIQUE (test_type, code)
);
create index tests_course_id_idx on tests (course_id);

-- Bài học không còn khóa. Bản cất giữ lúc nâng cấp lên phiên bản 3. Database mới dựng thì trống. App không đọc bảng này.
create table orphan_lessons (
  course_code          text,        -- Mã khóa đã mất
  code                 text,        -- Mã bài
  sort_order           int,         -- Thứ tự
  lesson_number        text,        -- Số buổi
  title                text,        -- Tên bài
  data                 json,        -- Giống lessons.data
  last_changed_version bigint,      -- Bản xuất bản
  updated_by           text,        -- Người sửa
  updated_at           timestamptz, -- Lúc sửa
  moved_at             timestamptz  -- Lúc chuyển sang bảng này
);

-- ==================== Soạn và xuất bản ====================
-- Nháp chung của đội soạn bài, các bản đã xuất bản, gói học viên tải

-- Các bản đã xuất bản. Mỗi lần bấm Xuất bản thêm một dòng. Dòng mới nhất là bản học viên đang dùng.
create table content_versions (
  id             uuid not null default gen_random_uuid(), -- PK. Khóa chính, uuid máy chủ tự sinh
  version_number bigint generated always as identity,     -- Số bản, tự tăng, không trùng. Số lớn nhất là bản đang dùng
  data           json not null,                           -- Mọi nội dung sửa được trong admin, trừ bài học và đề (nằm ở bảng riêng)
  note           text not null default '',                -- Ghi chú lúc xuất bản
  published_by   text not null default '',                -- Người xuất bản, là tên gõ tay
  published_at   timestamptz not null default now(),      -- Lúc xuất bản
  PRIMARY KEY (id),
  UNIQUE (version_number)
);

-- Mỗi bản đã đổi mục nào. Giữ nội dung trước và sau, để lấy lại bản cũ của một bài.
create table content_changes (
  id            uuid not null default gen_random_uuid(), -- PK. Khóa chính, uuid máy chủ tự sinh
  change_number bigint generated always as identity,     -- Số thứ tự lần sửa, tự tăng
  item_key      text not null,                           -- Mã mục đã đổi
  data_before   json,                                    -- Nội dung trước khi đổi. Trống là mục mới
  data_after    json,                                    -- Nội dung sau khi đổi. Trống là đã xóa
  version_id    uuid not null,                           -- FK. Thuộc bản xuất bản nào
  FOREIGN KEY (version_id) REFERENCES content_versions(id) ON DELETE CASCADE,
  PRIMARY KEY (id),
  UNIQUE (change_number)
);
create index content_changes_item_key_change_number_idx on content_changes (item_key, change_number DESC);
create index content_changes_version_id_idx on content_changes (version_id);

-- Nháp chung. Bài đang soạn, chưa xuất bản. Cả đội soạn bài thấy chung.
create table content_drafts (
  item_key   text not null,                      -- PK. Mã mục đang soạn, vd khoa:<khóa>, bai:<khóa>:<bài>, de:<đề>, thi:<đề>
  data       json,                               -- Nội dung nháp. Trống là sẽ xóa mục khi xuất bản
  revision   bigint not null,                    -- Tăng mỗi lần lưu, để biết hai người cùng sửa
  updated_by text not null default '',           -- Người lưu gần nhất, là tên gõ tay
  updated_at timestamptz not null default now(), -- Lúc lưu gần nhất
  PRIMARY KEY (item_key)
);

-- Gói học viên tải. Dựng sẵn một lần khi xuất bản, để app tải nhanh. Mỗi gói giữ 4 bản mới nhất.
create table content_packs (
  name           text not null,                      -- PK. Tên gói: khung, khung:<khóa>, bai:<khóa>, khung:de, de
  version_number bigint not null,                    -- PK. Số bản xuất bản (content_versions.version_number)
  content        text not null,                      -- Cả gói ở dạng chữ JSON
  created_at     timestamptz not null default now(), -- Lúc dựng
  PRIMARY KEY (name, version_number)
);

-- Dấu lần nhập từ file. Để lần kéo bài từ OLMS sau không đè mục đã sửa tay.
create table content_sources (
  item_key         text not null,                      -- PK. Mã mục đã nhập
  content_hash     text not null,                      -- Dấu nội dung lúc nhập
  source_file      text not null default '',           -- Nhập từ file nào
  has_newer_source boolean not null default false,     -- Nguồn có bản mới nhưng mục đã sửa tay nên giữ
  imported_at      timestamptz not null default now(), -- Lúc nhập
  PRIMARY KEY (item_key)
);

-- ==================== Học viên ====================
-- Tài khoản, thông tin cá nhân, dữ liệu học, khóa được cấp

-- Tài khoản học viên. Mỗi học viên một dòng: đăng nhập và dữ liệu học. Thông tin cá nhân nằm ở profiles; trong data chỉ còn tên, số, email người mua ghi kèm từng đơn.
create table accounts (
  id                      uuid not null default gen_random_uuid(), -- PK. FK. Khóa chính, uuid máy chủ tự sinh, không bao giờ đổi
  login_phone             text not null,                           -- Số đăng nhập, không trùng. Bảng khác nối bằng id, không nối bằng số này
  password_hash           text not null,                           -- Mật khẩu đã băm (scrypt), không đọc ngược được
  temp_password_hash      text not null default '',                -- Mật khẩu tạm đã băm, trung tâm cấp
  temp_password_issued_at timestamptz,                             -- Lúc cấp mật khẩu tạm, dùng được 24 giờ
  temp_password_used_at   timestamptz,                             -- Lúc vào bằng mật khẩu tạm mà chưa đổi
  device_codes            text[] not null default '{}',            -- Mã 8 máy gần nhất đăng nhập đúng
  owned_courses_text      text not null default '',                -- Khóa đang có, ghi bằng chữ cho người đọc
  revision                int not null default 0,                  -- Số lần lưu, để hai máy không đè nhau
  data                    json not null default '{}',              -- Dữ liệu học, khóa đã mua, đơn, Mentor còn lại...
  created_at              timestamptz not null default now(),      -- Lúc tạo
  updated_at              timestamptz not null default now(),      -- Lúc lưu gần nhất
  failed_logins           jsonb not null default '{}'::jsonb,      -- Số lần sai mật khẩu trong một giờ, theo từng mạng
  CHECK ((login_phone ~ '^0[0-9]{9}$'::text)),
  FOREIGN KEY (id) REFERENCES profiles(id) DEFERRABLE INITIALLY DEFERRED,
  PRIMARY KEY (id),
  UNIQUE (login_phone)
);
create index accounts_created_at_idx on accounts (created_at);

-- Thông tin cá nhân học viên. Quan hệ 1 - 1 với accounts: mỗi tài khoản đúng một hồ sơ, xóa tài khoản thì hồ sơ xóa theo.
create table profiles (
  id              uuid not null,            -- PK. FK. Chung với accounts.id
  registered_name text not null default '', -- Họ tên trên tài khoản, app gửi lại mỗi lần lưu
  display_name    text,                     -- Tên hiển thị, vd Lan
  full_name       text,                     -- Họ và tên đầy đủ, học viên sửa ở trang Hồ sơ
  contact_phone   text,                     -- Số điện thoại liên hệ, có thể khác số đăng nhập
  email           text,                     -- Email học viên điền ở trang Hồ sơ
  exam_date       date,                     -- Ngày thi dự kiến của kỳ thi đang theo
  goals           json,                     -- Trình độ mục tiêu từng kỳ thi
  updated_at      timestamptz,              -- Lúc app lưu hồ sơ gần nhất. Trống là thông tin cá nhân chưa tách khỏi accounts.data
  FOREIGN KEY (id) REFERENCES accounts(id) ON DELETE CASCADE,
  PRIMARY KEY (id)
);

-- Khóa trung tâm cấp. Cấp được trước khi số đó có tài khoản.
create table account_grants (
  id          uuid not null default gen_random_uuid(), -- PK. Khóa chính, uuid máy chủ tự sinh
  login_phone text not null,                           -- Số điện thoại lúc cấp
  code        text not null,                           -- Mã lượt cấp, không trùng
  exam        text not null default '',                -- Cấp gói kỳ thi nào
  months      int not null default 0,                  -- Số tháng, 0 đến 36
  mentor_days int not null default 0,                  -- Số ngày Mentor, 0 đến 60
  reason      text not null default '',                -- Lý do cấp
  granted_by  text not null default '',                -- Người cấp, là tên gõ tay
  granted_at  timestamptz not null default now(),      -- Lúc cấp
  received_at timestamptz,                             -- Lúc app của học viên nhận
  account_id  uuid,                                    -- FK. Cấp cho tài khoản nào. Trống là số đó chưa có tài khoản, tài khoản lưu lần đầu thì tự điền
  CHECK (((mentor_days >= 0) AND (mentor_days <= 60))),
  CHECK (((months >= 0) AND (months <= 36))),
  FOREIGN KEY (account_id) REFERENCES accounts(id) ON DELETE CASCADE,
  PRIMARY KEY (id),
  UNIQUE (code)
);
create index account_grants_account_id_idx on account_grants (account_id);
create index account_grants_pending_idx on account_grants (login_phone) WHERE (account_id IS NULL);

-- ==================== Đơn hàng và thanh toán ====================
-- Đơn, từng món trong đơn, từng lần thanh toán, thông báo của cổng thanh toán

-- Đơn chuyển khoản. Học viên quét QR, nhân viên xác nhận đã nhận tiền.
create table orders (
  id                  uuid not null default gen_random_uuid(), -- PK. Khóa chính, uuid máy chủ tự sinh
  code                text not null,                           -- Mã đơn, không trùng, nằm trong nội dung chuyển khoản
  token_hash          text not null,                           -- Mã riêng của đơn đã băm, để đúng người mua mới xem được
  status              text not null default 'wait',            -- wait chờ tiền, paid đã nhận, off đã hủy
  total_amount        bigint not null,                         -- Số tiền phải chuyển, đồng
  transfer_note       text not null default '',                -- Nội dung chuyển khoản
  buyer_name          text not null default '',                -- Tên người mua
  buyer_phone         text not null,                           -- Số điện thoại người mua
  buyer_email         text not null default '',                -- Email
  received_amount     bigint not null default 0,               -- Số tiền khách đã chuyển khi còn thiếu hoặc đơn hủy chờ hoàn. Nhận đủ hay hoàn xong thì về 0; tính doanh thu bằng total_amount của đơn paid
  cancel_reason       text not null default '',                -- Lý do hủy, học viên đọc được
  refunded_amount     bigint not null default 0,               -- Số tiền đã hoàn
  refunded_by         text not null default '',                -- Người hoàn tiền, là tên gõ tay
  processed_by        text not null default '',                -- Người xác nhận hoặc hủy, là tên gõ tay. Học viên tự bỏ đơn thì ghi Học viên đổi đơn
  created_at          timestamptz not null default now(),      -- Lúc đặt
  payment_reported_at timestamptz,                             -- Lúc học viên báo đã chuyển
  underpaid_at        timestamptz,                             -- Lúc báo chuyển thiếu
  processed_at        timestamptz,                             -- Lúc xác nhận hoặc hủy
  refunded_at         timestamptz,                             -- Lúc hoàn tiền
  CHECK ((status = ANY (ARRAY['wait'::text, 'paid'::text, 'off'::text]))),
  CHECK ((total_amount > 0)),
  PRIMARY KEY (id),
  UNIQUE (code)
);
create index orders_buyer_phone_status_idx on orders (buyer_phone, status);
create index orders_created_at_idx on orders (created_at DESC);

-- Món trong đơn. Cộng price rồi trừ total_amount của đơn là phần được giảm trên cả đơn.
create table order_items (
  id          uuid not null default gen_random_uuid(), -- PK. Khóa chính, uuid máy chủ tự sinh
  order_id    uuid not null,                           -- FK. Của đơn nào
  sort_order  int not null,                            -- Món thứ mấy trong đơn, từ 0
  item_type   text not null,                           -- course gói học, module, mentor gói Mentor, grading gói chấm bài, other đơn cũ chỉ có tên
  item_code   text not null default '',                -- Mã gói trong app, vd mo:6
  course_code text not null default '',                -- Mã khóa, như courses.code. Gói cả kỳ thi thì là chặng đầu. Trống là món không gắn khóa
  name        text not null default '',                -- Tên món lúc mua
  exam        text not null default '',                -- Kỳ thi. Trống là món không theo kỳ thi
  months      int not null default 0,                  -- Số tháng. 0 là món không tính theo tháng
  quantity    int not null default 1,                  -- Số lượng. Gói Mentor theo ngày là số ngày
  price       bigint not null,                         -- Tiền của cả món lúc mua, đồng, trước khi trừ phần giảm trên cả đơn
  CHECK ((item_type = ANY (ARRAY['course'::text, 'module'::text, 'mentor'::text, 'grading'::text, 'other'::text]))),
  CHECK ((months >= 0)),
  CHECK ((price >= 0)),
  CHECK ((quantity > 0)),
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  PRIMARY KEY (id),
  UNIQUE (order_id, sort_order)
);

-- Lần thanh toán. Một đơn có thể có nhiều lần. Chuyển khoản do nhân viên xác nhận cũng ghi ở đây.
create table payments (
  id              uuid not null default gen_random_uuid(), -- PK. Khóa chính, uuid máy chủ tự sinh
  order_id        uuid not null,                           -- FK. Trả cho đơn nào
  provider        text not null,                           -- Trả qua đâu: bank_transfer chuyển khoản nhân viên xác nhận; sau này vnpay, momo...
  merchant_ref    text not null,                           -- Mã mình gửi sang cổng. Chuyển khoản thì là mã đơn, lần sau thêm -2, -3
  provider_txn_id text,                                    -- Mã giao dịch cổng trả về. Chuyển khoản thì trống
  amount          bigint not null,                         -- Số tiền, đồng. Đã nhận hay đã hoàn thì là số tiền thật
  status          text not null default 'pending',         -- pending chờ tiền, succeeded đã nhận (đơn còn thiếu thì amount là phần đã nhận), failed cổng báo hỏng, expired đơn hủy khi chưa nhận tiền, refunded đã hoàn
  paid_at         timestamptz,                             -- Lúc nhận tiền. Trống là chưa nhận
  created_at      timestamptz not null default now(),      -- Lúc tạo
  CHECK ((amount > 0)),
  CHECK ((status = ANY (ARRAY['pending'::text, 'succeeded'::text, 'failed'::text, 'expired'::text, 'refunded'::text]))),
  FOREIGN KEY (order_id) REFERENCES orders(id),
  PRIMARY KEY (id),
  UNIQUE (provider, merchant_ref),
  UNIQUE (provider, provider_txn_id)
);
create index payments_order_id_idx on payments (order_id);

-- Thông báo của cổng. Giữ nguyên bản gốc cổng gửi về. Trống tới khi nối cổng thanh toán.
create table payment_events (
  id           uuid not null default gen_random_uuid(), -- PK. Khóa chính, uuid máy chủ tự sinh
  payment_id   uuid,                                    -- FK. Của lần thanh toán nào. Trống là chưa khớp được
  provider     text not null,                           -- Cổng nào gửi
  event_key    text not null,                           -- Mã để nhận ra thông báo trùng
  payload      jsonb not null,                          -- Nội dung gốc cổng gửi
  signature_ok boolean not null,                        -- Chữ ký của cổng có đúng không
  received_at  timestamptz not null default now(),      -- Lúc nhận
  processed_at timestamptz,                             -- Lúc xử lý xong. Trống là chưa xử lý xong
  error        text,                                    -- Lỗi khi xử lý. Trống là không lỗi
  FOREIGN KEY (payment_id) REFERENCES payments(id),
  PRIMARY KEY (id),
  UNIQUE (provider, event_key)
);
create index payment_events_payment_id_idx on payment_events (payment_id);

-- ==================== Đăng ký thi và bài nộp ====================
-- Hồ sơ đăng ký thi, tài liệu thầy gửi, bài học viên nộp

-- Hồ sơ đăng ký thi. Tự xóa sau 12 tháng kể từ lần cập nhật cuối.
create table exam_registrations (
  id                  uuid not null default gen_random_uuid(), -- PK. Khóa chính, uuid máy chủ tự sinh
  code                text not null,                           -- Mã hồ sơ, không trùng
  learner_key         text not null,                           -- Học viên nào, là mã ẩn danh đi theo tài khoản. Khách chưa đăng nhập thì theo máy
  exam                text not null,                           -- Kỳ thi
  status              text not null,                           -- received đã nhận, finding đang tìm lịch, agree chờ học viên đồng ý, registered đã đăng ký, scored có điểm, fix cần sửa, cancelled đã hủy
  id_number_encrypted text not null default '',                -- Số giấy tờ đã mã hóa AES-256-GCM
  data                jsonb not null,                          -- Thông tin thí sinh, tuần muốn thi, lịch, điểm
  created_at          timestamptz not null default now(),      -- Lúc gửi
  updated_at          timestamptz not null default now(),      -- Lúc cập nhật gần nhất
  PRIMARY KEY (id),
  UNIQUE (code)
);
create index exam_registrations_learner_key_idx on exam_registrations (learner_key);
create index exam_registrations_updated_at_idx on exam_registrations (updated_at);

-- Tài liệu đã nhận, bài đã nộp. Mỗi tài liệu đã nhận, mỗi bài đã nộp là một dòng. Tự xóa sau 12 tháng.
create table homework (
  id                uuid not null default gen_random_uuid(), -- PK. Khóa chính, uuid máy chủ tự sinh
  code              text not null,                           -- Mã bài nộp, không trùng
  entry_type        text not null,                           -- d là tài liệu đã nhận, t là bài đã nộp
  learner_key       text not null,                           -- Học viên nào, là mã ẩn danh đi theo tài khoản. Khách chưa đăng nhập thì theo máy
  graded_at         timestamptz,                             -- Lúc chấm. Trống là chưa chấm
  data              jsonb not null,                          -- Bài làm, điểm, lời nhận xét
  last_submitted_at timestamptz not null default now(),      -- Lần nộp gần nhất. Với tài liệu là lúc nhận
  images            bytea[] not null default '{}'::bytea[],  -- Ảnh bài nộp theo thứ tự, tối đa 3 ảnh. Danh sách bài không đọc cột này
  CHECK ((entry_type = ANY (ARRAY['d'::text, 't'::text]))),
  PRIMARY KEY (id),
  UNIQUE (code)
);
create index homework_entry_type_last_submitted_at_idx on homework (entry_type, last_submitted_at DESC);
create index homework_learner_key_idx on homework (learner_key);

-- ==================== Hỏi Mentor ====================
-- Mentor, phòng, giờ trực, lượt xếp hàng gọi video, câu hỏi nhắn, buổi cộng bù, sự cố

-- Mentor. Tài khoản Mentor, ca trực, số lượt đã gặp. Thêm một dòng mã admin để đếm lượt do quản trị trực.
create table mentors (
  id              uuid not null default gen_random_uuid(), -- PK. Khóa chính, uuid máy chủ tự sinh
  code            text not null,                           -- Mã Mentor trong app, không trùng
  name            text not null default '',                -- Tên
  in_team         boolean not null default true,           -- Có trong danh sách ở admin. Mentor đã xóa và dòng admin là false, chỉ còn giữ thống kê
  is_active       boolean not null default true,           -- Đang dùng. Tắt thì mã đăng nhập không vào được Cổng Mentor
  is_trial        boolean not null default false,          -- Tài khoản dùng thử
  pronoun         text not null default '',                -- Gọi là thầy hay cô
  voice           text not null default '',                -- Giọng câu gọi vào phòng: nu, nam
  room_codes      text[] not null default '{}',            -- Được trực phòng nào
  shifts          json not null default '[]',              -- Ca trực trong tuần
  login_code_hash text not null default '',                -- Mã đăng nhập đã băm. Trống là chưa có mã
  locked_at       timestamptz,                             -- Lúc quản trị mời ra và khóa
  sort_order      int not null default 0,                  -- Thứ tự trong danh sách
  session_count   int not null default 0,                  -- Số lượt đã gặp
  total_minutes   int not null default 0,                  -- Tổng số phút
  daily_sessions  json not null default '{}',              -- Số lượt mỗi ngày, 35 ngày gần nhất
  rating_total    int not null default 0,                  -- Tổng điểm đánh giá
  rating_count    int not null default 0,                  -- Số lần đánh giá
  PRIMARY KEY (id),
  UNIQUE (code)
);

-- Phòng Mentor. Phòng Zoom đã nối và ai đang trực. Mật mã phòng Zoom nằm ở đây, ai đọc được bảng là thấy.
create table mentor_rooms (
  id                  uuid not null default gen_random_uuid(), -- PK. Khóa chính, uuid máy chủ tự sinh
  code                text not null,                           -- Mã phòng trong app, không trùng, vd p1
  zoom_meeting_number text,                                    -- Số phòng họp Zoom. Chữ rỗng là đã gỡ, null là chưa nối lần nào
  zoom_passcode       text,                                    -- Mật mã phòng Zoom
  zoom_url            text,                                    -- Link mời vào Zoom
  zoom_name           text,                                    -- Tên phòng, dùng khi không hỏi được Zoom
  current_shift       json,                                    -- Ca đang mở: ai trực, nhịp báo gần nhất. Null là không ai trực
  PRIMARY KEY (id),
  UNIQUE (code)
);

-- Quầy trực Mentor. Chỉ một dòng: giờ trực chung và tình hình trong ngày.
create table mentor_desk (
  id             uuid not null default gen_random_uuid(), -- PK. Khóa chính, uuid máy chủ tự sinh
  is_single      boolean not null default true,           -- Luôn đúng và không trùng, để bảng chỉ có một dòng
  schedule       json,                                    -- Khung giờ trực, danh sách phòng, luật hàng chờ, admin gửi sang. Null là dùng mặc định
  demo_login     json,                                    -- Mã dùng thử của Cổng Mentor. Null là dùng mặc định
  shift_date     date,                                    -- Hàng chờ đang là của ngày nào
  late_requests  json not null default '[]',              -- Người xin vào lúc sắp hết ca
  closed_devices json not null default '{}',              -- Máy vừa kết thúc ca, không cho tự mở lại
  zoom_cache     jsonb not null default '{}'::jsonb,      -- Bản đệm hỏi Zoom: tên phòng, vé gọi Zoom, có hạn. Xóa thì máy chủ hỏi lại Zoom
  failed_logins  jsonb not null default '{}'::jsonb,      -- Mạng nào đang thử sai mật khẩu quản trị, mã Mentor trong 10 phút
  CHECK (is_single),
  PRIMARY KEY (id),
  UNIQUE (is_single)
);

-- Lượt gặp Mentor. Mỗi lần xếp hàng gọi video là một dòng.
create table mentor_sessions (
  id           uuid not null default gen_random_uuid(), -- PK. Khóa chính, uuid máy chủ tự sinh
  code         text not null,                           -- Mã lượt, không trùng
  session_date date not null,                           -- Ngày của lượt, tính theo giờ Việt Nam
  learner_key  text not null,                           -- Học viên nào, là mã ẩn danh đi theo tài khoản. Khách chưa đăng nhập thì theo máy
  status       text not null,                           -- wait đang chờ, call đang gọi, in trong phòng, done xong, skip bị bỏ lượt, left đã rời
  room_code    text not null default '',                -- Phòng, vd p1
  data         jsonb not null,                          -- Câu hỏi, đồng hồ lượt, nhận xét của Mentor
  created_at   timestamptz not null,                    -- Lúc xếp hàng
  PRIMARY KEY (id),
  UNIQUE (code)
);
create index mentor_sessions_learner_key_created_at_idx on mentor_sessions (learner_key, created_at DESC);
create index mentor_sessions_session_date_created_at_idx on mentor_sessions (session_date, created_at);

-- Câu hỏi nhắn cho Mentor. Nhắn khi không có phòng nào mở.
create table mentor_questions (
  id          uuid not null default gen_random_uuid(), -- PK. Khóa chính, uuid máy chủ tự sinh
  code        text not null,                           -- Mã câu hỏi, không trùng
  learner_key text not null,                           -- Học viên nào, là mã ẩn danh đi theo tài khoản. Khách chưa đăng nhập thì theo máy
  status      text not null,                           -- new chờ trả lời, ans đã trả lời, off học viên rút lại
  data        jsonb not null,                          -- Câu hỏi, câu trả lời, câu hỏi thêm
  created_at  timestamptz not null,                    -- Lúc gửi
  PRIMARY KEY (id),
  UNIQUE (code)
);
create index mentor_questions_created_at_idx on mentor_questions (created_at DESC);
create index mentor_questions_learner_key_created_at_idx on mentor_questions (learner_key, created_at DESC);
create index mentor_questions_new_idx on mentor_questions (created_at) WHERE (status = 'new'::text);

-- Buổi cộng bù. Trung tâm cộng khi lượt gặp bị lỗi.
create table mentor_credits (
  id                uuid not null default gen_random_uuid(), -- PK. Khóa chính, uuid máy chủ tự sinh
  code              text not null,                           -- Mã lượt cộng, không trùng
  learner_key       text not null,                           -- Cộng cho học viên nào
  data              jsonb not null,                          -- Số buổi, lý do, ai cộng
  created_at        timestamptz not null,                    -- Lúc cộng
  mentor_session_id uuid,                                    -- FK. Bù cho lượt gặp nào. Trống là cộng tay
  FOREIGN KEY (mentor_session_id) REFERENCES mentor_sessions(id) ON DELETE SET NULL,
  PRIMARY KEY (id),
  UNIQUE (code)
);
create index mentor_credits_created_at_idx on mentor_credits (created_at DESC);
create index mentor_credits_learner_key_created_at_idx on mentor_credits (learner_key, created_at DESC);
create index mentor_credits_mentor_session_id_idx on mentor_credits (mentor_session_id);

-- Sự cố Mentor báo. Mentor báo trung tâm khi phòng Zoom trục trặc.
create table mentor_issues (
  id         uuid not null default gen_random_uuid(), -- PK. Khóa chính, uuid máy chủ tự sinh
  code       text not null,                           -- Mã sự cố, không trùng
  status     text not null,                           -- new mới, done đã xử lý
  data       jsonb not null,                          -- Loại sự cố, nội dung, phòng
  created_at timestamptz not null,                    -- Lúc báo
  PRIMARY KEY (id),
  UNIQUE (code)
);

-- ==================== Phản ánh, trợ lý ====================
-- Phản ánh lỗi, câu trợ lý chưa trả lời được

-- Phản ánh lỗi nội dung. Học viên bấm báo câu sai. Giữ 500 dòng mới nhất.
create table content_reports (
  id         uuid not null default gen_random_uuid(), -- PK. Khóa chính, uuid máy chủ tự sinh
  code       text not null,                           -- Mã phản ánh, không trùng
  status     text not null default 'new',             -- new mới, doing đang sửa, pub đã xuất bản, fixed đã sửa, skip bỏ qua
  data       jsonb not null,                          -- Lỗi ở đâu, học viên viết gì
  created_at timestamptz not null default now(),      -- Lúc gửi
  PRIMARY KEY (id),
  UNIQUE (code)
);

-- Câu trợ lý chưa trả lời được. Để trung tâm bổ sung Thư viện kiến thức trợ lý. Giữ 500 dòng mới nhất.
create table assistant_misses (
  id            uuid not null default gen_random_uuid(), -- PK. Khóa chính, uuid máy chủ tự sinh
  code          text not null,                           -- Mã, không trùng
  question      text not null,                           -- Câu học viên hỏi
  miss_type     text not null,                           -- khong chưa có câu trả lời, nguoi cần người thật, chon chưa chắc nên hỏi lại, sai trả lời chưa đúng ý
  answer        text not null default '',                -- Trợ lý đã trả lời gì
  learner_type  text not null default '',                -- Loại học viên
  page          text not null default '',                -- Đang ở trang nào
  ask_count     int not null default 1,                  -- Bị hỏi mấy lần
  last_asked_at timestamptz not null default now(),      -- Lần hỏi gần nhất
  PRIMARY KEY (id),
  UNIQUE (code)
);
create index assistant_misses_question_miss_type_idx on assistant_misses (lower(question), miss_type);
