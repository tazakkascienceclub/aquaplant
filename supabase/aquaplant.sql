-- Skema backend aquaplant.scientaz.id. Sudah diterapkan ke proyek Supabase "Website science"
-- (ref rxfmwgubbmwlyxeefbdk) sebagai migrasi "aquaplant_backend". File ini sebagai catatan/cadangan.

create table if not exists public.aquaplant_testimoni (
  id         bigint generated always as identity primary key,
  nama       text check (nama is null or char_length(btrim(nama)) between 2 and 60),
  peran      text check (peran is null or char_length(peran) <= 60),
  pesan      text not null check (char_length(btrim(pesan)) between 20 and 600),
  bahasa     text not null default 'id' check (bahasa in ('id','en','ar')),
  status     text not null default 'menunggu' check (status in ('menunggu','disetujui','ditolak')),
  created_at timestamptz not null default now()
);
comment on column public.aquaplant_testimoni.nama is 'NULL = tampil sebagai Anonim';
create index if not exists aquaplant_testimoni_status_idx on public.aquaplant_testimoni (status, created_at desc);
alter table public.aquaplant_testimoni enable row level security;
create policy "aquaplant testimoni disetujui dibaca publik" on public.aquaplant_testimoni
  for select to anon, authenticated using (status = 'disetujui');
create policy "aquaplant testimoni kirim sebagai menunggu" on public.aquaplant_testimoni
  for insert to anon, authenticated with check (status = 'menunggu');
revoke all on public.aquaplant_testimoni from anon, authenticated;
grant select (id, nama, peran, pesan, bahasa, created_at) on public.aquaplant_testimoni to anon, authenticated;
grant insert (nama, peran, pesan, bahasa) on public.aquaplant_testimoni to anon, authenticated;

-- Rem spam: maks. 20 kiriman per 10 menit.
create or replace function public.aquaplant_batas_kiriman()
returns trigger language plpgsql security definer set search_path = '' as $$
declare n int;
begin
  select count(*) into n from public.aquaplant_testimoni where created_at > now() - interval '10 minutes';
  if n >= 20 then
    raise exception 'Terlalu banyak kiriman, coba lagi beberapa menit lagi' using errcode = 'P0001';
  end if;
  return new;
end $$;
revoke all on function public.aquaplant_batas_kiriman() from public, anon, authenticated;
create trigger aquaplant_testimoni_batas before insert on public.aquaplant_testimoni
  for each row execute function public.aquaplant_batas_kiriman();
