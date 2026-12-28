-- Phiên bản 8: mọi khóa chính id là uuid, khóa ngoại đổi theo (anh yêu cầu 28/12/2026).
-- Mã chữ cũ (mã khóa, bài, đề, mã đơn, mã app tự đặt...) giữ nguyên ở cột code, không trùng: link, tiến độ học, mã đơn trong nội dung chuyển khoản không đổi.
-- Số tăng dần cần để xếp trước sau (bản xuất bản, lịch sử sửa) giữ ở cột so.
-- Bản app trước đó không đọc được cấu trúc này: lúc triển khai, máy chủ báo lỗi từ lúc nâng cấp tới khi bản mới lên (không ghi sai). Vì vậy vercel-build dựng xong mới nâng cấp.

lock table app_accounts, app_profiles, app_account_grants, app_orders, app_exam_regs, app_homework, app_homework_images, app_assist_misses, app_reports,
  app_mentor_entries, app_mentor_asks, app_mentor_credits, app_mentor_issues, app_content_versions, app_content_log, app_courses, app_lessons, app_lesson_parts, app_tests, app_questions in access exclusive mode;

-- 1. Bảng có mã chữ làm khóa: id thành code, thêm id uuid
alter table app_homework_images drop constraint app_homework_images_homework_id_fkey;
alter table app_lessons drop constraint app_lessons_khoa;
do $$ declare t text; begin
  foreach t in array array['app_account_grants', 'app_orders', 'app_exam_regs', 'app_homework', 'app_assist_misses', 'app_reports', 'app_mentor_entries', 'app_mentor_asks', 'app_mentor_credits', 'app_mentor_issues', 'app_courses'] loop
    execute format('alter table %I rename column id to code', t);
    execute format('alter table %I drop constraint %I', t, t || '_pkey');
    execute format('alter table %I add column id uuid primary key default gen_random_uuid()', t);
    execute format('alter table %I add constraint %I unique (code)', t, t || '_code');
  end loop;
end $$;

-- 2. Tài khoản, hồ sơ, lần cấp
alter table app_accounts drop constraint app_accounts_ho_so;
alter table app_profiles drop constraint app_profiles_tai_khoan;
alter table app_account_grants drop constraint app_account_grants_account_id_fkey;
alter table app_accounts drop constraint app_accounts_pkey;
alter table app_accounts rename column id to id_cu;
alter table app_accounts add column id uuid primary key default gen_random_uuid();
alter table app_profiles drop constraint app_profiles_pkey;
alter table app_profiles rename column id to id_cu;
alter table app_profiles add column id uuid;
update app_profiles p set id = a.id from app_accounts a where a.id_cu = p.id_cu;
alter table app_profiles drop column id_cu;
alter table app_profiles add primary key (id);
drop index app_account_grants_account;
drop index app_account_grants_cho;
alter table app_account_grants rename column account_id to id_cu;
alter table app_account_grants add column account_id uuid;
update app_account_grants g set account_id = a.id from app_accounts a where a.id_cu = g.id_cu;
alter table app_account_grants drop column id_cu;
create index app_account_grants_account on app_account_grants (account_id);
create index app_account_grants_pending on app_account_grants (phone) where account_id is null;
alter table app_accounts drop column id_cu;
alter table app_profiles add constraint app_profiles_account_fkey foreign key (id) references app_accounts (id) on delete cascade;
alter table app_accounts add constraint app_accounts_profile_fkey foreign key (id) references app_profiles (id) deferrable initially deferred;
alter table app_account_grants add constraint app_account_grants_account_fkey foreign key (account_id) references app_accounts (id) on delete cascade;

-- 3. Ảnh bài nộp; buổi cộng bù nối thật với lượt gặp (trước là mã chữ, để trống được)
alter table app_homework_images drop constraint app_homework_images_pkey;
alter table app_homework_images rename column homework_id to ma_cu;
alter table app_homework_images add column homework_id uuid;
update app_homework_images i set homework_id = h.id from app_homework h where h.code = i.ma_cu;
alter table app_homework_images drop column ma_cu;
alter table app_homework_images add primary key (homework_id, n);
alter table app_homework_images add constraint app_homework_images_homework_fkey foreign key (homework_id) references app_homework (id) on delete cascade;
alter table app_mentor_credits add column entry_id uuid;
update app_mentor_credits c set entry_id = e.id from app_mentor_entries e where e.code = c.entry;
alter table app_mentor_credits drop column entry; -- mã cũ còn nguyên trong data
alter table app_mentor_credits add constraint app_mentor_credits_entry_fkey foreign key (entry_id) references app_mentor_entries (id) on delete set null;
create index app_mentor_credits_entry on app_mentor_credits (entry_id);

