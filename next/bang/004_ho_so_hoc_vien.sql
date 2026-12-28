-- Phiên bản 4: bảng hồ sơ học viên, quan hệ 1 - 1 với tài khoản (anh yêu cầu 28/12/2026: thông tin cá nhân nằm ở bảng riêng, không nằm trong app_accounts.data).
-- Giữ đúng các ô của khung Thông tin học tập ở trang Hồ sơ, cộng họ tên lúc đăng ký (trước ở app_accounts.name).
-- Phiên bản này chỉ thêm; app_accounts.name bỏ ở phiên bản 5, khi bản app đang chạy đã dùng app_profiles.

lock table app_accounts in exclusive mode; -- không ai ghi tài khoản trong lúc chép. Mức này chờ lượt lưu đang dở xong, mức nhẹ hơn thì khóa chết với lượt đó
create table app_profiles (
  phone         text primary key references app_accounts (phone) on delete cascade,
  name          text not null default '',        -- họ tên lúc đăng ký
  call_name     text,                            -- tên hiển thị
  full_name     text,
  contact_phone text,                            -- học viên sửa được, có thể khác số đăng nhập
  email         text,
  exam_date     date,
  goals         json,                            -- đầu ra từng kỳ thi; kiểu json giữ nguyên văn app gửi
  updated_at    timestamptz                      -- trống = thông tin cá nhân còn nằm trong app_accounts.data, chưa tách
);
insert into app_profiles (phone, name) select phone, name from app_accounts;

-- Bản app cũ còn chạy vài phút lúc triển khai, vẫn ghi tên vào app_accounts: chép sang, đánh dấu cần tách lại
create function app_chep_ten() returns trigger language plpgsql as $$
begin
  insert into app_profiles (phone, name) values (new.phone, new.name) 
  on conflict (phone) do update set name = case when excluded.name = '' then app_profiles.name else excluded.name end, call_name = null, full_name = null, contact_phone = null, email = null, exam_date = null, goals = null, updated_at = null;
  return null;
end $$;
create trigger app_accounts_chep_ten after insert or update of name on app_accounts for each row execute function app_chep_ten();

-- Chiều ngược lại: tài khoản nào cũng phải có hồ sơ. Kiểm lúc kết thúc giao dịch vì hai dòng ghi lần lượt
alter table app_accounts add constraint app_accounts_ho_so foreign key (phone) references app_profiles (phone) deferrable initially deferred;
