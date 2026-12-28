-- Phiên bản 9: tên bảng, tên cột (anh yêu cầu 28/12/2026). Bỏ tiền tố app_, mỗi cột một tên tiếng Anh nói đúng nghĩa, cùng nghĩa thì cùng tên ở mọi bảng, không dùng từ khóa dành riêng của PostgreSQL.
-- Chỉ đổi tên và thêm lời chú thích: không dòng dữ liệu nào thay đổi. Mã chữ, trường bên trong cột data giữ nguyên.
-- Quy ước từ đây: mã chữ là code, số thứ tự là sort_order, lúc tạo là created_at, lúc sửa là updated_at, cột tận cùng _by là tên người gõ tay.
-- Thêm bảng, thêm cột thì viết kèm comment on như ở mục 3. Cả cấu trúc hiện tại kèm chú thích: docs/so-do-database/cau-truc.sql.

-- 1. Tên bảng, tên cột
-- Kho bài học và kho đề
alter table app_courses rename to courses;
alter table courses rename column pos to sort_order;
alter table courses rename column rev to last_changed_version;
alter table courses rename column by_name to updated_by;
alter table app_lessons rename to lessons;
alter table lessons rename column pos to sort_order;
alter table lessons rename column no to lesson_number;
alter table lessons rename column rev to last_changed_version;
alter table lessons rename column by_name to updated_by;
alter table app_lesson_parts rename to lesson_parts;
alter table lesson_parts rename column pos to part_index;
alter table app_questions rename to questions;
alter table questions rename column part to part_index;
alter table questions rename column duong to block_path;
alter table questions rename column pos to sort_order;
alter table questions rename column kind to question_type;
alter table questions rename column chu to search_text;
alter table app_tests rename to tests;
alter table tests rename column loai to test_type;
alter table tests rename column pos to sort_order;
alter table tests rename column rev to last_changed_version;
alter table tests rename column by_name to updated_by;
alter table app_lessons_mo_coi rename to orphan_lessons;
alter table orphan_lessons rename column course_id to course_code;
alter table orphan_lessons rename column id to code;
alter table orphan_lessons rename column pos to sort_order;
alter table orphan_lessons rename column no to lesson_number;
alter table orphan_lessons rename column rev to last_changed_version;
alter table orphan_lessons rename column by_name to updated_by;
alter table orphan_lessons rename column luc to moved_at;

-- Soạn và xuất bản
alter table app_content_versions rename to content_versions;
alter table content_versions rename column so to version_number;
alter table content_versions rename column by_name to published_by;
alter table content_versions rename column created_at to published_at;
alter table app_content_log rename to content_changes;
alter table content_changes rename column so to change_number;
alter table content_changes rename column u to item_key;
alter table content_changes rename column truoc to data_before;
alter table content_changes rename column sau to data_after;
alter table app_content_drafts rename to content_drafts;
alter table content_drafts rename column u to item_key;
alter table content_drafts rename column v to revision;
alter table content_drafts rename column by_name to updated_by;
alter table app_content_packs rename to content_packs;
alter table content_packs rename column ten to name;
alter table content_packs rename column rev to version_number;
alter table content_packs rename column body to content;
alter table app_content_src rename to content_sources;
alter table content_sources rename column u to item_key;
alter table content_sources rename column bam to content_hash;
alter table content_sources rename column file to source_file;
alter table content_sources rename column moi to has_newer_source;
alter table content_sources rename column at to imported_at;

-- Học viên và mua khóa
alter table app_accounts rename to accounts;
alter table accounts rename column phone to login_phone;
alter table accounts rename column pass_hash to password_hash;
alter table accounts rename column temp_hash to temp_password_hash;
alter table accounts rename column temp_at to temp_password_issued_at;
alter table accounts rename column temp_used_at to temp_password_used_at;
alter table accounts rename column devices to device_codes;
alter table accounts rename column owned to owned_courses_text;
alter table accounts rename column rev to revision;
alter table app_profiles rename to profiles;
alter table profiles rename column name to registered_name;
alter table profiles rename column call_name to display_name;
alter table app_account_grants rename to account_grants;
alter table account_grants rename column phone to login_phone;
alter table account_grants rename column by_name to granted_by;
alter table account_grants rename column created_at to granted_at;
alter table app_orders rename to orders;
alter table orders rename column total to total_amount;
alter table orders rename column ref to transfer_note;
alter table orders rename column name to buyer_name;
alter table orders rename column phone to buyer_phone;
alter table orders rename column email to buyer_email;
alter table orders rename column what to item_summary;
alter table orders rename column got to received_amount;
alter table orders rename column why to cancel_reason;
alter table orders rename column refunded to refunded_amount;
alter table orders rename column refund_by to refunded_by;
alter table orders rename column done_by to processed_by;
alter table orders rename column said_at to payment_reported_at;
alter table orders rename column lack_at to underpaid_at;
alter table orders rename column done_at to processed_at;
alter table orders rename column refund_at to refunded_at;

