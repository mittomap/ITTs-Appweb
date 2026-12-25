-- Bài tập trong khóa học và kho đề. Trước đây nằm trong mã nguồn (src/js/data), nay soạn ở trang quản trị và lưu thẳng ở đây.
-- Cột data kiểu json (không phải jsonb) để giữ đúng thứ tự khóa: ghép các mảnh lại phải ra y nguyên nội dung ban đầu. rev = số bản xuất bản (app_content_versions.id) lần đổi gần nhất.

create table app_courses (                        -- khóa (chặng): thông tin, trang giới thiệu, lộ trình
  id         text primary key,
  pos        int not null default 0,
  exam       text not null default '',
  title      text not null default '',
  data       json not null,
  rev        bigint not null,
  by_name    text not null default '',
  updated_at timestamptz not null default now()
);
create table app_lessons (                        -- bài học
  course_id  text not null,
  id         text not null,
  pos        int not null default 0,
  no         text not null default '',
  title      text not null default '',
  data       json not null,                       -- phần còn lại của bài, không gồm các phần
  rev        bigint not null,
  by_name    text not null default '',
  updated_at timestamptz not null default now(),
  primary key (course_id, id)
);
create table app_lesson_parts (                   -- phần trong bài học
  course_id text not null,
  lesson_id text not null,
  pos       int not null,
  name      text not null default '',
  title     text not null default '',
  data      json not null,
  primary key (course_id, lesson_id, pos),
  foreign key (course_id, lesson_id) references app_lessons (course_id, id) on delete cascade
);
create table app_tests (                          -- kho đề: loai = 'de' (luyện tập), 'thi' (thi thử)
  loai       text not null check (loai in ('de', 'thi')),
  id         text not null,
  pos        int not null default 0,
  exam       text not null default '',
  skill      text not null default '',
  course_id  text not null default '',
  title      text not null default '',
  data       json not null,                       -- phần còn lại của đề, chỗ câu hỏi để trống
  rev        bigint not null,
  by_name    text not null default '',
  updated_at timestamptz not null default now(),
  primary key (loai, id)
);
create table app_questions (                      -- câu hỏi, trang học: thuộc một phần của bài học, hoặc một đề
  id        bigint generated always as identity primary key,
  course_id text,
  lesson_id text,
  part      int,
  test_loai text,
  test_id   text,
  duong     text not null default '',              -- chỗ của câu trong đề, vd blocks/0/qs
  pos       int not null,
  kind      text not null default '',
  chu       text not null default '',              -- chữ trong câu, để tìm
  data      json not null,
  foreign key (course_id, lesson_id, part) references app_lesson_parts (course_id, lesson_id, pos) on delete cascade,
  foreign key (test_loai, test_id) references app_tests (loai, id) on delete cascade,
  check ((lesson_id is null) <> (test_id is null))
);
create unique index app_questions_lesson on app_questions (course_id, lesson_id, part, pos) where lesson_id is not null;
create unique index app_questions_test on app_questions (test_loai, test_id, duong, pos) where test_id is not null;

-- Nháp chung của đội soạn bài. u: 'khoa:<khóa>', 'bai:<khóa>:<bài>', 'de:<đề>', 'thi:<đề>', 'tt:...' (thứ tự)
create table app_content_drafts (
  u          text primary key,
  data       json,                                -- trống = xóa mục này khi xuất bản
  v          bigint not null,                     -- tăng mỗi lần lưu, để biết hai người cùng sửa
  by_name    text not null default '',
  updated_at timestamptz not null default now()
);
create sequence app_content_drafts_v;

-- Mỗi lần xuất bản đổi mục nào, trước đó mục ấy ra sao: để dùng lại bản cũ
create table app_content_log (
  id         bigint generated always as identity primary key,
  version_id bigint not null references app_content_versions (id) on delete cascade,
  u          text not null,
  truoc      json,
  sau        json
);
create index app_content_log_version on app_content_log (version_id);
create index app_content_log_u on app_content_log (u, id desc);

-- Lần nhập gần nhất từ file (mã nguồn, công cụ kéo OLMS): để biết mục nào đã sửa tay mà không đè
create table app_content_src (
  u    text primary key,
  bam  text not null,
  file text not null default '',
  moi  boolean not null default false,             -- nguồn có bản mới nhưng mục này đã sửa tay nên giữ
  at   timestamptz not null default now()
);

-- Gói học viên tải: dựng một lần lúc xuất bản, không đổi nữa
create table app_content_packs (
  ten        text not null,
  rev        bigint not null,
  body       text not null,
  created_at timestamptz not null default now(),
  primary key (ten, rev)
);
