-- Phiên bản 17 (28/12/2026): anh chọn phương án 2, đề mỗi kỳ thi một bảng, mỗi kỳ thi một bảng câu hỏi riêng.
--   tests → vstep_tests, aptis_tests, toeic_tests. Câu của đề → vstep_questions, aptis_questions, toeic_questions, mỗi câu một dòng.
--   questions chỉ còn câu, trang học của bài học.
--   Bước này chép nguyên khối mỗi đề vào extra._goc; npm run tach-de (Vercel tự gọi ngay sau) rã ra từng cột. Đề chưa rã thì app vẫn đọc được bình thường.
--   Cột nào lấy từ trường nào của app: next/lib/may-chu/de-thi.ts.
lock table tests, questions in access exclusive mode;
-- Đề ghi kỳ thi lạ (viết thường, sai chữ): viết đúng lại thì theo kỳ thi đó, không thì để ở kho VSTEP như app đang hiện. Nội dung đề không đổi; npm run tach-de in tên các đề này để vào trình soạn chọn lại.
update tests set exam = case when upper(btrim(exam)) in ('VSTEP', 'APTIS', 'TOEIC') then upper(btrim(exam)) else 'VSTEP' end where exam not in ('VSTEP', 'APTIS', 'TOEIC');

create table vstep_tests (
  id uuid primary key default gen_random_uuid(),
  test_type text not null check (test_type in ('de', 'thi')),
  code text not null,
  sort_order int not null default 0,
  course_id uuid references courses(id) on delete set null,
  skill text,
  source text,
  keep_order boolean not null default false,
  test_number int,
  level text,
  title text,
  theme text,
  minutes int,
  description text,
  is_free boolean not null default false,
  practice_parts json,
  conversations json,
  talks json,
  passages json,
  sections json,
  section_order text,
  extra json,
  last_changed_version bigint not null,
  updated_by text not null default '',
  updated_at timestamptz not null default now(),
  constraint vstep_tests_code_key unique (test_type, code)
);
create index vstep_tests_course_id_idx on vstep_tests (course_id);
create table vstep_questions (
  id uuid primary key default gen_random_uuid(),
  test_id uuid not null references vstep_tests(id) on delete cascade,
  skill text not null default '',
  part_number int not null,
  group_number int not null default 0,
  sort_order int not null,
  question_type text not null default '',
  prompt text,
  options json,
  answer int,
  explanation text,
  audio text,
  script text,
  paragraph_number int,
  evidence text,
  preparation_seconds int,
  speaking_seconds int,
  sample_answer text,
  checklist json,
  part_title text,
  mind_map json,
  task_name text,
  minimum_words int,
  task_minutes int,
  search_text text not null default '',
  extra json,
  constraint vstep_questions_order_key unique (test_id, skill, part_number, group_number, sort_order)
);
insert into vstep_tests (id, test_type, code, sort_order, course_id, skill, title, extra, last_changed_version, updated_by, updated_at)
  select id, test_type, code, sort_order, course_id, nullif(skill, ''), title, json_build_object('_goc', data), last_changed_version, updated_by, updated_at from tests where exam = 'VSTEP';
insert into vstep_questions (test_id, part_number, sort_order, question_type, search_text, extra)
  select q.test_id, 0, row_number() over (partition by q.test_id order by q.block_path, q.sort_order) - 1, q.question_type, q.search_text, json_build_object('_goc', json_build_object('duong', q.block_path, 'data', q.data))
  from questions q join tests t on t.id = q.test_id where t.exam = 'VSTEP';