-- Đăng ký thi và bài nộp
alter table app_exam_regs rename to exam_registrations;
alter table exam_registrations rename column owner to learner_key;
alter table exam_registrations rename column id_no_enc to id_number_encrypted;
alter table app_homework rename to homework;
alter table homework rename column kind to entry_type;
alter table homework rename column owner to learner_key;
alter table homework rename column created_at to last_submitted_at;
alter table app_homework_images rename to homework_images;
alter table homework_images rename column n to sort_order;
alter table homework_images rename column img to image;

-- Hỏi Mentor
alter table app_mentor_entries rename to mentor_sessions;
alter table mentor_sessions rename column day to session_date;
alter table mentor_sessions rename column owner to learner_key;
alter table mentor_sessions rename column room to room_code;
alter table mentor_sessions rename column at to created_at;
alter table app_mentor_asks rename to mentor_questions;
alter table mentor_questions rename column owner to learner_key;
alter table mentor_questions rename column at to created_at;
alter table app_mentor_credits rename to mentor_credits;
alter table mentor_credits rename column owner to learner_key;
alter table mentor_credits rename column entry_id to mentor_session_id;
alter table mentor_credits rename column at to created_at;
alter table app_mentor_issues rename to mentor_issues;
alter table mentor_issues rename column at to created_at;

-- Phản ánh và hệ thống
alter table app_reports rename to content_reports;
alter table content_reports rename column at to created_at;
alter table app_assist_misses rename to assistant_misses;
alter table assistant_misses rename column q to question;
alter table assistant_misses rename column why to miss_type;
alter table assistant_misses rename column who to learner_type;
alter table assistant_misses rename column n to ask_count;
alter table assistant_misses rename column at to last_asked_at;
alter table app_settings rename to settings;
alter table app_cache rename to cache;
alter table app_migrations rename to schema_migrations;
alter table schema_migrations rename column sum to checksum;
alter table schema_migrations rename column at to applied_at;
alter table schema_migrations rename column so to schema_version;
alter table schema_migrations rename column ms to duration_ms;
alter table schema_migrations rename column app_v to app_version;

