create table obras(
 id bigint generated always as identity primary key,
 creado timestamptz default now(),
 categoria text not null check (categoria in ('solar','cargadores')),
 tipo text, titulo text not null, descripcion text, potencia text,
 etiquetas text[] default '{}', imagenes text[] default '{}', reels text[] default '{}');
alter table obras enable row level security;
create policy "todos ven" on obras for select using (true);
create policy "solo tu gestionas" on obras for all to authenticated using (true) with check (true);
insert into storage.buckets(id,name,public) values('obras','obras',true);
create policy "subir" on storage.objects for insert to authenticated with check (bucket_id='obras');
create policy "borrar" on storage.objects for delete to authenticated using (bucket_id='obras');
