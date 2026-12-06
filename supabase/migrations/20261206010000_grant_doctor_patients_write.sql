-- Grant doctors permission to create and update patient records in their hospital.

begin;

insert into public.role_permissions (role_code, permission_code)
values ('doctor', 'patients.write')
on conflict do nothing;

notify pgrst, 'reload schema';

commit;
