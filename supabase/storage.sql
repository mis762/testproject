insert into storage.buckets (id, name, public)
values
  ('employee-documents', 'employee-documents', false),
  ('attendance-selfies', 'attendance-selfies', false),
  ('salary-slips', 'salary-slips', false)
on conflict (id) do nothing;

create policy "authenticated uploads employee files"
on storage.objects for insert
to authenticated
with check (bucket_id in ('employee-documents', 'attendance-selfies', 'salary-slips'));

create policy "authenticated reads employee files"
on storage.objects for select
to authenticated
using (bucket_id in ('employee-documents', 'attendance-selfies', 'salary-slips'));
