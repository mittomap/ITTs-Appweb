-- Phiên bản 7: bỏ app_profiles.phone. Số đăng nhập chỉ nằm ở app_accounts, hồ sơ nối bằng id từ phiên bản 6.

drop trigger app_profiles_khoa on app_profiles;
drop function app_ho_so_khoa();
alter table app_profiles drop column phone;
-- Lần cấp do bản app cũ ghi lúc đang triển khai phiên bản 6
update app_account_grants g set account_id = a.id from app_accounts a where g.account_id is null and a.phone = g.phone;
