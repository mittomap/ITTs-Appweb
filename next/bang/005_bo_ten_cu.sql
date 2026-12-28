-- Phiên bản 5: bỏ app_accounts.name, họ tên đã ở app_profiles từ phiên bản 4.

drop trigger app_accounts_chep_ten on app_accounts;
drop function app_chep_ten();
alter table app_accounts drop column name;