create table aptis_tests (
  id uuid primary key default gen_random_uuid(),
  test_type text not null check (test_type in ('de', 'thi')),
  code text not null,
  sort_order int not null default 0,
  course_id uuid references courses(id) on delete set null,
  skill text,
  source text,
  keep_order boolean not null default false,
  test_number int,
  level text,
  title text,
  theme text,
  minutes int,
  description text,
  is_free boolean not null default false,
  practice_parts json,
  grammar_vocabulary json,
  reading json,
  listening json,
  writing json,
  speaking json,
  section_order text,
  extra json,
  last_changed_version bigint not null,
  updated_by text not null default '',
  updated_at timestamptz not null default now(),
  constraint aptis_tests_code_key unique (test_type, code)
);
create index aptis_tests_course_id_idx on aptis_tests (course_id);
create table aptis_questions (
  id uuid primary key default gen_random_uuid(),
  test_id uuid not null references aptis_tests(id) on delete cascade,
  skill text not null default '',
  part_number int not null,
  group_number int not null default 0,
  sort_order int not null,
  question_type text not null default '',
  title text,
  prompt text,
  options json,
  answer int,
  explanation text,
  audio text,
  script text,
  paragraph_number int,
  evidence text,
  preparation_seconds int,
  speaking_seconds int,
  sample_answer text,
  checklist json,
  first_sentence text,
  items json,
  situation text,
  answer_boxes json,
  pictures json,
  search_text text not null default '',
  extra json,
  constraint aptis_questions_order_key unique (test_id, skill, part_number, group_number, sort_order)
);
insert into aptis_tests (id, test_type, code, sort_order, course_id, skill, title, extra, last_changed_version, updated_by, updated_at)
  select id, test_type, code, sort_order, course_id, nullif(skill, ''), title, json_build_object('_goc', data), last_changed_version, updated_by, updated_at from tests where exam = 'APTIS';
insert into aptis_questions (test_id, part_number, sort_order, question_type, search_text, extra)
  select q.test_id, 0, row_number() over (partition by q.test_id order by q.block_path, q.sort_order) - 1, q.question_type, q.search_text, json_build_object('_goc', json_build_object('duong', q.block_path, 'data', q.data))
  from questions q join tests t on t.id = q.test_id where t.exam = 'APTIS';

create table toeic_tests (
  id uuid primary key default gen_random_uuid(),
  test_type text not null check (test_type in ('de', 'thi')),
  code text not null,
  sort_order int not null default 0,
  course_id uuid references courses(id) on delete set null,
  skill text,
  source text,
  keep_order boolean not null default false,
  test_number int,
  level text,
  title text,
  theme text,
  minutes int,
  description text,
  is_free boolean not null default false,
  practice_parts json,
  is_scaled boolean not null default false,
  listening json,
  reading json,
  section_order text,
  extra json,
  last_changed_version bigint not null,
  updated_by text not null default '',
  updated_at timestamptz not null default now(),
  constraint toeic_tests_code_key unique (test_type, code)
);
create index toeic_tests_course_id_idx on toeic_tests (course_id);
create table toeic_questions (
  id uuid primary key default gen_random_uuid(),
  test_id uuid not null references toeic_tests(id) on delete cascade,
  skill text not null default '',
  part_number int not null,
  group_number int not null default 0,
  sort_order int not null,
  question_type text not null default '',
  prompt text,
  options json,
  answer int,
  explanation text,
  audio text,
  script text,
  paragraph_number int,
  picture text,
  focus text,
  insert_position int,
  search_text text not null default '',
  extra json,
  constraint toeic_questions_order_key unique (test_id, skill, part_number, group_number, sort_order)
);
insert into toeic_tests (id, test_type, code, sort_order, course_id, skill, title, extra, last_changed_version, updated_by, updated_at)
  select id, test_type, code, sort_order, course_id, nullif(skill, ''), title, json_build_object('_goc', data), last_changed_version, updated_by, updated_at from tests where exam = 'TOEIC';
insert into toeic_questions (test_id, part_number, sort_order, question_type, search_text, extra)
  select q.test_id, 0, row_number() over (partition by q.test_id order by q.block_path, q.sort_order) - 1, q.question_type, q.search_text, json_build_object('_goc', json_build_object('duong', q.block_path, 'data', q.data))
  from questions q join tests t on t.id = q.test_id where t.exam = 'TOEIC';

delete from questions where test_id is not null;
alter table questions drop column test_id, drop column block_path, alter column lesson_id set not null, alter column part_index set not null;
drop index if exists questions_lesson_order_key;
create unique index questions_lesson_order_key on questions (lesson_id, part_index, sort_order);
drop table tests;

