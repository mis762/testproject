create extension if not exists "pgcrypto";

create type public.app_role as enum ('super_admin', 'admin', 'manager', 'employee');
create type public.attendance_status as enum ('present', 'late', 'absent', 'on_leave');
create type public.leave_status as enum ('pending', 'approved', 'rejected');
create type public.document_type as enum ('aadhaar', 'pan', 'bank_passbook', 'offer_letter', 'salary_slip', 'other');

create table public.companies (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  gstin text,
  address text,
  created_at timestamptz not null default now()
);

create table public.employees (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies(id) on delete cascade,
  auth_user_id uuid references auth.users(id) on delete set null,
  manager_id uuid references public.employees(id) on delete set null,
  employee_code text not null,
  full_name text not null,
  email text not null,
  phone text,
  department text,
  designation text,
  role public.app_role not null default 'employee',
  basic_salary numeric(12, 2) not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  unique (company_id, employee_code),
  unique (company_id, email)
);

create table public.attendance (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies(id) on delete cascade,
  employee_id uuid not null references public.employees(id) on delete cascade,
  work_date date not null default current_date,
  clock_in_at timestamptz,
  clock_out_at timestamptz,
  latitude numeric(10, 7),
  longitude numeric(10, 7),
  selfie_path text,
  status public.attendance_status not null default 'present',
  work_minutes integer not null default 0,
  created_at timestamptz not null default now(),
  unique (employee_id, work_date)
);

create table public.leaves (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies(id) on delete cascade,
  employee_id uuid not null references public.employees(id) on delete cascade,
  leave_type text not null,
  start_date date not null,
  end_date date not null,
  is_half_day boolean not null default false,
  status public.leave_status not null default 'pending',
  approver_id uuid references public.employees(id) on delete set null,
  reason text,
  created_at timestamptz not null default now()
);

create table public.documents (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies(id) on delete cascade,
  employee_id uuid not null references public.employees(id) on delete cascade,
  document_type public.document_type not null,
  storage_path text not null,
  verified_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.payroll (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies(id) on delete cascade,
  employee_id uuid not null references public.employees(id) on delete cascade,
  period_start date not null,
  period_end date not null,
  gross_salary numeric(12, 2) not null default 0,
  pf_amount numeric(12, 2) not null default 0,
  esic_amount numeric(12, 2) not null default 0,
  professional_tax numeric(12, 2) not null default 0,
  tds_amount numeric(12, 2) not null default 0,
  bonus_amount numeric(12, 2) not null default 0,
  overtime_amount numeric(12, 2) not null default 0,
  net_salary numeric(12, 2) not null default 0,
  payslip_path text,
  processed_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.permissions (
  id uuid primary key default gen_random_uuid(),
  role public.app_role not null,
  permission_key text not null,
  unique (role, permission_key)
);

alter table public.companies enable row level security;
alter table public.employees enable row level security;
alter table public.attendance enable row level security;
alter table public.leaves enable row level security;
alter table public.documents enable row level security;
alter table public.payroll enable row level security;
alter table public.permissions enable row level security;

create or replace function public.current_employee()
returns public.employees
language sql
stable
security invoker
set search_path = public
as $$
  select e
  from public.employees e
  where e.auth_user_id = auth.uid()
  limit 1
$$;

create or replace function public.current_company_id()
returns uuid
language sql
stable
security invoker
set search_path = public
as $$
  select (public.current_employee()).company_id
$$;

create or replace function public.current_role()
returns public.app_role
language sql
stable
security invoker
set search_path = public
as $$
  select (public.current_employee()).role
$$;

create policy "users can read their company"
on public.companies for select
to authenticated
using (id = public.current_company_id() or public.current_role() = 'super_admin');

create policy "company employees are visible by role"
on public.employees for select
to authenticated
using (
  auth_user_id = auth.uid()
  or public.current_role() in ('super_admin', 'admin')
  or manager_id = (public.current_employee()).id
);

create policy "admins manage company employees"
on public.employees for all
to authenticated
using (company_id = public.current_company_id() and public.current_role() in ('super_admin', 'admin'))
with check (company_id = public.current_company_id() and public.current_role() in ('super_admin', 'admin'));

create policy "employees read own attendance"
on public.attendance for select
to authenticated
using (
  employee_id = (public.current_employee()).id
  or public.current_role() in ('super_admin', 'admin')
);

create policy "employees clock own attendance"
on public.attendance for insert
to authenticated
with check (employee_id = (public.current_employee()).id and company_id = public.current_company_id());

create policy "leave access by owner and approvers"
on public.leaves for select
to authenticated
using (
  employee_id = (public.current_employee()).id
  or approver_id = (public.current_employee()).id
  or public.current_role() in ('super_admin', 'admin')
);

create policy "employees apply leave"
on public.leaves for insert
to authenticated
with check (employee_id = (public.current_employee()).id and company_id = public.current_company_id());

create policy "documents visible to owner and admins"
on public.documents for select
to authenticated
using (
  employee_id = (public.current_employee()).id
  or public.current_role() in ('super_admin', 'admin')
);

create policy "payroll visible to employee and payroll admins"
on public.payroll for select
to authenticated
using (
  employee_id = (public.current_employee()).id
  or public.current_role() in ('super_admin', 'admin')
);

insert into public.permissions (role, permission_key)
values
  ('super_admin', 'platform.manage_companies'),
  ('admin', 'employees.manage'),
  ('admin', 'payroll.manage'),
  ('manager', 'team.leave_approve'),
  ('employee', 'self.attendance_clock')
on conflict do nothing;