-- 2. Tên ràng buộc, chỉ mục, bộ đếm: <bảng>_<cột>_<loại>. Chỉ mục có điều kiện thì đặt theo việc nó làm (pending, new, order, one_parent)
alter table account_grants rename constraint app_account_grants_account_fkey to account_grants_account_id_fkey;
alter table account_grants rename constraint app_account_grants_code to account_grants_code_key;
alter table account_grants rename constraint app_account_grants_mentor_days_check to account_grants_mentor_days_check;
alter table account_grants rename constraint app_account_grants_months_check to account_grants_months_check;
alter table account_grants rename constraint app_account_grants_pkey to account_grants_pkey;
alter table accounts rename constraint app_accounts_phone to accounts_login_phone_key;
alter table accounts rename constraint app_accounts_phone_check to accounts_login_phone_check;
alter table accounts rename constraint app_accounts_pkey to accounts_pkey;
alter table accounts rename constraint app_accounts_profile_fkey to accounts_id_fkey;
alter table assistant_misses rename constraint app_assist_misses_code to assistant_misses_code_key;
alter table assistant_misses rename constraint app_assist_misses_pkey to assistant_misses_pkey;
alter table cache rename constraint app_cache_pkey to cache_pkey;
alter table content_drafts rename constraint app_content_drafts_pkey to content_drafts_pkey;
alter table content_changes rename constraint app_content_log_pkey to content_changes_pkey;
alter table content_changes rename constraint app_content_log_so to content_changes_change_number_key;
alter table content_changes rename constraint app_content_log_version_fkey to content_changes_version_id_fkey;
alter table content_packs rename constraint app_content_packs_pkey to content_packs_pkey;
alter table content_sources rename constraint app_content_src_pkey to content_sources_pkey;
alter table content_versions rename constraint app_content_versions_pkey to content_versions_pkey;
alter table content_versions rename constraint app_content_versions_so to content_versions_version_number_key;
alter table courses rename constraint app_courses_code to courses_code_key;
alter table courses rename constraint app_courses_pkey to courses_pkey;
alter table exam_registrations rename constraint app_exam_regs_code to exam_registrations_code_key;
alter table exam_registrations rename constraint app_exam_regs_pkey to exam_registrations_pkey;
alter table homework rename constraint app_homework_code to homework_code_key;
alter table homework rename constraint app_homework_kind_check to homework_entry_type_check;
alter table homework rename constraint app_homework_pkey to homework_pkey;
alter table homework_images rename constraint app_homework_images_homework_fkey to homework_images_homework_id_fkey;
alter table homework_images rename constraint app_homework_images_pkey to homework_images_pkey;
alter table lesson_parts rename constraint app_lesson_parts_lesson_fkey to lesson_parts_lesson_id_fkey;
alter table lesson_parts rename constraint app_lesson_parts_pkey to lesson_parts_pkey;
alter table lessons rename constraint app_lessons_code to lessons_course_id_code_key;
alter table lessons rename constraint app_lessons_course_fkey to lessons_course_id_fkey;
alter table lessons rename constraint app_lessons_pkey to lessons_pkey;
alter table mentor_questions rename constraint app_mentor_asks_code to mentor_questions_code_key;
alter table mentor_questions rename constraint app_mentor_asks_pkey to mentor_questions_pkey;
alter table mentor_credits rename constraint app_mentor_credits_code to mentor_credits_code_key;
alter table mentor_credits rename constraint app_mentor_credits_entry_fkey to mentor_credits_mentor_session_id_fkey;
alter table mentor_credits rename constraint app_mentor_credits_pkey to mentor_credits_pkey;
alter table mentor_sessions rename constraint app_mentor_entries_code to mentor_sessions_code_key;
alter table mentor_sessions rename constraint app_mentor_entries_pkey to mentor_sessions_pkey;
alter table mentor_issues rename constraint app_mentor_issues_code to mentor_issues_code_key;
alter table mentor_issues rename constraint app_mentor_issues_pkey to mentor_issues_pkey;
alter table schema_migrations rename constraint app_migrations_pkey to schema_migrations_pkey;
alter table orders rename constraint app_orders_code to orders_code_key;
alter table orders rename constraint app_orders_pkey to orders_pkey;
alter table orders rename constraint app_orders_status_check to orders_status_check;
alter table orders rename constraint app_orders_total_check to orders_total_amount_check;
alter table profiles rename constraint app_profiles_account_fkey to profiles_id_fkey;
alter table profiles rename constraint app_profiles_pkey to profiles_pkey;
alter table questions rename constraint app_questions_one_parent_check to questions_one_parent_check;
alter table questions rename constraint app_questions_part_fkey to questions_lesson_id_part_index_fkey;
alter table questions rename constraint app_questions_pkey to questions_pkey;
alter table questions rename constraint app_questions_test_fkey to questions_test_id_fkey;
alter table content_reports rename constraint app_reports_code to content_reports_code_key;
alter table content_reports rename constraint app_reports_pkey to content_reports_pkey;
alter table settings rename constraint app_settings_pkey to settings_pkey;
alter table tests rename constraint app_tests_code to tests_test_type_code_key;
alter table tests rename constraint app_tests_course_fkey to tests_course_id_fkey;
alter table tests rename constraint app_tests_loai_check to tests_test_type_check;
alter table tests rename constraint app_tests_pkey to tests_pkey;
alter index app_account_grants_account rename to account_grants_account_id_idx;
alter index app_account_grants_pending rename to account_grants_pending_idx;
alter index app_assist_misses_q rename to assistant_misses_question_miss_type_idx;
alter index app_cache_expires rename to cache_expires_at_idx;
alter index app_content_log_u rename to content_changes_item_key_change_number_idx;
alter index app_content_log_version rename to content_changes_version_id_idx;
alter index app_exam_regs_owner rename to exam_registrations_learner_key_idx;
alter index app_exam_regs_updated rename to exam_registrations_updated_at_idx;
alter index app_homework_list rename to homework_entry_type_last_submitted_at_idx;
alter index app_homework_owner rename to homework_learner_key_idx;
alter index app_mentor_asks_at rename to mentor_questions_created_at_idx;
alter index app_mentor_asks_new rename to mentor_questions_new_idx;
alter index app_mentor_asks_owner rename to mentor_questions_learner_key_created_at_idx;
alter index app_mentor_credits_at rename to mentor_credits_created_at_idx;
alter index app_mentor_credits_entry rename to mentor_credits_mentor_session_id_idx;
alter index app_mentor_credits_owner rename to mentor_credits_learner_key_created_at_idx;
alter index app_mentor_entries_day rename to mentor_sessions_session_date_created_at_idx;
alter index app_mentor_entries_owner rename to mentor_sessions_learner_key_created_at_idx;
alter index app_migrations_so rename to schema_migrations_schema_version_idx;
alter index app_orders_created rename to orders_created_at_idx;
alter index app_orders_phone rename to orders_buyer_phone_status_idx;
alter index app_questions_lesson rename to questions_lesson_order_key;
alter index app_questions_test rename to questions_test_order_key;
alter index app_tests_course rename to tests_course_id_idx;
alter sequence app_content_drafts_v rename to content_drafts_revision_seq;
alter sequence app_content_versions_id_seq rename to content_versions_version_number_seq;
alter sequence app_content_log_id_seq rename to content_changes_change_number_seq;
-- PostgreSQL 18 trở lên đặt tên cả ràng buộc "không được trống"
do $$ declare x record; begin
  for x in select r.relname t, o.conname n, a.attname c from pg_constraint o join pg_class r on r.oid = o.conrelid join pg_attribute a on a.attrelid = r.oid and a.attnum = o.conkey[1] where o.connamespace = 'public'::regnamespace and o.contype = 'n' loop
    if x.n <> x.t || '_' || x.c || '_not_null' then execute format('alter table %I rename constraint %I to %I', x.t, x.n, x.t || '_' || x.c || '_not_null'); end if;
  end loop;
