-- SINH RA bởi next/scripts/so-do.mjs (cd next && npm run so-do), không sửa tay, không chạy file này. Muốn đổi bảng thì thêm file trong next/bang.
-- Database app The Tutors, phiên bản 24: 41 bảng, 486 cột. Dấu ràng buộc: PK khóa chính, FK khóa ngoại.

-- ==================== Kho bài học ====================
-- Khóa, bài học, từng câu hỏi trong bài

-- Khóa học. Mỗi dòng là một chặng, vd VSTEP A2 lên B1.
create table courses (
  id                   uuid not null default gen_random_uuid(), -- PK. Khóa chính, uuid máy chủ tự sinh
  code                 text not null,                           -- Mã khóa, không trùng, vd vstep-b1, toeic-450
  sort_order           int not null default 0,                  -- Thứ tự hiện trên app
  exam                 text not null default '',                -- Kỳ thi: VSTEP, APTIS, TOEIC
  title                text not null default '',                -- Tên khóa
  data                 json not null,                           -- Thông tin khóa, trang giới thiệu, danh sách buổi
  last_changed_version bigint not null,                         -- Số bản xuất bản gần nhất đã đổi khóa này (content_versions.version_number)
  updated_by           text not null default '',                -- Ai sửa gần nhất, tên gõ tay. nguon là nhập từ file, chưa ai sửa trong admin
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
  updated_by           text not null default '',                -- Ai sửa gần nhất, tên gõ tay. nguon là nhập từ file, chưa ai sửa trong admin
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

-- Câu hỏi, trang học của bài. Mỗi câu thuộc một phần bài học. Câu của đề nằm ở bảng câu của từng kỳ thi.
create table questions (
  id            uuid not null default gen_random_uuid(), -- PK. Khóa chính, uuid máy chủ tự sinh
  part_index    int not null,                            -- FK. Phần thứ mấy của bài, đếm từ 0
  sort_order    int not null,                            -- Thứ tự trong phần
  question_type text not null default '',                -- Dạng câu: mc, dd, match...
  search_text   text not null default '',                -- Chữ gom từ câu hỏi, chỉ để tìm kiếm
  data          json not null,                           -- Nội dung câu, mỗi dạng có bộ trường riêng
  lesson_id     uuid not null,                           -- FK. Câu của bài học nào
  FOREIGN KEY (lesson_id, part_index) REFERENCES lesson_parts(lesson_id, part_index) ON DELETE CASCADE,
  PRIMARY KEY (id)
);
create unique index questions_lesson_order_key on questions (lesson_id, part_index, sort_order);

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

-- ==================== Kho đề từng kỳ thi ====================
-- Đề Luyện tập, đề Thi thử. Mỗi kỳ thi một bảng đề, một bảng câu hỏi

-- Đề VSTEP. Đề Luyện tập, đề Thi thử VSTEP. Đoạn nghe, bài đọc dùng chung nhiều câu nằm ở đây.
create table vstep_tests (
  id                   uuid not null default gen_random_uuid(), -- PK. Khóa chính, uuid máy chủ tự sinh
  test_type            text not null,                           -- de là đề Luyện tập, thi là đề Thi thử
  code                 text not null,                           -- Mã đề, không trùng trong mỗi loại. Máy chủ giữ cho mã không trùng cả giữa ba kỳ thi
  sort_order           int not null default 0,                  -- Thứ tự hiện trên app, tính chung cả ba kỳ thi
  course_id            uuid,                                    -- FK. Khóa mà đề đi kèm. Xóa khóa thì đề còn, ô này trống
  skill                text,                                    -- Chỉ đề Luyện tập: reading, listening, writing, speaking, core, mixed (Tổng hợp nhiều phần)
  source               text,                                    -- Nguồn đề: olms là lấy từ OLMS
  keep_order           boolean not null default false,          -- Giữ nguyên thứ tự phương án, app không trộn
  test_number          int,                                     -- Đề số mấy
  level                text,                                    -- Mức của đề: A2, B1, 450...
  title                text,                                    -- Tên đề
  theme                text,                                    -- Chủ đề của đề
  minutes              int,                                     -- Số phút làm cả đề. Đề Thi thử thì số phút nằm ở từng kỹ năng
  description          text,                                    -- Mô tả ngắn hiện trên thẻ đề
  is_free              boolean not null default false,          -- Khách chưa mua làm thử được
  practice_parts       json,                                    -- Chỉ đề Luyện tập: các phần của đề, kèm bài đọc của phần. qs là số câu
  conversations        json,                                    -- Nghe Part 2: tên, file nghe, lời của từng hội thoại. qs là số câu
  talks                json,                                    -- Nghe Part 3: tên, file nghe, lời của từng bài nói. qs là số câu
  passages             json,                                    -- Đọc: tên, các đoạn của từng bài đọc. qs là số câu
  sections             json,                                    -- Chỉ đề A2 soạn trong admin: từng kỹ năng và các part. Đề B1 đến C1 để trống
  section_order        text,                                    -- Thứ tự kỹ năng trong đề Thi thử, vd reading,listening,writing,speaking
  extra                json,                                    -- Trường chưa có cột riêng. Bình thường để trống
  last_changed_version bigint not null,                         -- Số bản xuất bản gần nhất đã đổi đề này (content_versions.version_number)
  updated_by           text not null default '',                -- Ai sửa gần nhất, tên gõ tay. nguon là nhập từ file, chưa ai sửa trong admin
  updated_at           timestamptz not null default now(),      -- Lúc sửa gần nhất
  CHECK ((test_type = ANY (ARRAY['de'::text, 'thi'::text]))),
  FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE SET NULL,
  PRIMARY KEY (id),
  UNIQUE (test_type, code)
);
create index vstep_tests_course_id_idx on vstep_tests (course_id);

-- Câu hỏi của đề VSTEP. Mỗi câu một dòng, đủ bốn kỹ năng.
create table vstep_questions (
  id                  uuid not null default gen_random_uuid(), -- PK. Khóa chính, uuid máy chủ tự sinh. Đổi mỗi lần xuất bản đề
  test_id             uuid not null,                           -- FK. Câu của đề nào. Xóa đề thì câu xóa theo
  skill               text not null default '',                -- Kỹ năng: listening, reading, writing, speaking, core
  part_number         int not null,                            -- Part mấy, đếm từ 1
  group_number        int not null default 0,                  -- Nhóm mấy trong part (hội thoại, bài nói, bộ câu), đếm từ 1. 0 là câu không theo nhóm
  sort_order          int not null,                            -- Thứ tự câu trong nhóm, đếm từ 0. Không theo nhóm thì là thứ tự trong part
  question_type       text not null default '',                -- Dạng câu: mc trắc nghiệm, speak nói, write viết, cloze điền chỗ trống, seq sắp xếp, lm ghép, mw nhiều ô viết, pic tả tranh
  prompt              text,                                    -- Câu hỏi, lời đề
  options             json,                                    -- Các phương án. Nói Part 2: các lựa chọn để bàn
  answer              int,                                     -- Đáp án đúng, đếm từ 0
  explanation         text,                                    -- Giải thích đáp án
  audio               text,                                    -- File nghe của câu Part 1. Part 2, 3 nằm ở conversations, talks của đề
  script              text,                                    -- Lời của đoạn nghe riêng
  paragraph_number    int,                                     -- Câu hỏi về đoạn mấy của bài đọc, đếm từ 0
  evidence            text,                                    -- Câu trong bài làm chứng cho đáp án
  preparation_seconds int,                                     -- Nói: số giây chuẩn bị
  speaking_seconds    int,                                     -- Nói: số giây được nói
  sample_answer       text,                                    -- Bài mẫu Viết, Nói
  checklist           json,                                    -- Các ý để học viên tự kiểm bài Viết, Nói
  part_title          text,                                    -- Nói: tên phần thi
  mind_map            json,                                    -- Nói Part 3: các ý gợi ý quanh chủ đề
  task_name           text,                                    -- Viết: Task 1, Task 2
  minimum_words       int,                                     -- Viết: số từ ít nhất
  task_minutes        int,                                     -- Viết: số phút cho bài này
  search_text         text not null default '',                -- Chữ gom từ câu, chỉ để tìm kiếm. Câu đầu nhóm gom thêm chữ của bài đọc, đoạn nghe chung
  extra               json,                                    -- Trường chưa có cột riêng. Bình thường để trống
  FOREIGN KEY (test_id) REFERENCES vstep_tests(id) ON DELETE CASCADE,
  PRIMARY KEY (id),
  UNIQUE (test_id, skill, part_number, group_number, sort_order)
);

-- Đề APTIS. Đề Luyện tập, đề Thi thử APTIS. Mỗi kỹ năng một cột.
create table aptis_tests (
  id                   uuid not null default gen_random_uuid(), -- PK. Khóa chính, uuid máy chủ tự sinh
  test_type            text not null,                           -- de là đề Luyện tập, thi là đề Thi thử
  code                 text not null,                           -- Mã đề, không trùng trong mỗi loại. Máy chủ giữ cho mã không trùng cả giữa ba kỳ thi
  sort_order           int not null default 0,                  -- Thứ tự hiện trên app, tính chung cả ba kỳ thi
  course_id            uuid,                                    -- FK. Khóa mà đề đi kèm. Xóa khóa thì đề còn, ô này trống
  skill                text,                                    -- Chỉ đề Luyện tập: reading, listening, writing, speaking, core, mixed (Tổng hợp nhiều phần)
  source               text,                                    -- Nguồn đề: olms là lấy từ OLMS
  keep_order           boolean not null default false,          -- Giữ nguyên thứ tự phương án, app không trộn
  test_number          int,                                     -- Đề số mấy
  level                text,                                    -- Mức của đề: A2, B1, 450...
  title                text,                                    -- Tên đề
  theme                text,                                    -- Chủ đề của đề
  minutes              int,                                     -- Số phút làm cả đề. Đề Thi thử thì số phút nằm ở từng kỹ năng
  description          text,                                    -- Mô tả ngắn hiện trên thẻ đề
  is_free              boolean not null default false,          -- Khách chưa mua làm thử được
  practice_parts       json,                                    -- Chỉ đề Luyện tập: các phần của đề, kèm bài đọc của phần. qs là số câu
  grammar_vocabulary   json,                                    -- Core, Ngữ pháp và Từ vựng: số phút, các part
  reading              json,                                    -- Đọc: số phút, các part kèm lời dặn, bài đọc
  listening            json,                                    -- Nghe: số phút, số lần nghe, các part kèm lời dặn, đoạn nghe chung nhiều câu
  writing              json,                                    -- Viết: số phút, các part kèm lời dặn
  speaking             json,                                    -- Nói: số phút, các part kèm lời dặn
  section_order        text,                                    -- Thứ tự kỹ năng trong đề Thi thử, vd reading,listening,writing,speaking
  extra                json,                                    -- Trường chưa có cột riêng. Bình thường để trống
  last_changed_version bigint not null,                         -- Số bản xuất bản gần nhất đã đổi đề này (content_versions.version_number)
  updated_by           text not null default '',                -- Ai sửa gần nhất, tên gõ tay. nguon là nhập từ file, chưa ai sửa trong admin
  updated_at           timestamptz not null default now(),      -- Lúc sửa gần nhất
  CHECK ((test_type = ANY (ARRAY['de'::text, 'thi'::text]))),
  FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE SET NULL,
  PRIMARY KEY (id),
  UNIQUE (test_type, code)
);
create index aptis_tests_course_id_idx on aptis_tests (course_id);

-- Câu hỏi của đề APTIS. Mỗi câu một dòng, đủ các dạng riêng của APTIS.
create table aptis_questions (
  id                  uuid not null default gen_random_uuid(), -- PK. Khóa chính, uuid máy chủ tự sinh. Đổi mỗi lần xuất bản đề
  test_id             uuid not null,                           -- FK. Câu của đề nào. Xóa đề thì câu xóa theo
  skill               text not null default '',                -- Kỹ năng: listening, reading, writing, speaking, core
  part_number         int not null,                            -- Part mấy, đếm từ 1. Nghe Part 4 có hai bài nói nên tính là 4 và 5
  group_number        int not null default 0,                  -- Nhóm mấy trong part (hội thoại, bài nói, bộ câu), đếm từ 1. 0 là câu không theo nhóm
  sort_order          int not null,                            -- Thứ tự câu trong nhóm, đếm từ 0. Không theo nhóm thì là thứ tự trong part
  question_type       text not null default '',                -- Dạng câu: mc trắc nghiệm, speak nói, write viết, cloze điền chỗ trống, seq sắp xếp, lm ghép, mw nhiều ô viết, pic tả tranh
  title               text,                                    -- Tả tranh: tên câu, vd Question 1
  prompt              text,                                    -- Câu hỏi, lời đề
  options             json,                                    -- Các phương án. Câu ghép: danh sách để chọn
  answer              int,                                     -- Đáp án đúng, đếm từ 0
  explanation         text,                                    -- Giải thích đáp án
  audio               text,                                    -- File nghe riêng của câu. Đoạn nghe chung nhiều câu thì nằm ở bảng đề
  script              text,                                    -- Lời của đoạn nghe riêng
  paragraph_number    int,                                     -- Câu hỏi về đoạn mấy của bài đọc, đếm từ 0
  evidence            text,                                    -- Câu trong bài làm chứng cho đáp án
  preparation_seconds int,                                     -- Nói: số giây chuẩn bị
  speaking_seconds    int,                                     -- Nói: số giây được nói
  sample_answer       text,                                    -- Bài mẫu Viết, Nói
  checklist           json,                                    -- Các ý để học viên tự kiểm bài Viết, Nói
  first_sentence      text,                                    -- Sắp xếp câu: câu đầu cho sẵn
  items               json,                                    -- Sắp xếp: các câu đúng thứ tự. Ghép: từng ý và số của lựa chọn đúng
  situation           text,                                    -- Viết: tình huống, email nhận được
  answer_boxes        json,                                    -- Viết: từng ô trả lời, gồm lời hỏi, số từ, bài mẫu
  pictures            json,                                    -- Nói: các ảnh của câu
  search_text         text not null default '',                -- Chữ gom từ câu, chỉ để tìm kiếm. Câu đầu nhóm gom thêm chữ của bài đọc, đoạn nghe chung
  extra               json,                                    -- Trường chưa có cột riêng. Bình thường để trống
  FOREIGN KEY (test_id) REFERENCES aptis_tests(id) ON DELETE CASCADE,
  PRIMARY KEY (id),
  UNIQUE (test_id, skill, part_number, group_number, sort_order)
);

-- Đề TOEIC. Đề Luyện tập, đề Thi thử TOEIC. Hai kỹ năng Nghe, Đọc.
create table toeic_tests (
  id                   uuid not null default gen_random_uuid(), -- PK. Khóa chính, uuid máy chủ tự sinh
  test_type            text not null,                           -- de là đề Luyện tập, thi là đề Thi thử
  code                 text not null,                           -- Mã đề, không trùng trong mỗi loại. Máy chủ giữ cho mã không trùng cả giữa ba kỳ thi
  sort_order           int not null default 0,                  -- Thứ tự hiện trên app, tính chung cả ba kỳ thi
  course_id            uuid,                                    -- FK. Khóa mà đề đi kèm. Xóa khóa thì đề còn, ô này trống
  skill                text,                                    -- Chỉ đề Luyện tập: reading, listening, writing, speaking, core, mixed (Tổng hợp nhiều phần)
  source               text,                                    -- Nguồn đề: olms là lấy từ OLMS
  keep_order           boolean not null default false,          -- Giữ nguyên thứ tự phương án, app không trộn
  test_number          int,                                     -- Đề số mấy
  level                text,                                    -- Mức của đề: A2, B1, 450...
  title                text,                                    -- Tên đề
  theme                text,                                    -- Chủ đề của đề
  minutes              int,                                     -- Số phút làm cả đề. Đề Thi thử thì số phút nằm ở từng kỹ năng
  description          text,                                    -- Mô tả ngắn hiện trên thẻ đề
  is_free              boolean not null default false,          -- Khách chưa mua làm thử được
  practice_parts       json,                                    -- Chỉ đề Luyện tập: các phần của đề, kèm bài đọc của phần. qs là số câu
  is_scaled            boolean not null default false,          -- Điểm quy theo thang TOEIC
  listening            json,                                    -- Nghe: số phút, số lần nghe, các part kèm lời dặn, đoạn nghe chung nhiều câu
  reading              json,                                    -- Đọc: số phút, các part kèm lời dặn, bài đọc
  section_order        text,                                    -- Thứ tự kỹ năng trong đề Thi thử, vd reading,listening,writing,speaking
  extra                json,                                    -- Trường chưa có cột riêng. Bình thường để trống
  last_changed_version bigint not null,                         -- Số bản xuất bản gần nhất đã đổi đề này (content_versions.version_number)
  updated_by           text not null default '',                -- Ai sửa gần nhất, tên gõ tay. nguon là nhập từ file, chưa ai sửa trong admin
  updated_at           timestamptz not null default now(),      -- Lúc sửa gần nhất
  CHECK ((test_type = ANY (ARRAY['de'::text, 'thi'::text]))),
  FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE SET NULL,
  PRIMARY KEY (id),
  UNIQUE (test_type, code)
);
create index toeic_tests_course_id_idx on toeic_tests (course_id);

-- Câu hỏi của đề TOEIC. Mỗi câu một dòng.
create table toeic_questions (
  id               uuid not null default gen_random_uuid(), -- PK. Khóa chính, uuid máy chủ tự sinh. Đổi mỗi lần xuất bản đề
  test_id          uuid not null,                           -- FK. Câu của đề nào. Xóa đề thì câu xóa theo
  skill            text not null default '',                -- Kỹ năng: listening, reading, writing, speaking, core
  part_number      int not null,                            -- Phần mấy của kỹ năng, đếm từ 1. Đọc: 1, 2, 3 là Part 5, 6, 7
  group_number     int not null default 0,                  -- Nhóm mấy trong part (hội thoại, bài nói, bộ câu), đếm từ 1. 0 là câu không theo nhóm
  sort_order       int not null,                            -- Thứ tự câu trong nhóm, đếm từ 0. Không theo nhóm thì là thứ tự trong part
  question_type    text not null default '',                -- Dạng câu: mc trắc nghiệm
  prompt           text,                                    -- Câu hỏi, lời đề
  options          json,                                    -- Các phương án
  answer           int,                                     -- Đáp án đúng, đếm từ 0
  explanation      text,                                    -- Giải thích đáp án
  audio            text,                                    -- File nghe riêng của câu (Part 1, 2). Part 3, 4 nằm ở listening của đề
  script           text,                                    -- Lời của đoạn nghe riêng
  paragraph_number int,                                     -- Câu hỏi về đoạn mấy của bài đọc, đếm từ 0
  picture          text,                                    -- Tranh của câu (Part 1)
  focus            text,                                    -- Đề Luyện tập: dạng câu để thống kê, vd ann, conv, detail
  insert_position  int,                                     -- Đọc Part 6, 7: chỗ chèn câu trong văn bản
  search_text      text not null default '',                -- Chữ gom từ câu, chỉ để tìm kiếm. Câu đầu nhóm gom thêm chữ của bài đọc, đoạn nghe chung
  extra            json,                                    -- Trường chưa có cột riêng. Bình thường để trống
  FOREIGN KEY (test_id) REFERENCES toeic_tests(id) ON DELETE CASCADE,
  PRIMARY KEY (id),
  UNIQUE (test_id, skill, part_number, group_number, sort_order)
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

-- ==================== Học viên ====================
-- Tài khoản, thông tin cá nhân, dữ liệu học

-- Tài khoản học viên. Mỗi học viên một dòng, chỉ giữ việc đăng nhập. Thông tin cá nhân ở profiles, dữ liệu học ở learning_records.
create table accounts (
  id                 uuid not null default gen_random_uuid(), -- PK. FK. Khóa chính, uuid máy chủ tự sinh, không bao giờ đổi
  login_phone        text not null,                           -- Số đăng nhập, không trùng. Bảng khác nối bằng id, không nối bằng số này
  password_hash      text not null,                           -- Mật khẩu đã băm (scrypt), không đọc ngược được
  temp_password_hash text not null default '',                -- Mật khẩu tạm trung tâm cấp lại, đã băm, chưa ai dùng. Trống là không có
  device_codes       text[] not null default '{}',            -- Mã 8 máy gần nhất đăng nhập đúng
  owned_courses_text text not null default '',                -- Khóa đang có, ghi bằng chữ cho người đọc
  revision           int not null default 0,                  -- Số lần lưu, để hai máy không đè nhau
  created_at         timestamptz not null default now(),      -- Lúc tạo
  updated_at         timestamptz not null default now(),      -- Lúc lưu gần nhất
  is_granted         boolean not null default false,          -- Có khóa hay ngày Mentor do trung tâm cấp. Từng lần cấp nằm ở orders, status granted
  locked_at          timestamptz,                             -- Lúc trung tâm tạm khóa tài khoản. Trống là không khóa
  lock_reason        text not null default '',                -- Lý do tạm khóa, học viên đọc được khi đăng nhập
  locked_by          text not null default '',                -- Người bấm tạm khóa, là tên gõ tay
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
  updated_at      timestamptz,              -- Lúc app lưu hồ sơ gần nhất. Trống là thông tin cá nhân chưa tách khỏi dữ liệu học
  FOREIGN KEY (id) REFERENCES accounts(id) ON DELETE CASCADE,
  PRIMARY KEY (id)
);

-- Dữ liệu học của học viên. Mỗi bài học, đề đã làm, câu sai, khóa đã mua, cài đặt là một dòng. Máy chủ chẻ gói app gửi lên thành dòng, trả về thì ghép lại đúng như cũ.
create table learning_records (
  id               uuid not null default gen_random_uuid(), -- PK. Khóa chính, uuid máy chủ tự sinh
  account_id       uuid not null,                           -- FK. Của tài khoản nào
  record_type      text not null,                           -- lesson bài học, test_result lượt làm đề, test_answer bài làm gần nhất của một đề, mixed_test đề Tổng hợp, mock_exam bài Thi thử đang mở, practice_mistake câu sai Luyện tập, mock_mistake câu sai Thi thử, owned_course khóa đã mua, purchase đơn đã xong, setting mục khác của app, store ô lưu riêng trên máy, raw gói chưa chẻ được
  record_code      text not null,                           -- Mã bài, mã đề, mã câu, mã khóa hoặc tên mục, không trùng trong cùng tài khoản và loại
  sort_order       int not null default 0,                  -- Thứ tự trong gói app gửi lên
  is_done          boolean,                                 -- Bài đã xong, câu sai đã làm lại đúng. Trống khi loại dòng không có ý này
  correct_count    numeric,                                 -- Số câu đúng, có số lẻ khi đúng một phần
  total_count      numeric,                                 -- Tổng số câu đã chấm
  score            numeric,                                 -- Điểm quy về thang 10
  last_activity_at timestamptz,                             -- Lần học, lần làm gần nhất. Khóa đã mua thì là ngày bắt đầu
  state            json not null,                           -- Chi tiết của riêng dòng này: đáp án từng câu, đang ở phần mấy
  updated_at       timestamptz not null default now(),      -- Lần dòng này đổi gần nhất
  FOREIGN KEY (account_id) REFERENCES accounts(id) ON DELETE CASCADE,
  PRIMARY KEY (id),
  UNIQUE (account_id, record_type, record_code)
);

-- ==================== Đơn hàng và thanh toán ====================
-- Đơn mua, khóa trung tâm cấp, từng món trong đơn, từng lần thanh toán, thông báo của cổng thanh toán

-- Đơn mua, khóa trung tâm cấp. Học viên quét QR, nhân viên xác nhận đã nhận tiền. Mỗi lần trung tâm cấp gói là một đơn 0 đồng, status granted, cấp được trước khi số đó có tài khoản. Mỗi lần thu hồi gói cũng là một đơn 0 đồng, status revoked.
create table orders (
  id                  uuid not null default gen_random_uuid(), -- PK. Khóa chính, uuid máy chủ tự sinh
  code                text not null,                           -- Mã đơn, không trùng. Đơn mua: nằm trong nội dung chuyển khoản. Đơn trung tâm cấp: mã lượt cấp do trang quản trị sinh
  token_hash          text not null,                           -- Mã riêng của đơn đã băm, để đúng người mua mới xem được. Đơn trung tâm cấp thì trống
  status              text not null default 'wait',            -- wait chờ tiền, paid đã nhận, off đã hủy, granted trung tâm cấp, revoked trung tâm thu hồi: món course thì đóng gói của kỳ thi đó, món mentor thì đóng mọi gói Mentor
  total_amount        bigint not null,                         -- Số tiền phải chuyển, đồng. Đơn trung tâm cấp là 0
  transfer_note       text not null default '',                -- Nội dung chuyển khoản
  buyer_name          text not null default '',                -- Tên người mua
  buyer_phone         text not null,                           -- Số điện thoại người mua, hoặc số được cấp
  buyer_email         text not null default '',                -- Email
  received_amount     bigint not null default 0,               -- Số tiền khách đã chuyển khi còn thiếu hoặc đơn hủy chờ hoàn. Nhận đủ hay hoàn xong thì về 0; tính doanh thu bằng total_amount của đơn paid
  cancel_reason       text not null default '',                -- Lý do hủy, học viên đọc được
  refunded_amount     bigint not null default 0,               -- Số tiền đã hoàn
  refunded_by         text not null default '',                -- Người hoàn tiền, là tên gõ tay
  processed_by        text not null default '',                -- Người xác nhận, hủy hoặc cấp, là tên gõ tay. Học viên tự bỏ đơn thì ghi Học viên đổi đơn
  created_at          timestamptz not null default now(),      -- Lúc đặt, hoặc lúc cấp
  payment_reported_at timestamptz,                             -- Lúc học viên báo đã chuyển
  underpaid_at        timestamptz,                             -- Lúc báo chuyển thiếu
  processed_at        timestamptz,                             -- Lúc xác nhận hoặc hủy. Đơn trung tâm cấp: lúc app của học viên nhận, trống là chưa nhận
  refunded_at         timestamptz,                             -- Lúc hoàn tiền
  account_id          uuid,                                    -- FK. Của tài khoản nào. Đơn mua: tài khoản đang đăng nhập lúc đặt, trống là đơn trước 30/12/2026. Đơn trung tâm cấp: trống là số đó chưa có tài khoản, tạo tài khoản thì tự điền
  note                text not null default '',                -- Ghi chú của trung tâm. Đơn trung tâm cấp thì là lý do cấp
  terms_agreed_at     timestamptz,                             -- Lúc khách đánh dấu đồng ý điều khoản và chính sách hoàn tiền, theo giờ máy chủ. Đơn trung tâm cấp thì trống
  opened_at           timestamptz,                             -- Lúc app học viên thấy đơn đã nhận tiền và mở gói. Hạn Mentor tính từ đây, trống thì từ processed_at
  CHECK ((status = ANY (ARRAY['wait'::text, 'paid'::text, 'off'::text, 'granted'::text, 'revoked'::text]))),
  CHECK (
CASE
    WHEN (status = ANY (ARRAY['granted'::text, 'revoked'::text])) THEN (total_amount = 0)
    ELSE (total_amount > 0)
END),
  FOREIGN KEY (account_id) REFERENCES accounts(id) ON DELETE SET NULL,
  PRIMARY KEY (id),
  UNIQUE (code)
);
create index orders_account_id_idx on orders (account_id);
create index orders_buyer_phone_status_idx on orders (buyer_phone, status);
create index orders_created_at_idx on orders (created_at DESC);
create index orders_granted_pending_idx on orders (buyer_phone) WHERE ((status = 'granted'::text) AND (account_id IS NULL) AND (processed_at IS NULL));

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

-- Mã giới thiệu lúc tạo tài khoản. Một mã cho nhiều người, vd ITTs cho nhân viên. Nhập mã thì máy chủ tạo một đơn 0 đồng, mỗi số điện thoại một lần. Đã dùng bao nhiêu lượt thì đếm số dòng ở referral_code_uses.
create table referral_codes (
  id            uuid not null default gen_random_uuid(), -- PK. Khóa chính, uuid máy chủ tự sinh
  code          text not null,                           -- Mã viết hoa để so, không trùng, vd ITTS
  display_code  text not null,                           -- Mã như trung tâm gõ, để hiện, vd ITTs
  audience      text not null,                           -- Mã dành cho ai
  is_active     boolean not null default true,           -- Đang nhận người mới. Tắt thì người đã nhận vẫn học tiếp
  max_uses      int not null,                            -- Tối đa bao nhiêu người
  last_day      date,                                    -- Ngày cuối nhập được mã, trống là không hạn
  exam          text not null default '',                -- Gói học của kỳ thi nào. VSTEP và APTIS chung một gói
  app_months    int not null default 0,                  -- Số tháng học được mở
  mentor_months int not null default 0,                  -- Số tháng Mentor được mở
  mentor_days   int not null default 0,                  -- Số ngày Mentor được mở
  updated_by    text not null default '',                -- Ai sửa gần nhất, tên gõ tay
  updated_at    timestamptz not null default now(),      -- Lúc sửa gần nhất
  CHECK (((app_months >= 0) AND (app_months <= 12))),
  CHECK ((((app_months + mentor_months) + mentor_days) > 0)),
  CHECK (((app_months = 0) OR (exam <> ''::text))),
  CHECK ((code ~ '^[A-Z0-9]{3,20}$'::text)),
  CHECK (((max_uses >= 1) AND (max_uses <= 1000))),
  CHECK (((mentor_days >= 0) AND (mentor_days <= 60))),
  CHECK (((mentor_months >= 0) AND (mentor_months <= 12))),
  PRIMARY KEY (id),
  UNIQUE (code)
);

-- Lượt nhập mã giới thiệu. Tài khoản nào đã nhập mã nào, mỗi tài khoản một dòng cho mỗi mã. Tên, số điện thoại đọc ở tài khoản. Trung tâm rút lại gói chưa tới máy thì dòng này xóa, mã có lại lượt.
create table referral_code_uses (
  id               uuid not null default gen_random_uuid(), -- PK. Khóa chính, uuid máy chủ tự sinh
  referral_code_id uuid not null,                           -- FK. Mã được nhập
  account_id       uuid not null,                           -- FK. Tài khoản đã nhập mã. Một tài khoản không nhập một mã hai lần
  created_at       timestamptz not null default now(),      -- Lúc nhập mã
  FOREIGN KEY (account_id) REFERENCES accounts(id) ON DELETE CASCADE,
  FOREIGN KEY (referral_code_id) REFERENCES referral_codes(id) ON DELETE RESTRICT,
  PRIMARY KEY (id),
  UNIQUE (referral_code_id, account_id)
);
create index referral_code_uses_account_idx on referral_code_uses (account_id);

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

-- Phòng Mentor và cài đặt chung. Mỗi phòng một dòng, thêm một dòng cài đặt chung có code là *. Mật mã phòng Zoom nằm ở đây, ai đọc được bảng là thấy.
create table mentor_rooms (
  id                  uuid not null default gen_random_uuid(), -- PK. Khóa chính, uuid máy chủ tự sinh
  code                text not null,                           -- Mã phòng trong app, không trùng, vd p1. Dấu * là dòng cài đặt chung cho mọi phòng
  zoom_meeting_number text,                                    -- Số phòng họp Zoom. Chữ rỗng là đã gỡ, null là chưa nối lần nào
  zoom_passcode       text,                                    -- Mật mã phòng Zoom
  zoom_url            text,                                    -- Link mời vào Zoom
  zoom_name           text,                                    -- Tên phòng, dùng khi không hỏi được Zoom
  current_shift       json,                                    -- Ca đang mở: ai trực, nhịp báo gần nhất. Null là không ai trực
  schedule            json,                                    -- Dòng chung: khung giờ trực, danh sách phòng, luật hàng chờ
  demo_login          json,                                    -- Dòng chung: mã dùng thử của Cổng Mentor
  shift_date          date,                                    -- Dòng chung: hàng chờ đang là của ngày nào
  late_requests       json,                                    -- Dòng chung: người xin vào lúc sắp hết ca
  closed_devices      json,                                    -- Dòng chung: máy vừa kết thúc ca, không cho tự mở lại
  zoom_cache          jsonb,                                   -- Dòng chung: bản đệm hỏi Zoom gồm tên phòng, vé gọi Zoom, có hạn
  failed_logins       jsonb,                                   -- Dòng chung: mạng nào đang thử sai mật khẩu quản trị, mã Mentor trong 10 phút
  zoom_keys           text,                                    -- Dòng chung: 5 khóa Zoom và bộ cấu hình ngay trước đó, đã mã hóa bằng DATA_KEY. Trống là dùng biến môi trường
  CHECK (
CASE
    WHEN (code = '*'::text) THEN (num_nonnulls(zoom_meeting_number, zoom_passcode, zoom_url, zoom_name, current_shift) = 0)
    ELSE (num_nonnulls(schedule, demo_login, shift_date, late_requests, closed_devices, zoom_cache, failed_logins) = 0)
END),
  PRIMARY KEY (id),
  UNIQUE (code)
);

-- Lượt gặp Mentor và lần cộng bù. Mỗi lần xếp hàng gọi video là một dòng. Mỗi lần trung tâm cộng bù cũng là một dòng, status credit.
create table mentor_sessions (
  id                  uuid not null default gen_random_uuid(), -- PK. Khóa chính, uuid máy chủ tự sinh
  code                text not null,                           -- Mã lượt gặp hoặc mã lượt cộng, không trùng
  session_date        date not null,                           -- Ngày của lượt gặp, hoặc ngày cộng bù, tính theo giờ Việt Nam
  learner_key         text not null,                           -- Học viên nào, là mã ẩn danh đi theo tài khoản. Khách chưa đăng nhập thì theo máy
  status              text not null,                           -- wait đang chờ, call đang gọi, in trong phòng, done xong, skip bị bỏ lượt, left đã rời, credit trung tâm cộng bù
  room_code           text not null default '',                -- Phòng, vd p1. Lần cộng bù thì trống
  data                jsonb not null,                          -- Lượt gặp: câu hỏi, đồng hồ lượt, nhận xét của Mentor. Lần cộng bù: số buổi, lý do, ai cộng
  created_at          timestamptz not null,                    -- Lúc xếp hàng, hoặc lúc cộng bù
  credited_session_id uuid,                                    -- FK. Lần cộng bù này bù cho lượt gặp nào. Trống là cộng tay, hoặc dòng này là lượt gặp
  account_id          uuid,                                    -- FK. Của tài khoản nào, để máy chủ tính gói Mentor. Trống là lượt trước khi bật Đang bán thật
  CHECK (((status = 'credit'::text) OR (credited_session_id IS NULL))),
  FOREIGN KEY (account_id) REFERENCES accounts(id) ON DELETE SET NULL,
  FOREIGN KEY (credited_session_id) REFERENCES mentor_sessions(id) ON DELETE SET NULL,
  PRIMARY KEY (id),
  UNIQUE (code)
);
create index mentor_sessions_account_idx on mentor_sessions (account_id) WHERE (account_id IS NOT NULL);
create index mentor_sessions_credit_created_at_idx on mentor_sessions (created_at DESC) WHERE (status = 'credit'::text);
create index mentor_sessions_credited_session_id_idx on mentor_sessions (credited_session_id) WHERE (credited_session_id IS NOT NULL);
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
  account_id  uuid,                                    -- FK. Của tài khoản nào, để máy chủ đếm câu hỏi thử. Trống là câu hỏi trước khi bật Đang bán thật
  FOREIGN KEY (account_id) REFERENCES accounts(id) ON DELETE SET NULL,
  PRIMARY KEY (id),
  UNIQUE (code)
);
create index mentor_questions_account_idx on mentor_questions (account_id) WHERE (account_id IS NOT NULL);
create index mentor_questions_created_at_idx on mentor_questions (created_at DESC);
create index mentor_questions_learner_key_created_at_idx on mentor_questions (learner_key, created_at DESC);
create index mentor_questions_new_idx on mentor_questions (created_at) WHERE (status = 'new'::text);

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

-- ==================== Tài trợ thành viên ====================
-- Trường, câu lạc bộ, trưởng nhóm, đợt tài trợ, mã voucher

-- Hồ sơ tài trợ. Đơn vị, câu lạc bộ, trưởng nhóm, phân công, đợt, cài đặt. Mỗi thứ một dòng.
create table sponsor_records (
  id          uuid not null default gen_random_uuid(), -- PK. Khóa chính, uuid máy chủ tự sinh
  record_type text not null,                           -- school đơn vị, club câu lạc bộ hoặc phòng, leader trưởng nhóm, assignment ai phụ trách câu lạc bộ nào, campaign đợt tài trợ, setting cài đặt
  code        text not null,                           -- Mã riêng trong app, không trùng trong cùng một loại, vd van-hien
  sort_order  bigint generated always as identity,     -- Thứ tự tạo, tăng dần
  name        text not null default '',                -- Tên đơn vị, câu lạc bộ, người hoặc đợt. Phân công, cài đặt thì trống
  data        json not null,                           -- Nội dung đầy đủ của dòng này. Mã trưởng nhóm chỉ giữ bản băm
  updated_at  timestamptz not null default now(),      -- Lúc sửa gần nhất
  CHECK ((record_type = ANY (ARRAY['school'::text, 'club'::text, 'leader'::text, 'assignment'::text, 'campaign'::text, 'setting'::text]))),
  PRIMARY KEY (id),
  UNIQUE (record_type, code)
);

-- Mã voucher. Mỗi mã một dòng, từ lúc lấy tới lúc kích hoạt, thu hồi.
create table sponsor_codes (
  id              uuid not null default gen_random_uuid(), -- PK. Khóa chính, uuid máy chủ tự sinh
  code            text not null,                           -- Mã 8 ký tự, không trùng. Học viên thấy là TV-XXXX-XXXX
  sort_order      bigint generated always as identity,     -- Thứ tự tạo, tăng dần
  campaign_id     uuid,                                    -- FK. Thuộc đợt nào (sponsor_records loại campaign)
  club_id         uuid,                                    -- FK. Mã của câu lạc bộ nào (sponsor_records loại club)
  leader_id       uuid,                                    -- FK. Trưởng nhóm đang giữ mã, tính vào số suất của người này (sponsor_records loại leader)
  recipient_name  text not null default '',                -- Tên người nhận. Trống là chưa ai nhận
  recipient_phone text not null default '',                -- Số điện thoại người nhận, cũng là số đăng nhập. Trống là chưa ai nhận
  duration_months int not null default 0,                  -- Được học bao nhiêu tháng
  created_at      timestamptz not null default now(),      -- Lúc trưởng nhóm lấy mã
  expires_at      timestamptz,                             -- Hạn kích hoạt. Trống là không hạn
  activated_at    timestamptz,                             -- Lúc kích hoạt. Trống là chưa dùng
  revoked_at      timestamptz,                             -- Lúc trung tâm hoặc trưởng nhóm thu hồi. Trống là còn hiệu lực
  data            json not null,                           -- Nội dung đầy đủ: mức giảm, khóa được mở, add-on, máy đang học, tiền đã nhận
  updated_at      timestamptz not null default now(),      -- Lúc sửa gần nhất
  FOREIGN KEY (campaign_id) REFERENCES sponsor_records(id) ON DELETE SET NULL,
  FOREIGN KEY (club_id) REFERENCES sponsor_records(id) ON DELETE SET NULL,
  FOREIGN KEY (leader_id) REFERENCES sponsor_records(id) ON DELETE SET NULL,
  PRIMARY KEY (id),
  UNIQUE (code)
);
create index sponsor_codes_campaign_id_idx on sponsor_codes (campaign_id);
create index sponsor_codes_club_id_idx on sponsor_codes (club_id);
create index sponsor_codes_leader_id_idx on sponsor_codes (leader_id);
create index sponsor_codes_recipient_phone_idx on sponsor_codes (recipient_phone) WHERE (recipient_phone <> ''::text);

-- Nhật ký tài trợ. Ai làm gì, lúc nào.
create table sponsor_logs (
  id           uuid not null default gen_random_uuid(), -- PK. Khóa chính, uuid máy chủ tự sinh
  sort_order   bigint generated always as identity,     -- Thứ tự ghi, tăng dần
  action       text not null,                           -- Việc đã làm, vd lay-ma trưởng nhóm lấy mã, thu-hoi thu hồi, sao-luu bản trước lần đổi hàng loạt
  actor        text not null default '',                -- admin, thanh-vien, may, hoặc nhom: kèm mã trưởng nhóm
  voucher_code text not null default '',                -- Mã voucher liên quan. Trống là việc chung
  data         json not null,                           -- Chi tiết việc đã làm. Lần đổi hàng loạt thì kèm bản trước khi đổi ở truoc
  created_at   timestamptz not null default now(),      -- Lúc làm
  PRIMARY KEY (id),
  UNIQUE (sort_order)
);
create index sponsor_logs_voucher_code_idx on sponsor_logs (voucher_code, sort_order DESC) WHERE (voucher_code <> ''::text);

-- ==================== Nhân sự, học viên, chính sách chờ duyệt ====================
-- Nhân viên theo cây nhân sự, phần trung tâm ghi về học viên, chính sách leader soạn chờ duyệt

-- Nhân viên. Giám đốc, Admin, Leader tư vấn, Sale, Leader Mentor, Mentor, giáo viên, Leader Marketing, Marketing. Quan hệ 1 - 1 với accounts.
create table employees (
  id                   uuid not null default gen_random_uuid(), -- PK. Khóa chính
  account_id           uuid not null,                           -- FK. Tài khoản đăng nhập của nhân viên
  employee_number      int generated always as identity,        -- Số thứ tự, app hiện thành NV0001
  role                 text not null,                           -- Vai trò: director giám đốc, admin, sales tư vấn bán hàng, mentor, teacher giáo viên, marketing
  is_leader            boolean not null default false,          -- Leader của nhóm: thêm quyền của leader, mức quyền ghi ở docs/luong/quan-tri.md
  manager_id           uuid,                                    -- FK. Người quản lý trực tiếp, nối lại chính employees. Dùng để vẽ cây nhân sự và lọc học viên của cả nhóm
  is_active            boolean not null default true,           -- Đang làm việc. Tắt là không vào được trang quản trị ngay lượt gọi kế
  mentor_id            uuid,                                    -- FK. Dòng của người này ở mentors, để vào Cổng Mentor bằng tài khoản nhân viên
  started_on           date,                                    -- Ngày bắt đầu làm
  note                 text not null default '',                -- Ghi chú nội bộ
  invite_password_hash text not null default '',                -- Mật khẩu trung tâm vừa đưa, đã băm (scrypt), chờ nhân viên dùng lần đầu. Dùng xong thành mật khẩu của tài khoản rồi để trống
  activated_at         timestamptz,                             -- Lúc đăng nhập lần đầu bằng mật khẩu tạm trung tâm đưa. Trống: chưa vào lần nào, chỉ mật khẩu ở invite_password_hash mở được trang quản trị, mật khẩu cũ của tài khoản thì không
  last_login_at        timestamptz,                             -- Lần đăng nhập gần nhất
  created_by           text not null default '',                -- Ai tạo
  created_at           timestamptz not null default now(),      -- Lúc tạo
  updated_by           text not null default '',                -- Ai sửa lần cuối
  updated_at           timestamptz not null default now(),      -- Sửa lần cuối lúc nào
  CHECK (((NOT is_leader) OR (role = ANY (ARRAY['sales'::text, 'mentor'::text, 'marketing'::text])))),
  CHECK ((role = ANY (ARRAY['director'::text, 'admin'::text, 'sales'::text, 'mentor'::text, 'teacher'::text, 'marketing'::text]))),
  FOREIGN KEY (account_id) REFERENCES accounts(id) ON DELETE RESTRICT,
  FOREIGN KEY (manager_id) REFERENCES employees(id) ON DELETE SET NULL,
  FOREIGN KEY (mentor_id) REFERENCES mentors(id) ON DELETE SET NULL,
  PRIMARY KEY (id),
  UNIQUE (account_id),
  UNIQUE (employee_number),
  UNIQUE (mentor_id)
);
create index employees_manager_id_idx on employees (manager_id) WHERE (manager_id IS NOT NULL);
create index employees_role_idx on employees (role, is_active);

-- Học viên. Phần riêng của học viên mà trung tâm ghi. Quan hệ 1 - 1 với accounts. Họ tên, ngày thi vẫn ở profiles.
create table students (
  id             uuid not null default gen_random_uuid(), -- PK. Khóa chính
  account_id     uuid not null,                           -- FK. Tài khoản đăng nhập của học viên
  student_number int generated always as identity,        -- Số thứ tự, app hiện thành HV00001
  advisor_id     uuid,                                    -- FK. Nhân viên tư vấn đang phụ trách
  source         text not null default '',                -- Biết tới trung tâm từ đâu, vd facebook, gioi-thieu
  note           text not null default '',                -- Ghi chú nội bộ, học viên không thấy
  created_at     timestamptz not null default now(),      -- Lúc thành học viên
  updated_at     timestamptz not null default now(),      -- Trung tâm sửa lần cuối lúc nào
  FOREIGN KEY (account_id) REFERENCES accounts(id) ON DELETE CASCADE,
  FOREIGN KEY (advisor_id) REFERENCES employees(id) ON DELETE SET NULL,
  PRIMARY KEY (id),
  UNIQUE (account_id),
  UNIQUE (student_number)
);
create index students_advisor_id_idx on students (advisor_id, created_at DESC) WHERE (advisor_id IS NOT NULL);
create index students_created_at_idx on students (created_at DESC);

-- Chính sách chờ duyệt. Leader soạn giảm giá, tài trợ; Giám đốc hoặc Admin duyệt. Đang chờ thì chính sách cũ vẫn chạy.
create table policy_requests (
  id            uuid not null default gen_random_uuid(), -- PK. Khóa chính
  kind          text not null,                           -- discount giảm giá (chiến dịch, Early bird, mã giảm giá), sponsorship tài trợ thành viên
  title         text not null,                           -- Xin đổi gì, người duyệt đọc dòng này
  data          json not null,                           -- Nội dung xin đổi. discount: cu, moi theo từng khóa nội dung. sponsorship: act và tham số của lệnh tài trợ
  status        text not null default 'pending',         -- pending chờ duyệt, approved đã duyệt, rejected từ chối, withdrawn người soạn rút lại
  requested_by  uuid not null,                           -- FK. Tài khoản của người soạn: nhân viên hoặc Leader tài trợ
  reviewed_by   uuid,                                    -- FK. Tài khoản của người duyệt. Trống khi vào bằng mật khẩu máy chủ, xem reviewer_name
  reviewer_name text not null default '',                -- Tên người duyệt lúc duyệt
  review_note   text not null default '',                -- Lời nhắn của người duyệt cho người soạn
  reviewed_at   timestamptz,                             -- Lúc duyệt, từ chối hoặc rút lại
  created_at    timestamptz not null default now(),      -- Lúc gửi duyệt
  CHECK ((kind = ANY (ARRAY['discount'::text, 'sponsorship'::text]))),
  CHECK ((status = ANY (ARRAY['pending'::text, 'approved'::text, 'rejected'::text, 'withdrawn'::text]))),
  FOREIGN KEY (requested_by) REFERENCES accounts(id) ON DELETE RESTRICT,
  FOREIGN KEY (reviewed_by) REFERENCES accounts(id) ON DELETE RESTRICT,
  PRIMARY KEY (id)
);
create index policy_requests_requested_by_idx on policy_requests (requested_by, created_at DESC);
create index policy_requests_status_idx on policy_requests (status, created_at DESC);

-- ==================== Nhánh tài trợ: người và nhóm ====================
-- Leader tài trợ, trưởng nhóm, và các nhóm của từng trưởng nhóm

-- Người ở nhánh tài trợ. Leader tài trợ và trưởng nhóm câu lạc bộ. Trưởng nhóm có thể chưa có tài khoản.
create table sponsor_members (
  id                   uuid not null default gen_random_uuid(), -- PK. Khóa chính
  account_id           uuid,                                    -- FK. Tài khoản đăng nhập. Leader tài trợ bắt buộc có; trưởng nhóm để trống khi chưa có tài khoản, lúc đó vào bằng mã trưởng nhóm
  member_number        int generated always as identity,        -- Số thứ tự, app hiện thành TT0001
  role                 text not null,                           -- leader: Leader tài trợ. group_lead: trưởng nhóm câu lạc bộ, không vào trang quản trị
  manager_id           uuid,                                    -- FK. Leader tài trợ quản lý trưởng nhóm này, nối lại chính sponsor_members. Trống: chung cho mọi leader
  sponsor_record_id    uuid,                                    -- FK. Dòng của trưởng nhóm ở sponsor_records, nơi giữ câu lạc bộ, trần suất, bật tắt
  is_active            boolean not null default true,           -- Leader tài trợ còn làm việc. Trưởng nhóm thì xem ở sponsor_records
  started_on           date,                                    -- Ngày bắt đầu làm
  note                 text not null default '',                -- Ghi chú nội bộ
  invite_password_hash text not null default '',                -- Như employees.invite_password_hash, chỉ dùng cho Leader tài trợ
  activated_at         timestamptz,                             -- Lúc đăng nhập lần đầu bằng mật khẩu trung tâm đưa
  last_login_at        timestamptz,                             -- Lần đăng nhập gần nhất
  created_by           text not null default '',                -- Ai tạo
  created_at           timestamptz not null default now(),      -- Lúc tạo
  updated_by           text not null default '',                -- Ai sửa lần cuối
  updated_at           timestamptz not null default now(),      -- Sửa lần cuối lúc nào
  CHECK ((((role = 'leader'::text) AND (account_id IS NOT NULL) AND (sponsor_record_id IS NULL)) OR ((role = 'group_lead'::text) AND (sponsor_record_id IS NOT NULL)))),
  CHECK ((role = ANY (ARRAY['leader'::text, 'group_lead'::text]))),
  FOREIGN KEY (account_id) REFERENCES accounts(id) ON DELETE RESTRICT,
  FOREIGN KEY (manager_id) REFERENCES sponsor_members(id) ON DELETE SET NULL,
  FOREIGN KEY (sponsor_record_id) REFERENCES sponsor_records(id) ON DELETE CASCADE,
  PRIMARY KEY (id),
  UNIQUE (account_id, role),
  UNIQUE (member_number),
  UNIQUE (sponsor_record_id)
);
create index sponsor_members_manager_id_idx on sponsor_members (manager_id) WHERE (manager_id IS NOT NULL);
create index sponsor_members_role_idx on sponsor_members (role, is_active);

-- Nhóm của trưởng nhóm. Một trưởng nhóm có nhiều nhóm, mỗi nhóm một dòng.
create table sponsor_groups (
  id             uuid not null default gen_random_uuid(), -- PK. Khóa chính
  member_id      uuid not null,                           -- FK. Trưởng nhóm nào phụ trách, một dòng ở sponsor_members
  club_record_id uuid not null,                           -- FK. Câu lạc bộ nào, dòng loại club ở sponsor_records. Một câu lạc bộ có thể có hai trưởng nhóm, mỗi người một dòng
  started_at     timestamptz not null default now(),      -- Phụ trách từ lúc nào
  ended_at       timestamptz,                             -- Phụ trách tới lúc nào. Trống hoặc còn ở phía trước là đang phụ trách
  created_at     timestamptz not null default now(),      -- Lúc tạo dòng
  updated_at     timestamptz not null default now(),      -- Lúc đổi gần nhất
  FOREIGN KEY (club_record_id) REFERENCES sponsor_records(id) ON DELETE CASCADE,
  FOREIGN KEY (member_id) REFERENCES sponsor_members(id) ON DELETE CASCADE,
  PRIMARY KEY (id),
  UNIQUE (member_id, club_record_id)
);
create index sponsor_groups_active_idx on sponsor_groups (member_id, ended_at);
create index sponsor_groups_club_record_id_idx on sponsor_groups (club_record_id);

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
