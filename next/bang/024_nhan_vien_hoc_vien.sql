-- Phiên bản 24 (31/12/2026): nhân viên theo cây nhân sự, nhánh tài trợ, phần riêng của học viên, và chính sách leader soạn chờ duyệt.
--   employees, students nối vào accounts, mỗi tài khoản nhiều nhất một dòng ở mỗi bảng. sponsor_members là nhánh tài trợ: Leader tài trợ và trưởng nhóm câu lạc bộ.
--   Trần suất, câu lạc bộ, bật tắt của trưởng nhóm vẫn chỉ ở sponsor_records, không chép sang sponsor_members.
--   accounts, profiles giữ phần chung (số đăng nhập, mật khẩu, khóa, họ tên, email): không chép lại sang hai bảng này.
--   Ngày thi, mục tiêu của học viên đang ở profiles, để nguyên ở đó.
--   Chỉ thêm bảng, không đổi, không xóa bảng đang có (dev dặn 31/12/2026).
create table employees (
  id uuid primary key default gen_random_uuid(),
  account_id uuid not null unique references accounts(id) on delete restrict,
  employee_number int generated always as identity unique,
  role text not null check (role in ('director', 'admin', 'sales', 'mentor', 'teacher', 'marketing')),
  is_leader boolean not null default false check (not is_leader or role in ('sales', 'mentor', 'marketing')),
  manager_id uuid references employees(id) on delete set null,
  is_active boolean not null default true,
  mentor_id uuid unique references mentors(id) on delete set null,
  started_on date,
  note text not null default '',
  invite_password_hash text not null default '',
  activated_at timestamptz,
  last_login_at timestamptz,
  created_by text not null default '',
  created_at timestamptz not null default now(),
  updated_by text not null default '',
  updated_at timestamptz not null default now()
);
create index employees_role_idx on employees (role, is_active);
create index employees_manager_id_idx on employees (manager_id) where manager_id is not null;

create table sponsor_members (
  id uuid primary key default gen_random_uuid(),
  account_id uuid references accounts(id) on delete restrict,
  member_number int generated always as identity unique,
  role text not null check (role in ('leader', 'group_lead')),
  manager_id uuid references sponsor_members(id) on delete set null,
  sponsor_record_id uuid unique references sponsor_records(id) on delete cascade,
  is_active boolean not null default true,
  started_on date,
  note text not null default '',
  invite_password_hash text not null default '',
  activated_at timestamptz,
  last_login_at timestamptz,
  created_by text not null default '',
  created_at timestamptz not null default now(),
  updated_by text not null default '',
  updated_at timestamptz not null default now(),
  unique (account_id, role),
  check ((role = 'leader' and account_id is not null and sponsor_record_id is null) or (role = 'group_lead' and sponsor_record_id is not null))
);
create index sponsor_members_role_idx on sponsor_members (role, is_active);
create index sponsor_members_manager_id_idx on sponsor_members (manager_id) where manager_id is not null;

create table sponsor_groups (
  id uuid primary key default gen_random_uuid(),
  member_id uuid not null references sponsor_members(id) on delete cascade,
  club_record_id uuid not null references sponsor_records(id) on delete cascade,
  started_at timestamptz not null default now(),
  ended_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (member_id, club_record_id)
);
create index sponsor_groups_club_record_id_idx on sponsor_groups (club_record_id);
create index sponsor_groups_active_idx on sponsor_groups (member_id, ended_at);

create table students (
  id uuid primary key default gen_random_uuid(),
  account_id uuid not null unique references accounts(id) on delete cascade,
  student_number int generated always as identity unique,
  advisor_id uuid references employees(id) on delete set null,
  source text not null default '',
  note text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index students_advisor_id_idx on students (advisor_id, created_at desc) where advisor_id is not null;
create index students_created_at_idx on students (created_at desc);

create table policy_requests (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('discount', 'sponsorship')),
  title text not null,
  data json not null,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected', 'withdrawn')),
  requested_by uuid not null references accounts(id) on delete restrict,
  reviewed_by uuid references accounts(id) on delete restrict,
  reviewer_name text not null default '',
  review_note text not null default '',
  reviewed_at timestamptz,
  created_at timestamptz not null default now()
);
create index policy_requests_status_idx on policy_requests (status, created_at desc);
create index policy_requests_requested_by_idx on policy_requests (requested_by, created_at desc);