end $$;

-- 3. Chú thích từng bảng, từng cột. Mở database bằng công cụ nào cũng thấy
comment on table courses is 'Khóa học. Mỗi dòng là một chặng, vd VSTEP A2 lên B1.';
comment on column courses.id is 'Khóa chính, uuid máy chủ tự sinh';
comment on column courses.code is 'Mã khóa, không trùng, vd vstep-b1, toeic-450';
comment on column courses.sort_order is 'Thứ tự hiện trên app';
comment on column courses.exam is 'Kỳ thi: VSTEP, APTIS, TOEIC';
comment on column courses.title is 'Tên khóa';
comment on column courses.data is 'Thông tin khóa, trang giới thiệu, danh sách buổi';
comment on column courses.last_changed_version is 'Số bản xuất bản gần nhất đã đổi khóa này (content_versions.version_number)';
comment on column courses.updated_by is 'Người sửa gần nhất, là tên gõ tay';
comment on column courses.updated_at is 'Lúc sửa gần nhất';

comment on table lessons is 'Bài học. Mỗi dòng là một buổi trong khóa.';
comment on column lessons.id is 'Khóa chính, uuid máy chủ tự sinh. Sửa bài thì id giữ nguyên';
comment on column lessons.code is 'Mã bài, không trùng trong một khóa, vd vb2-18';
comment on column lessons.sort_order is 'Thứ tự trong khóa';
comment on column lessons.lesson_number is 'Số buổi hiện cho học viên';
comment on column lessons.title is 'Tên bài';
comment on column lessons.data is 'Phần còn lại của bài: mục tiêu, tự đánh giá, tài liệu, bài thầy giao';
comment on column lessons.last_changed_version is 'Số bản xuất bản gần nhất đã đổi bài này (content_versions.version_number)';
comment on column lessons.updated_by is 'Người sửa gần nhất, là tên gõ tay';
comment on column lessons.updated_at is 'Lúc sửa gần nhất';
comment on column lessons.course_id is 'Thuộc khóa nào';

comment on table lesson_parts is 'Phần trong bài học. Một buổi chia nhiều phần: Từ vựng, Nghe, Mini-test...';
comment on column lesson_parts.part_index is 'Phần thứ mấy trong bài, đếm từ 0';
comment on column lesson_parts.name is 'Tên ngắn, vd Mini-test';
comment on column lesson_parts.title is 'Tiêu đề phần';
comment on column lesson_parts.data is 'Loại phần, số phút, mẹo';
comment on column lesson_parts.lesson_id is 'Thuộc bài nào';

comment on table questions is 'Câu hỏi, trang học. Một câu thuộc một phần bài học, hoặc thuộc một đề. Không bao giờ cả hai.';
comment on column questions.id is 'Khóa chính, uuid máy chủ tự sinh';
comment on column questions.part_index is 'Câu của bài học: phần thứ mấy';
comment on column questions.block_path is 'Chỗ của câu trong đề, vd blocks/0/qs. Câu của bài học thì để trống';
comment on column questions.sort_order is 'Thứ tự trong phần, trong đề';
comment on column questions.question_type is 'Dạng câu: mc, dd, match... Câu của đề thường để trống, dạng suy ra từ cột block_path';
comment on column questions.search_text is 'Chữ gom từ câu hỏi, chỉ để tìm kiếm';
comment on column questions.data is 'Nội dung câu, mỗi dạng có bộ trường riêng';
comment on column questions.lesson_id is 'Câu của bài học: bài nào';
comment on column questions.test_id is 'Câu của đề: đề nào';

