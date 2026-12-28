-- Anh yêu cầu 28/12/2026: bỏ bảng content_sources (dấu lần nhập từ file), không chuyển cột sang bảng khác.
-- Mục nào sửa tay thì nhận bằng updated_by đã có sẵn ở courses, lessons, tests: 'nguon' là nhập từ file, tên khác là có người sửa trong admin.
-- Mục đã xóa trong admin, thứ tự đã xếp lại thì nhận bằng content_changes.
-- Lịch sử chỉ giữ 50 bản gần nhất: mục từng nhập mà nay không còn trong kho, lịch sử lại không còn lần xóa, thì ghi một lần xóa vào lịch sử để lần nhập sau không đưa lại.
create temp table mat_dau on commit drop as
  select s.item_key from content_sources s
  where not starts_with(s.item_key, 'tt:')
    and not exists (select 1 from courses k where 'khoa:' || k.code = s.item_key)
    and not exists (select 1 from lessons l join courses k on k.id = l.course_id where 'bai:' || k.code || ':' || l.code = s.item_key)
    and not exists (select 1 from tests t where t.test_type || ':' || t.code = s.item_key)
    and not exists (select 1 from content_changes g join content_versions v on v.id = g.version_id where g.item_key = s.item_key and g.data_after is null and v.published_by <> 'Tự động');
insert into content_versions (data, note, published_by)
  select data, 'Nâng cấp database: ghi lại mục đã xóa', 'Nâng cấp' from content_versions
  where exists (select 1 from mat_dau) order by version_number desc limit 1;
insert into content_changes (version_id, item_key)
  select (select id from content_versions order by version_number desc limit 1), item_key from mat_dau;
drop table mat_dau;

drop table content_sources;

comment on column courses.updated_by is 'Ai sửa gần nhất, tên gõ tay. nguon là nhập từ file, chưa ai sửa trong admin';
comment on column lessons.updated_by is 'Ai sửa gần nhất, tên gõ tay. nguon là nhập từ file, chưa ai sửa trong admin';
comment on column tests.updated_by is 'Ai sửa gần nhất, tên gõ tay. nguon là nhập từ file, chưa ai sửa trong admin';