-- Mọi tài khoản có từ trước đều là của học viên
insert into students (account_id, created_at) select id, created_at from accounts order by created_at, id;
-- Trưởng nhóm đang có ở sponsor_records. Số nào đã có tài khoản thì nối luôn, chưa có thì để trống; họ vẫn vào bằng mã trưởng nhóm như cũ
insert into sponsor_members (account_id, role, sponsor_record_id) select a.id, 'group_lead', r.id from sponsor_records r left join accounts a on a.login_phone = nullif(r.data->>'phone', '') where r.record_type = 'leader' order by r.sort_order;
insert into sponsor_groups (member_id, club_record_id, started_at, ended_at)
  select distinct on (m.id, c.id) m.id, c.id, coalesce(to_timestamp(nullif((a.data->>'from')::numeric, 0) / 1000), now()), to_timestamp(nullif((a.data->>'to')::numeric, 0) / 1000)
  from sponsor_records a join sponsor_records l on l.record_type = 'leader' and l.code = a.data->>'l' join sponsor_members m on m.sponsor_record_id = l.id join sponsor_records c on c.record_type = 'club' and c.code = a.data->>'c'
  where a.record_type = 'assignment' order by m.id, c.id, (a.data->>'from')::numeric desc nulls last;

comment on table employees is 'Nhân viên của trung tâm, 1 - 1 với accounts. Họ tên, số, email đọc ở accounts, profiles';
comment on column employees.id is 'Khóa chính';
comment on column employees.account_id is 'Tài khoản đăng nhập của nhân viên';
comment on column employees.employee_number is 'Số thứ tự, app hiện thành NV0001';
comment on column employees.role is 'Vai trò: director giám đốc, admin, sales tư vấn bán hàng, mentor, teacher giáo viên, marketing';
comment on column employees.is_leader is 'Leader của nhóm: thêm quyền của leader, mức quyền ghi ở docs/luong/quan-tri.md';
comment on column employees.manager_id is 'Người quản lý trực tiếp, nối lại chính employees. Dùng để vẽ cây nhân sự và lọc học viên của cả nhóm';
comment on column employees.is_active is 'Đang làm việc. Tắt là không vào được trang quản trị ngay lượt gọi kế';
comment on column employees.mentor_id is 'Dòng của người này ở mentors, để vào Cổng Mentor bằng tài khoản nhân viên';
comment on column employees.started_on is 'Ngày bắt đầu làm';
comment on column employees.note is 'Ghi chú nội bộ';
comment on column employees.invite_password_hash is 'Mật khẩu trung tâm vừa đưa, đã băm (scrypt), chờ nhân viên dùng lần đầu. Dùng xong thành mật khẩu của tài khoản rồi để trống';
comment on column employees.activated_at is 'Lúc đăng nhập lần đầu bằng mật khẩu tạm trung tâm đưa. Trống: chưa vào lần nào, chỉ mật khẩu ở invite_password_hash mở được trang quản trị, mật khẩu cũ của tài khoản thì không';
comment on column employees.last_login_at is 'Lần đăng nhập gần nhất';
comment on column employees.created_by is 'Ai tạo';
comment on column employees.created_at is 'Lúc tạo';
comment on column employees.updated_by is 'Ai sửa lần cuối';
comment on column employees.updated_at is 'Sửa lần cuối lúc nào';
comment on table sponsor_members is 'Nhánh tài trợ thành viên: Leader tài trợ (nhân viên trung tâm) và trưởng nhóm câu lạc bộ (người ngoài). Họ tên, số đọc ở accounts, profiles; trưởng nhóm thì ở sponsor_records';
comment on column sponsor_members.id is 'Khóa chính';
comment on column sponsor_members.account_id is 'Tài khoản đăng nhập. Leader tài trợ bắt buộc có; trưởng nhóm để trống khi chưa có tài khoản, lúc đó vào bằng mã trưởng nhóm';
comment on column sponsor_members.member_number is 'Số thứ tự, app hiện thành TT0001';
comment on column sponsor_members.role is 'leader: Leader tài trợ. group_lead: trưởng nhóm câu lạc bộ, không vào trang quản trị';
comment on column sponsor_members.manager_id is 'Leader tài trợ quản lý trưởng nhóm này, nối lại chính sponsor_members. Trống: chung cho mọi leader';
comment on column sponsor_members.sponsor_record_id is 'Dòng của trưởng nhóm ở sponsor_records, nơi giữ câu lạc bộ, trần suất, bật tắt';
comment on column sponsor_members.is_active is 'Leader tài trợ còn làm việc. Trưởng nhóm thì xem ở sponsor_records';
comment on column sponsor_members.started_on is 'Ngày bắt đầu làm';
comment on column sponsor_members.note is 'Ghi chú nội bộ';
comment on column sponsor_members.invite_password_hash is 'Như employees.invite_password_hash, chỉ dùng cho Leader tài trợ';
comment on column sponsor_members.activated_at is 'Lúc đăng nhập lần đầu bằng mật khẩu trung tâm đưa';
comment on column sponsor_members.last_login_at is 'Lần đăng nhập gần nhất';
comment on column sponsor_members.created_by is 'Ai tạo';
comment on column sponsor_members.created_at is 'Lúc tạo';
comment on column sponsor_members.updated_by is 'Ai sửa lần cuối';
comment on column sponsor_members.updated_at is 'Sửa lần cuối lúc nào';
comment on table sponsor_groups is 'Nhóm (câu lạc bộ) của từng trưởng nhóm: một trưởng nhóm nhiều nhóm. Tên nhóm, trường, trần suất đọc ở sponsor_records, không chép sang đây';
comment on column sponsor_groups.id is 'Khóa chính';
comment on column sponsor_groups.member_id is 'Trưởng nhóm nào phụ trách, một dòng ở sponsor_members';
comment on column sponsor_groups.club_record_id is 'Câu lạc bộ nào, dòng loại club ở sponsor_records. Một câu lạc bộ có thể có hai trưởng nhóm, mỗi người một dòng';
comment on column sponsor_groups.started_at is 'Phụ trách từ lúc nào';
comment on column sponsor_groups.ended_at is 'Phụ trách tới lúc nào. Trống hoặc còn ở phía trước là đang phụ trách';
comment on column sponsor_groups.created_at is 'Lúc tạo dòng';
comment on column sponsor_groups.updated_at is 'Lúc đổi gần nhất';
comment on table students is 'Phần riêng của học viên mà trung tâm ghi, 1 - 1 với accounts. Họ tên, email, ngày thi, mục tiêu đọc ở profiles; gói đã mua ở orders; bài đã học ở learning_records';
comment on column students.id is 'Khóa chính';
comment on column students.account_id is 'Tài khoản đăng nhập của học viên';
comment on column students.student_number is 'Số thứ tự, app hiện thành HV00001';
comment on column students.advisor_id is 'Nhân viên tư vấn đang phụ trách';
comment on column students.source is 'Biết tới trung tâm từ đâu, vd facebook, gioi-thieu';
comment on column students.note is 'Ghi chú nội bộ, học viên không thấy';
comment on column students.created_at is 'Lúc thành học viên';
comment on column students.updated_at is 'Trung tâm sửa lần cuối lúc nào';
comment on table policy_requests is 'Chính sách giảm giá, tài trợ do leader soạn, chờ Giám đốc hoặc Admin duyệt. Đang chờ thì chính sách cũ vẫn chạy. Không xóa dòng nào: đây cũng là nhật ký ai soạn, ai duyệt';
comment on column policy_requests.id is 'Khóa chính';
comment on column policy_requests.kind is 'discount giảm giá (chiến dịch, Early bird, mã giảm giá), sponsorship tài trợ thành viên';
comment on column policy_requests.title is 'Xin đổi gì, người duyệt đọc dòng này';
comment on column policy_requests.data is 'Nội dung xin đổi. discount: cu, moi theo từng khóa nội dung. sponsorship: act và tham số của lệnh tài trợ';
comment on column policy_requests.status is 'pending chờ duyệt, approved đã duyệt, rejected từ chối, withdrawn người soạn rút lại';
comment on column policy_requests.requested_by is 'Tài khoản của người soạn: nhân viên hoặc Leader tài trợ';
comment on column policy_requests.reviewed_by is 'Tài khoản của người duyệt. Trống khi vào bằng mật khẩu máy chủ, xem reviewer_name';
comment on column policy_requests.reviewer_name is 'Tên người duyệt lúc duyệt';
comment on column policy_requests.review_note is 'Lời nhắn của người duyệt cho người soạn';
comment on column policy_requests.reviewed_at is 'Lúc duyệt, từ chối hoặc rút lại';
comment on column policy_requests.created_at is 'Lúc gửi duyệt';