comment on table tests is 'Đề Luyện tập, đề Thi thử. Cả 3 kho đề VSTEP, TOEIC, APTIS nằm ở bảng này, chia bằng cột exam.';
comment on column tests.id is 'Khóa chính, uuid máy chủ tự sinh. Sửa đề thì id giữ nguyên';
comment on column tests.code is 'Mã đề, không trùng trong mỗi loại, vd reading-1, mix-toeic-450-1';
comment on column tests.test_type is 'de là đề Luyện tập, thi là đề Thi thử';
comment on column tests.sort_order is 'Thứ tự hiện trên app';
comment on column tests.exam is 'Đề thuộc kho nào: VSTEP, TOEIC, APTIS. Máy chủ tự tính mỗi lần xuất bản';
comment on column tests.skill is 'reading, listening, writing, speaking, core, mixed (Tổng hợp). Đề Thi thử để trống';
comment on column tests.title is 'Tên đề';
comment on column tests.data is 'Phần còn lại của đề: bài đọc, đề Viết, thời gian. Câu hỏi nằm ở questions';
comment on column tests.last_changed_version is 'Số bản xuất bản gần nhất đã đổi đề này (content_versions.version_number)';
comment on column tests.updated_by is 'Người sửa gần nhất, là tên gõ tay';
comment on column tests.updated_at is 'Lúc sửa gần nhất';
comment on column tests.course_id is 'Khóa mà đề đi kèm. Xóa khóa thì đề còn, ô này trống';

comment on table orphan_lessons is 'Bài học không còn khóa. Bản cất giữ lúc nâng cấp lên phiên bản 3. Database mới dựng thì trống. App không đọc bảng này.';
comment on column orphan_lessons.code is 'Mã bài';
comment on column orphan_lessons.course_code is 'Mã khóa đã mất';
comment on column orphan_lessons.sort_order is 'Thứ tự';
comment on column orphan_lessons.lesson_number is 'Số buổi';
comment on column orphan_lessons.title is 'Tên bài';
comment on column orphan_lessons.data is 'Giống lessons.data';
comment on column orphan_lessons.last_changed_version is 'Bản xuất bản';
comment on column orphan_lessons.updated_by is 'Người sửa';
comment on column orphan_lessons.updated_at is 'Lúc sửa';
comment on column orphan_lessons.moved_at is 'Lúc chuyển sang bảng này';

comment on table content_versions is 'Các bản đã xuất bản. Mỗi lần bấm Xuất bản thêm một dòng. Dòng mới nhất là bản học viên đang dùng.';
comment on column content_versions.id is 'Khóa chính, uuid máy chủ tự sinh';
comment on column content_versions.version_number is 'Số bản, tự tăng, không trùng. Số lớn nhất là bản đang dùng';
comment on column content_versions.data is 'Mọi nội dung sửa được trong admin, trừ bài học và đề (nằm ở bảng riêng)';
comment on column content_versions.note is 'Ghi chú lúc xuất bản';
comment on column content_versions.published_by is 'Người xuất bản, là tên gõ tay';
comment on column content_versions.published_at is 'Lúc xuất bản';

comment on table content_changes is 'Mỗi bản đã đổi mục nào. Giữ nội dung trước và sau, để lấy lại bản cũ của một bài.';
comment on column content_changes.id is 'Khóa chính, uuid máy chủ tự sinh';
comment on column content_changes.change_number is 'Số thứ tự lần sửa, tự tăng';
comment on column content_changes.item_key is 'Mã mục đã đổi';
comment on column content_changes.data_before is 'Nội dung trước khi đổi. Trống là mục mới';
comment on column content_changes.data_after is 'Nội dung sau khi đổi. Trống là đã xóa';
comment on column content_changes.version_id is 'Thuộc bản xuất bản nào';

comment on table content_drafts is 'Nháp chung. Bài đang soạn, chưa xuất bản. Cả đội soạn bài thấy chung.';
comment on column content_drafts.item_key is 'Mã mục đang soạn, vd khoa:<khóa>, bai:<khóa>:<bài>, de:<đề>, thi:<đề>';
comment on column content_drafts.data is 'Nội dung nháp. Trống là sẽ xóa mục khi xuất bản';
comment on column content_drafts.revision is 'Tăng mỗi lần lưu, để biết hai người cùng sửa';
comment on column content_drafts.updated_by is 'Người lưu gần nhất, là tên gõ tay';
comment on column content_drafts.updated_at is 'Lúc lưu gần nhất';

comment on table content_packs is 'Gói học viên tải. Dựng sẵn một lần khi xuất bản, để app tải nhanh. Mỗi gói giữ 4 bản mới nhất.';
comment on column content_packs.name is 'Tên gói: khung, khung:<khóa>, bai:<khóa>, khung:de, de';
comment on column content_packs.version_number is 'Số bản xuất bản (content_versions.version_number)';
comment on column content_packs.content is 'Cả gói ở dạng chữ JSON';
comment on column content_packs.created_at is 'Lúc dựng';