comment on table vstep_tests is 'Đề VSTEP: Luyện tập và Thi thử. Mỗi dòng là một đề, kèm đoạn nghe, bài đọc dùng chung';
comment on column vstep_tests.id is 'Khóa chính, uuid máy chủ tự sinh';
comment on column vstep_tests.test_type is 'de là đề Luyện tập, thi là đề Thi thử';
comment on column vstep_tests.code is 'Mã đề, không trùng trong mỗi loại. Máy chủ giữ cho mã không trùng cả giữa ba kỳ thi';
comment on column vstep_tests.sort_order is 'Thứ tự hiện trên app, tính chung cả ba kỳ thi';
comment on column vstep_tests.course_id is 'Khóa mà đề đi kèm. Xóa khóa thì đề còn, ô này trống';
comment on column vstep_tests.skill is 'Chỉ đề Luyện tập: reading, listening, writing, speaking, core, mixed (Tổng hợp nhiều phần)';
comment on column vstep_tests.source is 'Nguồn đề: olms là lấy từ OLMS';
comment on column vstep_tests.keep_order is 'Giữ nguyên thứ tự phương án, app không trộn';
comment on column vstep_tests.test_number is 'Đề số mấy';
comment on column vstep_tests.level is 'Mức của đề: A2, B1, 450...';
comment on column vstep_tests.title is 'Tên đề';
comment on column vstep_tests.theme is 'Chủ đề của đề';
comment on column vstep_tests.minutes is 'Số phút làm cả đề. Đề Thi thử thì số phút nằm ở từng kỹ năng';
comment on column vstep_tests.description is 'Mô tả ngắn hiện trên thẻ đề';
comment on column vstep_tests.is_free is 'Khách chưa mua làm thử được';
comment on column vstep_tests.practice_parts is 'Chỉ đề Luyện tập: các phần của đề, kèm bài đọc của phần. qs là số câu';
comment on column vstep_tests.conversations is 'Nghe Part 2: tên, file nghe, lời của từng hội thoại. qs là số câu';
comment on column vstep_tests.talks is 'Nghe Part 3: tên, file nghe, lời của từng bài nói. qs là số câu';
comment on column vstep_tests.passages is 'Đọc: tên, các đoạn của từng bài đọc. qs là số câu';
comment on column vstep_tests.sections is 'Chỉ đề A2 soạn trong admin: từng kỹ năng và các part. Đề B1 đến C1 để trống';
comment on column vstep_tests.section_order is 'Thứ tự kỹ năng trong đề Thi thử, vd reading,listening,writing,speaking';
comment on column vstep_tests.extra is 'Trường chưa có cột riêng. Bình thường để trống';
comment on column vstep_tests.last_changed_version is 'Số bản xuất bản gần nhất đã đổi đề này (content_versions.version_number)';
comment on column vstep_tests.updated_by is 'Ai sửa gần nhất, tên gõ tay. nguon là nhập từ file, chưa ai sửa trong admin';
comment on column vstep_tests.updated_at is 'Lúc sửa gần nhất';
comment on table vstep_questions is 'Câu của đề VSTEP, mỗi câu một dòng';
comment on column vstep_questions.id is 'Khóa chính, uuid máy chủ tự sinh. Đổi mỗi lần xuất bản đề';
comment on column vstep_questions.test_id is 'Câu của đề nào. Xóa đề thì câu xóa theo';
comment on column vstep_questions.skill is 'Kỹ năng: listening, reading, writing, speaking, core';
comment on column vstep_questions.part_number is 'Part mấy, đếm từ 1';
comment on column vstep_questions.group_number is 'Nhóm mấy trong part (hội thoại, bài nói, bộ câu), đếm từ 1. 0 là câu không theo nhóm';
comment on column vstep_questions.sort_order is 'Thứ tự câu trong nhóm, đếm từ 0. Không theo nhóm thì là thứ tự trong part';
comment on column vstep_questions.question_type is 'Dạng câu: mc trắc nghiệm, speak nói, write viết, cloze điền chỗ trống, seq sắp xếp, lm ghép, mw nhiều ô viết, pic tả tranh';
comment on column vstep_questions.prompt is 'Câu hỏi, lời đề';
comment on column vstep_questions.options is 'Các phương án. Nói Part 2: các lựa chọn để bàn';
comment on column vstep_questions.answer is 'Đáp án đúng, đếm từ 0';
comment on column vstep_questions.explanation is 'Giải thích đáp án';
comment on column vstep_questions.audio is 'File nghe của câu Part 1. Part 2, 3 nằm ở conversations, talks của đề';
comment on column vstep_questions.script is 'Lời của đoạn nghe riêng';
comment on column vstep_questions.paragraph_number is 'Câu hỏi về đoạn mấy của bài đọc, đếm từ 0';
comment on column vstep_questions.evidence is 'Câu trong bài làm chứng cho đáp án';
comment on column vstep_questions.preparation_seconds is 'Nói: số giây chuẩn bị';
comment on column vstep_questions.speaking_seconds is 'Nói: số giây được nói';
comment on column vstep_questions.sample_answer is 'Bài mẫu Viết, Nói';
comment on column vstep_questions.checklist is 'Các ý để học viên tự kiểm bài Viết, Nói';
comment on column vstep_questions.part_title is 'Nói: tên phần thi';
comment on column vstep_questions.mind_map is 'Nói Part 3: các ý gợi ý quanh chủ đề';
comment on column vstep_questions.task_name is 'Viết: Task 1, Task 2';
comment on column vstep_questions.minimum_words is 'Viết: số từ ít nhất';
comment on column vstep_questions.task_minutes is 'Viết: số phút cho bài này';
comment on column vstep_questions.search_text is 'Chữ gom từ câu, chỉ để tìm kiếm. Câu đầu nhóm gom thêm chữ của bài đọc, đoạn nghe chung';
comment on column vstep_questions.extra is 'Trường chưa có cột riêng. Bình thường để trống';
comment on table aptis_tests is 'Đề APTIS: Luyện tập và Thi thử. Mỗi kỹ năng một cột';
comment on column aptis_tests.id is 'Khóa chính, uuid máy chủ tự sinh';
comment on column aptis_tests.test_type is 'de là đề Luyện tập, thi là đề Thi thử';
comment on column aptis_tests.code is 'Mã đề, không trùng trong mỗi loại. Máy chủ giữ cho mã không trùng cả giữa ba kỳ thi';
comment on column aptis_tests.sort_order is 'Thứ tự hiện trên app, tính chung cả ba kỳ thi';
comment on column aptis_tests.course_id is 'Khóa mà đề đi kèm. Xóa khóa thì đề còn, ô này trống';
comment on column aptis_tests.skill is 'Chỉ đề Luyện tập: reading, listening, writing, speaking, core, mixed (Tổng hợp nhiều phần)';
comment on column aptis_tests.source is 'Nguồn đề: olms là lấy từ OLMS';
comment on column aptis_tests.keep_order is 'Giữ nguyên thứ tự phương án, app không trộn';
comment on column aptis_tests.test_number is 'Đề số mấy';
comment on column aptis_tests.level is 'Mức của đề: A2, B1, 450...';
comment on column aptis_tests.title is 'Tên đề';
comment on column aptis_tests.theme is 'Chủ đề của đề';
comment on column aptis_tests.minutes is 'Số phút làm cả đề. Đề Thi thử thì số phút nằm ở từng kỹ năng';
comment on column aptis_tests.description is 'Mô tả ngắn hiện trên thẻ đề';
comment on column aptis_tests.is_free is 'Khách chưa mua làm thử được';
comment on column aptis_tests.practice_parts is 'Chỉ đề Luyện tập: các phần của đề, kèm bài đọc của phần. qs là số câu';
comment on column aptis_tests.grammar_vocabulary is 'Core, Ngữ pháp và Từ vựng: số phút, các part';
comment on column aptis_tests.reading is 'Đọc: số phút, các part kèm lời dặn, bài đọc';
comment on column aptis_tests.listening is 'Nghe: số phút, số lần nghe, các part kèm lời dặn, đoạn nghe chung nhiều câu';
comment on column aptis_tests.writing is 'Viết: số phút, các part kèm lời dặn';
comment on column aptis_tests.speaking is 'Nói: số phút, các part kèm lời dặn';
comment on column aptis_tests.section_order is 'Thứ tự kỹ năng trong đề Thi thử, vd reading,listening,writing,speaking';
comment on column aptis_tests.extra is 'Trường chưa có cột riêng. Bình thường để trống';
comment on column aptis_tests.last_changed_version is 'Số bản xuất bản gần nhất đã đổi đề này (content_versions.version_number)';
comment on column aptis_tests.updated_by is 'Ai sửa gần nhất, tên gõ tay. nguon là nhập từ file, chưa ai sửa trong admin';
comment on column aptis_tests.updated_at is 'Lúc sửa gần nhất';
comment on table aptis_questions is 'Câu của đề APTIS, mỗi câu một dòng';
comment on column aptis_questions.id is 'Khóa chính, uuid máy chủ tự sinh. Đổi mỗi lần xuất bản đề';
comment on column aptis_questions.test_id is 'Câu của đề nào. Xóa đề thì câu xóa theo';
comment on column aptis_questions.skill is 'Kỹ năng: listening, reading, writing, speaking, core';
comment on column aptis_questions.part_number is 'Part mấy, đếm từ 1. Nghe Part 4 có hai bài nói nên tính là 4 và 5';
comment on column aptis_questions.group_number is 'Nhóm mấy trong part (hội thoại, bài nói, bộ câu), đếm từ 1. 0 là câu không theo nhóm';
comment on column aptis_questions.sort_order is 'Thứ tự câu trong nhóm, đếm từ 0. Không theo nhóm thì là thứ tự trong part';
comment on column aptis_questions.question_type is 'Dạng câu: mc trắc nghiệm, speak nói, write viết, cloze điền chỗ trống, seq sắp xếp, lm ghép, mw nhiều ô viết, pic tả tranh';
comment on column aptis_questions.title is 'Tả tranh: tên câu, vd Question 1';
comment on column aptis_questions.prompt is 'Câu hỏi, lời đề';
comment on column aptis_questions.options is 'Các phương án. Câu ghép: danh sách để chọn';
comment on column aptis_questions.answer is 'Đáp án đúng, đếm từ 0';
comment on column aptis_questions.explanation is 'Giải thích đáp án';
comment on column aptis_questions.audio is 'File nghe riêng của câu. Đoạn nghe chung nhiều câu thì nằm ở bảng đề';
comment on column aptis_questions.script is 'Lời của đoạn nghe riêng';
comment on column aptis_questions.paragraph_number is 'Câu hỏi về đoạn mấy của bài đọc, đếm từ 0';
comment on column aptis_questions.evidence is 'Câu trong bài làm chứng cho đáp án';
comment on column aptis_questions.preparation_seconds is 'Nói: số giây chuẩn bị';
comment on column aptis_questions.speaking_seconds is 'Nói: số giây được nói';
comment on column aptis_questions.sample_answer is 'Bài mẫu Viết, Nói';
comment on column aptis_questions.checklist is 'Các ý để học viên tự kiểm bài Viết, Nói';
comment on column aptis_questions.first_sentence is 'Sắp xếp câu: câu đầu cho sẵn';
comment on column aptis_questions.items is 'Sắp xếp: các câu đúng thứ tự. Ghép: từng ý và số của lựa chọn đúng';
comment on column aptis_questions.situation is 'Viết: tình huống, email nhận được';
comment on column aptis_questions.answer_boxes is 'Viết: từng ô trả lời, gồm lời hỏi, số từ, bài mẫu';
comment on column aptis_questions.pictures is 'Nói: các ảnh của câu';
comment on column aptis_questions.search_text is 'Chữ gom từ câu, chỉ để tìm kiếm. Câu đầu nhóm gom thêm chữ của bài đọc, đoạn nghe chung';
comment on column aptis_questions.extra is 'Trường chưa có cột riêng. Bình thường để trống';
comment on table toeic_tests is 'Đề TOEIC: Luyện tập và Thi thử, hai kỹ năng Nghe, Đọc';
comment on column toeic_tests.id is 'Khóa chính, uuid máy chủ tự sinh';
comment on column toeic_tests.test_type is 'de là đề Luyện tập, thi là đề Thi thử';
comment on column toeic_tests.code is 'Mã đề, không trùng trong mỗi loại. Máy chủ giữ cho mã không trùng cả giữa ba kỳ thi';
comment on column toeic_tests.sort_order is 'Thứ tự hiện trên app, tính chung cả ba kỳ thi';
comment on column toeic_tests.course_id is 'Khóa mà đề đi kèm. Xóa khóa thì đề còn, ô này trống';
comment on column toeic_tests.skill is 'Chỉ đề Luyện tập: reading, listening, writing, speaking, core, mixed (Tổng hợp nhiều phần)';
comment on column toeic_tests.source is 'Nguồn đề: olms là lấy từ OLMS';
comment on column toeic_tests.keep_order is 'Giữ nguyên thứ tự phương án, app không trộn';
comment on column toeic_tests.test_number is 'Đề số mấy';
comment on column toeic_tests.level is 'Mức của đề: A2, B1, 450...';
comment on column toeic_tests.title is 'Tên đề';
comment on column toeic_tests.theme is 'Chủ đề của đề';
comment on column toeic_tests.minutes is 'Số phút làm cả đề. Đề Thi thử thì số phút nằm ở từng kỹ năng';
comment on column toeic_tests.description is 'Mô tả ngắn hiện trên thẻ đề';
comment on column toeic_tests.is_free is 'Khách chưa mua làm thử được';
comment on column toeic_tests.practice_parts is 'Chỉ đề Luyện tập: các phần của đề, kèm bài đọc của phần. qs là số câu';
comment on column toeic_tests.is_scaled is 'Điểm quy theo thang TOEIC';
comment on column toeic_tests.listening is 'Nghe: số phút, số lần nghe, các part kèm lời dặn, đoạn nghe chung nhiều câu';
comment on column toeic_tests.reading is 'Đọc: số phút, các part kèm lời dặn, bài đọc';
comment on column toeic_tests.section_order is 'Thứ tự kỹ năng trong đề Thi thử, vd reading,listening,writing,speaking';
comment on column toeic_tests.extra is 'Trường chưa có cột riêng. Bình thường để trống';
comment on column toeic_tests.last_changed_version is 'Số bản xuất bản gần nhất đã đổi đề này (content_versions.version_number)';
comment on column toeic_tests.updated_by is 'Ai sửa gần nhất, tên gõ tay. nguon là nhập từ file, chưa ai sửa trong admin';
comment on column toeic_tests.updated_at is 'Lúc sửa gần nhất';
comment on table toeic_questions is 'Câu của đề TOEIC, mỗi câu một dòng';
comment on column toeic_questions.id is 'Khóa chính, uuid máy chủ tự sinh. Đổi mỗi lần xuất bản đề';
comment on column toeic_questions.test_id is 'Câu của đề nào. Xóa đề thì câu xóa theo';
comment on column toeic_questions.skill is 'Kỹ năng: listening, reading, writing, speaking, core';
comment on column toeic_questions.part_number is 'Phần mấy của kỹ năng, đếm từ 1. Đọc: 1, 2, 3 là Part 5, 6, 7';
comment on column toeic_questions.group_number is 'Nhóm mấy trong part (hội thoại, bài nói, bộ câu), đếm từ 1. 0 là câu không theo nhóm';
comment on column toeic_questions.sort_order is 'Thứ tự câu trong nhóm, đếm từ 0. Không theo nhóm thì là thứ tự trong part';
comment on column toeic_questions.question_type is 'Dạng câu: mc trắc nghiệm';
comment on column toeic_questions.prompt is 'Câu hỏi, lời đề';
comment on column toeic_questions.options is 'Các phương án';
comment on column toeic_questions.answer is 'Đáp án đúng, đếm từ 0';
comment on column toeic_questions.explanation is 'Giải thích đáp án';
comment on column toeic_questions.audio is 'File nghe riêng của câu (Part 1, 2). Part 3, 4 nằm ở listening của đề';
comment on column toeic_questions.script is 'Lời của đoạn nghe riêng';
comment on column toeic_questions.paragraph_number is 'Câu hỏi về đoạn mấy của bài đọc, đếm từ 0';
comment on column toeic_questions.picture is 'Tranh của câu (Part 1)';
comment on column toeic_questions.focus is 'Đề Luyện tập: dạng câu để thống kê, vd ann, conv, detail';
comment on column toeic_questions.insert_position is 'Đọc Part 6, 7: chỗ chèn câu trong văn bản';
comment on column toeic_questions.search_text is 'Chữ gom từ câu, chỉ để tìm kiếm. Câu đầu nhóm gom thêm chữ của bài đọc, đoạn nghe chung';
comment on column toeic_questions.extra is 'Trường chưa có cột riêng. Bình thường để trống';
comment on table questions is 'Câu hỏi, trang học của bài học. Câu của đề nằm ở vstep_questions, aptis_questions, toeic_questions';
comment on column questions.lesson_id is 'Câu của bài học nào';
comment on column questions.part_index is 'Phần thứ mấy của bài, đếm từ 0';
comment on column questions.sort_order is 'Thứ tự trong phần';
comment on column questions.question_type is 'Dạng câu: mc, dd, match...';