-- 4. Các bản xuất bản và lịch sử sửa. Cột rev ở các bảng khác là số bản (so), không phải khóa ngoại: bản cũ quá 50 lần thì bỏ mà số vẫn giữ
alter table app_content_log drop constraint app_content_log_version_id_fkey;
alter table app_content_versions drop constraint app_content_versions_pkey;
alter table app_content_versions rename column id to so;
alter table app_content_versions add column id uuid primary key default gen_random_uuid();
alter table app_content_versions add constraint app_content_versions_so unique (so);
drop index app_content_log_version;
drop index app_content_log_u;
alter table app_content_log drop constraint app_content_log_pkey;
alter table app_content_log rename column id to so;
alter table app_content_log add column id uuid primary key default gen_random_uuid();
alter table app_content_log add constraint app_content_log_so unique (so);
alter table app_content_log rename column version_id to so_ban;
alter table app_content_log add column version_id uuid;
update app_content_log g set version_id = v.id from app_content_versions v where v.so = g.so_ban;
alter table app_content_log alter column version_id set not null;
alter table app_content_log drop column so_ban;
alter table app_content_log add constraint app_content_log_version_fkey foreign key (version_id) references app_content_versions (id) on delete cascade;
create index app_content_log_version on app_content_log (version_id);
create index app_content_log_u on app_content_log (u, so desc);

-- 5. Bài học, đề, phần, câu hỏi
alter table app_questions drop constraint app_questions_course_id_lesson_id_part_fkey;
alter table app_questions drop constraint app_questions_test_loai_test_id_fkey;
alter table app_questions drop constraint app_questions_check;
drop index app_questions_lesson;
drop index app_questions_test;
alter table app_lesson_parts drop constraint app_lesson_parts_course_id_lesson_id_fkey;
alter table app_lesson_parts drop constraint app_lesson_parts_pkey;
alter table app_lessons drop constraint app_lessons_pkey;
alter table app_tests drop constraint app_tests_pkey;

alter table app_lessons rename column id to code;
alter table app_lessons rename column course_id to khoa_cu;
alter table app_lessons add column id uuid primary key default gen_random_uuid();
alter table app_lessons add column course_id uuid;
update app_lessons l set course_id = k.id from app_courses k where k.code = l.khoa_cu;
alter table app_lessons alter column course_id set not null;

alter table app_lesson_parts rename column lesson_id to bai_cu;
alter table app_lesson_parts add column lesson_id uuid;
update app_lesson_parts p set lesson_id = l.id from app_lessons l where l.khoa_cu = p.course_id and l.code = p.bai_cu;

alter table app_tests rename column id to code;
alter table app_tests rename column course_id to khoa_cu;
alter table app_tests add column id uuid primary key default gen_random_uuid();
alter table app_tests add column course_id uuid;
update app_tests t set course_id = k.id from app_courses k where k.code = t.khoa_cu;

alter table app_questions rename column lesson_id to bai_cu;
alter table app_questions rename column test_id to de_cu;
alter table app_questions drop column id;
alter table app_questions add column id uuid primary key default gen_random_uuid();
alter table app_questions add column lesson_id uuid;
alter table app_questions add column test_id uuid;
update app_questions q set lesson_id = l.id from app_lessons l where l.khoa_cu = q.course_id and l.code = q.bai_cu;
update app_questions q set test_id = t.id from app_tests t where t.loai = q.test_loai and t.code = q.de_cu;

alter table app_questions drop column course_id, drop column bai_cu, drop column test_loai, drop column de_cu;
alter table app_lesson_parts drop column course_id, drop column bai_cu;
alter table app_lessons drop column khoa_cu;
alter table app_tests drop column khoa_cu;

alter table app_lessons add constraint app_lessons_code unique (course_id, code);
alter table app_lessons add constraint app_lessons_course_fkey foreign key (course_id) references app_courses (id) on delete cascade deferrable initially deferred;
alter table app_tests add constraint app_tests_code unique (loai, code);
alter table app_tests add constraint app_tests_course_fkey foreign key (course_id) references app_courses (id) on delete set null;
create index app_tests_course on app_tests (course_id);
alter table app_lesson_parts add primary key (lesson_id, pos);
alter table app_lesson_parts add constraint app_lesson_parts_lesson_fkey foreign key (lesson_id) references app_lessons (id) on delete cascade;
alter table app_questions add constraint app_questions_part_fkey foreign key (lesson_id, part) references app_lesson_parts (lesson_id, pos) on delete cascade;
alter table app_questions add constraint app_questions_test_fkey foreign key (test_id) references app_tests (id) on delete cascade;
alter table app_questions add constraint app_questions_one_parent_check check ((lesson_id is null) <> (test_id is null) and (lesson_id is null) = (part is null));
create unique index app_questions_lesson on app_questions (lesson_id, part, pos) where lesson_id is not null;
create unique index app_questions_test on app_questions (test_id, duong, pos) where test_id is not null;