comment on table content_sources is 'Dấu lần nhập từ file. Để lần kéo bài từ OLMS sau không đè mục đã sửa tay.';
comment on column content_sources.item_key is 'Mã mục đã nhập';
comment on column content_sources.content_hash is 'Dấu nội dung lúc nhập';
comment on column content_sources.source_file is 'Nhập từ file nào';
comment on column content_sources.has_newer_source is 'Nguồn có bản mới nhưng mục đã sửa tay nên giữ';
comment on column content_sources.imported_at is 'Lúc nhập';

comment on table accounts is 'Tài khoản học viên. Mỗi học viên một dòng: đăng nhập và dữ liệu học. Thông tin cá nhân nằm ở profiles; trong data chỉ còn tên, số, email người mua ghi kèm từng đơn.';
comment on column accounts.id is 'Khóa chính, uuid máy chủ tự sinh, không bao giờ đổi';
comment on column accounts.login_phone is 'Số đăng nhập, không trùng. Bảng khác nối bằng id, không nối bằng số này';
comment on column accounts.password_hash is 'Mật khẩu đã băm (scrypt), không đọc ngược được';
comment on column accounts.temp_password_hash is 'Mật khẩu tạm đã băm, trung tâm cấp';
comment on column accounts.temp_password_issued_at is 'Lúc cấp mật khẩu tạm, dùng được 24 giờ';
comment on column accounts.temp_password_used_at is 'Lúc vào bằng mật khẩu tạm mà chưa đổi';
comment on column accounts.device_codes is 'Mã 8 máy gần nhất đăng nhập đúng';
comment on column accounts.owned_courses_text is 'Khóa đang có, ghi bằng chữ cho người đọc';
comment on column accounts.revision is 'Số lần lưu, để hai máy không đè nhau';
comment on column accounts.data is 'Dữ liệu học, khóa đã mua, đơn, Mentor còn lại...';
comment on column accounts.created_at is 'Lúc tạo';
comment on column accounts.updated_at is 'Lúc lưu gần nhất';

comment on table profiles is 'Thông tin cá nhân học viên. Quan hệ 1 - 1 với accounts: mỗi tài khoản đúng một hồ sơ, xóa tài khoản thì hồ sơ xóa theo.';
comment on column profiles.id is 'Chung với accounts.id';
comment on column profiles.registered_name is 'Họ tên trên tài khoản, app gửi lại mỗi lần lưu';
comment on column profiles.display_name is 'Tên hiển thị, vd Lan';
comment on column profiles.full_name is 'Họ và tên đầy đủ, học viên sửa ở trang Hồ sơ';
comment on column profiles.contact_phone is 'Số điện thoại liên hệ, có thể khác số đăng nhập';
comment on column profiles.email is 'Email học viên điền ở trang Hồ sơ';
comment on column profiles.exam_date is 'Ngày thi dự kiến của kỳ thi đang theo';
comment on column profiles.goals is 'Trình độ mục tiêu từng kỳ thi';
comment on column profiles.updated_at is 'Lúc app lưu hồ sơ gần nhất. Trống là thông tin cá nhân chưa tách khỏi accounts.data';

comment on table account_grants is 'Khóa trung tâm cấp. Cấp được trước khi số đó có tài khoản.';
comment on column account_grants.id is 'Khóa chính, uuid máy chủ tự sinh';
comment on column account_grants.code is 'Mã lượt cấp, không trùng';
comment on column account_grants.login_phone is 'Số điện thoại lúc cấp';
comment on column account_grants.exam is 'Cấp gói kỳ thi nào';
comment on column account_grants.months is 'Số tháng, 0 đến 36';
comment on column account_grants.mentor_days is 'Số ngày Mentor, 0 đến 60';
comment on column account_grants.reason is 'Lý do cấp';
comment on column account_grants.granted_by is 'Người cấp, là tên gõ tay';
comment on column account_grants.granted_at is 'Lúc cấp';
comment on column account_grants.received_at is 'Lúc app của học viên nhận';
comment on column account_grants.account_id is 'Cấp cho tài khoản nào. Trống là số đó chưa có tài khoản, tài khoản lưu lần đầu thì tự điền';

