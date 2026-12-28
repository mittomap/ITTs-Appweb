-- Phiên bản 6: khóa chính của app_accounts, app_profiles là id, không dùng số điện thoại (anh yêu cầu 28/12/2026).
-- phone chỉ còn là số đăng nhập: không trùng, đổi được mà không đụng tới dữ liệu ở bảng khác.
-- Bản app trước đó còn ghi app_profiles theo phone vài phút lúc triển khai, nên cột phone ở đó bỏ ở phiên bản 7.

lock table app_accounts, app_profiles, app_account_grants in access exclusive mode;
alter table app_accounts drop constraint app_accounts_ho_so;
alter table app_profiles drop constraint app_profiles_phone_fkey;

alter table app_accounts add column id bigint generated always as identity;
alter table app_accounts drop constraint app_accounts_pkey;
alter table app_accounts add primary key (id);
alter table app_accounts alter column phone set not null;
alter table app_accounts add constraint app_accounts_phone unique (phone);

-- Hồ sơ dùng chung id với tài khoản: quan hệ 1 - 1
alter table app_profiles add column id bigint;
update app_profiles p set id = a.id from app_accounts a where a.phone = p.phone;
alter table app_profiles drop constraint app_profiles_pkey;
alter table app_profiles add primary key (id);
alter table app_profiles add constraint app_profiles_tai_khoan foreign key (id) references app_accounts (id) on delete cascade;
alter table app_profiles alter column phone drop not null;
alter table app_profiles add constraint app_profiles_phone unique (phone);
create function app_ho_so_khoa() returns trigger language plpgsql as $$
begin
  if new.id is null then select id into new.id from app_accounts where phone = new.phone;
  elsif new.phone is null then select phone into new.phone from app_accounts where id = new.id; end if;
  return new;
end $$;
create trigger app_profiles_khoa before insert on app_profiles for each row execute function app_ho_so_khoa();
alter table app_accounts add constraint app_accounts_ho_so foreign key (id) references app_profiles (id) deferrable initially deferred;

-- Khóa trung tâm cấp: nối theo id tài khoản. Cấp trước khi số đó có tài khoản thì account_id trống, lúc tạo tài khoản mới điền
alter table app_account_grants drop constraint app_account_grants_pkey;
alter table app_account_grants add primary key (id);
alter table app_account_grants add column account_id bigint references app_accounts (id) on delete cascade;
update app_account_grants g set account_id = a.id from app_accounts a where a.phone = g.phone;
create index app_account_grants_account on app_account_grants (account_id);
create index app_account_grants_cho on app_account_grants (phone) where account_id is null;