comment on table orders is 'Đơn chuyển khoản. Học viên quét QR, nhân viên xác nhận đã nhận tiền.';
comment on column orders.id is 'Khóa chính, uuid máy chủ tự sinh';
comment on column orders.code is 'Mã đơn, không trùng, nằm trong nội dung chuyển khoản';
comment on column orders.token_hash is 'Mã riêng của đơn đã băm, để đúng người mua mới xem được';
comment on column orders.status is 'wait chờ tiền, paid đã nhận, off đã hủy';
comment on column orders.total_amount is 'Số tiền phải chuyển, đồng';
comment on column orders.transfer_note is 'Nội dung chuyển khoản';
comment on column orders.buyer_name is 'Tên người mua';
comment on column orders.buyer_phone is 'Số điện thoại người mua';
comment on column orders.buyer_email is 'Email';
comment on column orders.item_summary is 'Mua gì, ghi bằng chữ';
comment on column orders.received_amount is 'Số tiền khách đã chuyển khi còn thiếu hoặc đơn hủy chờ hoàn. Nhận đủ hay hoàn xong thì về 0; tính doanh thu bằng total_amount của đơn paid';
comment on column orders.cancel_reason is 'Lý do hủy, học viên đọc được';
comment on column orders.refunded_amount is 'Số tiền đã hoàn';
comment on column orders.refunded_by is 'Người hoàn tiền, là tên gõ tay';
comment on column orders.processed_by is 'Người xác nhận hoặc hủy, là tên gõ tay. Học viên tự bỏ đơn thì ghi Học viên đổi đơn';
comment on column orders.created_at is 'Lúc đặt';
comment on column orders.payment_reported_at is 'Lúc học viên báo đã chuyển';
comment on column orders.underpaid_at is 'Lúc báo chuyển thiếu';
comment on column orders.processed_at is 'Lúc xác nhận hoặc hủy';
comment on column orders.refunded_at is 'Lúc hoàn tiền';

comment on table exam_registrations is 'Hồ sơ đăng ký thi. Tự xóa sau 12 tháng kể từ lần cập nhật cuối.';
comment on column exam_registrations.id is 'Khóa chính, uuid máy chủ tự sinh';
comment on column exam_registrations.code is 'Mã hồ sơ, không trùng';
comment on column exam_registrations.learner_key is 'Học viên nào, là mã ẩn danh đi theo tài khoản. Khách chưa đăng nhập thì theo máy';
comment on column exam_registrations.exam is 'Kỳ thi';
comment on column exam_registrations.status is 'received đã nhận, finding đang tìm lịch, agree chờ học viên đồng ý, registered đã đăng ký, scored có điểm, fix cần sửa, cancelled đã hủy';
comment on column exam_registrations.id_number_encrypted is 'Số giấy tờ đã mã hóa AES-256-GCM';
comment on column exam_registrations.data is 'Thông tin thí sinh, tuần muốn thi, lịch, điểm';
comment on column exam_registrations.created_at is 'Lúc gửi';
comment on column exam_registrations.updated_at is 'Lúc cập nhật gần nhất';

comment on table homework is 'Tài liệu đã nhận, bài đã nộp. Mỗi tài liệu đã nhận, mỗi bài đã nộp là một dòng. Tự xóa sau 12 tháng.';
comment on column homework.id is 'Khóa chính, uuid máy chủ tự sinh';
comment on column homework.code is 'Mã bài nộp, không trùng';
comment on column homework.entry_type is 'd là tài liệu đã nhận, t là bài đã nộp';
comment on column homework.learner_key is 'Học viên nào, là mã ẩn danh đi theo tài khoản. Khách chưa đăng nhập thì theo máy';
comment on column homework.graded_at is 'Lúc chấm. Trống là chưa chấm';
comment on column homework.data is 'Bài làm, điểm, lời nhận xét';
comment on column homework.last_submitted_at is 'Lần nộp gần nhất. Với tài liệu là lúc nhận';

comment on table homework_images is 'Ảnh bài nộp. Mỗi bài tối đa 3 ảnh.';
comment on column homework_images.sort_order is 'Ảnh thứ mấy';
comment on column homework_images.image is 'File ảnh';
comment on column homework_images.homework_id is 'Của bài nộp nào';

comment on table mentor_sessions is 'Lượt gặp Mentor. Mỗi lần xếp hàng gọi video là một dòng.';
comment on column mentor_sessions.id is 'Khóa chính, uuid máy chủ tự sinh';
comment on column mentor_sessions.code is 'Mã lượt, không trùng';
comment on column mentor_sessions.session_date is 'Ngày của lượt, tính theo giờ Việt Nam';
comment on column mentor_sessions.learner_key is 'Học viên nào, là mã ẩn danh đi theo tài khoản. Khách chưa đăng nhập thì theo máy';
comment on column mentor_sessions.status is 'wait đang chờ, call đang gọi, in trong phòng, done xong, skip bị bỏ lượt, left đã rời';
comment on column mentor_sessions.room_code is 'Phòng, vd p1';
comment on column mentor_sessions.data is 'Câu hỏi, đồng hồ lượt, nhận xét của Mentor';
comment on column mentor_sessions.created_at is 'Lúc xếp hàng';

comment on table mentor_questions is 'Câu hỏi nhắn cho Mentor. Nhắn khi không có phòng nào mở.';
comment on column mentor_questions.id is 'Khóa chính, uuid máy chủ tự sinh';
comment on column mentor_questions.code is 'Mã câu hỏi, không trùng';
comment on column mentor_questions.learner_key is 'Học viên nào, là mã ẩn danh đi theo tài khoản. Khách chưa đăng nhập thì theo máy';
comment on column mentor_questions.status is 'new chờ trả lời, ans đã trả lời, off học viên rút lại';
comment on column mentor_questions.data is 'Câu hỏi, câu trả lời, câu hỏi thêm';
comment on column mentor_questions.created_at is 'Lúc gửi';

comment on table mentor_credits is 'Buổi cộng bù. Trung tâm cộng khi lượt gặp bị lỗi.';
comment on column mentor_credits.id is 'Khóa chính, uuid máy chủ tự sinh';
comment on column mentor_credits.code is 'Mã lượt cộng, không trùng';
comment on column mentor_credits.learner_key is 'Cộng cho học viên nào';
comment on column mentor_credits.data is 'Số buổi, lý do, ai cộng';
comment on column mentor_credits.created_at is 'Lúc cộng';
comment on column mentor_credits.mentor_session_id is 'Bù cho lượt gặp nào. Trống là cộng tay';

comment on table mentor_issues is 'Sự cố Mentor báo. Mentor báo trung tâm khi phòng Zoom trục trặc.';
comment on column mentor_issues.id is 'Khóa chính, uuid máy chủ tự sinh';
comment on column mentor_issues.code is 'Mã sự cố, không trùng';
comment on column mentor_issues.status is 'new mới, done đã xử lý';
comment on column mentor_issues.data is 'Loại sự cố, nội dung, phòng';
comment on column mentor_issues.created_at is 'Lúc báo';

comment on table content_reports is 'Phản ánh lỗi nội dung. Học viên bấm báo câu sai. Giữ 500 dòng mới nhất.';
comment on column content_reports.id is 'Khóa chính, uuid máy chủ tự sinh';
comment on column content_reports.code is 'Mã phản ánh, không trùng';
comment on column content_reports.status is 'new mới, doing đang sửa, pub đã xuất bản, fixed đã sửa, skip bỏ qua';
comment on column content_reports.data is 'Lỗi ở đâu, học viên viết gì';
comment on column content_reports.created_at is 'Lúc gửi';

comment on table assistant_misses is 'Câu trợ lý chưa trả lời được. Để trung tâm bổ sung Thư viện kiến thức trợ lý. Giữ 500 dòng mới nhất.';
comment on column assistant_misses.id is 'Khóa chính, uuid máy chủ tự sinh';
comment on column assistant_misses.code is 'Mã, không trùng';
comment on column assistant_misses.question is 'Câu học viên hỏi';
comment on column assistant_misses.miss_type is 'khong chưa có câu trả lời, nguoi cần người thật, chon chưa chắc nên hỏi lại, sai trả lời chưa đúng ý';
comment on column assistant_misses.answer is 'Trợ lý đã trả lời gì';
comment on column assistant_misses.learner_type is 'Loại học viên';
comment on column assistant_misses.page is 'Đang ở trang nào';
comment on column assistant_misses.ask_count is 'Bị hỏi mấy lần';
comment on column assistant_misses.last_asked_at is 'Lần hỏi gần nhất';

comment on table settings is 'Cài đặt máy chủ. Mỗi cài đặt một dòng. Khóa máy chủ, khóa Zoom API không nằm ở đây. Mật mã phòng Zoom và mã dùng thử Mentor thì có, ai đọc được bảng là thấy.';
comment on column settings.key is 'Tên cài đặt';
comment on column settings.value is 'Giá trị ở dạng chữ hoặc JSON, tùy tên';
comment on column settings.updated_at is 'Lúc sửa gần nhất';

comment on table cache is 'Bộ đếm và bản đệm. Dữ liệu tạm, tự hết hạn. Xóa hết cũng không mất gì.';
comment on column cache.key is 'Tên bộ đếm';
comment on column cache.value is 'Giá trị';
comment on column cache.expires_at is 'Hết hạn lúc nào';

comment on table schema_migrations is 'Sổ nâng cấp database. Database đang ở phiên bản nào.';
comment on column schema_migrations.name is 'Tên file nâng cấp';
comment on column schema_migrations.checksum is 'Dấu nội dung file, để biết file bị sửa';
comment on column schema_migrations.applied_at is 'Lúc chạy';
comment on column schema_migrations.schema_version is 'Số phiên bản, lấy từ tên file';
comment on column schema_migrations.duration_ms is 'Chạy mất bao lâu, mili giây';
comment on column schema_migrations.app_version is 'Bản app nào chạy';
