-- Ejecuta este script en Supabase > SQL Editor

create extension if not exists "uuid-ossp";

create table if not exists aprendices (
  id uuid primary key default uuid_generate_v4(),
  nombre varchar(255) not null,
  creado_en timestamptz not null default now()
);

create table if not exists categorias (
  id uuid primary key default uuid_generate_v4(),
  nombre varchar(255) not null unique,
  color varchar(7) not null default '#6366f1',
  creado_en timestamptz not null default now()
);

create table if not exists temas (
  id uuid primary key default uuid_generate_v4(),
  nombre varchar(255) not null,
  posicion integer not null default 0,
  aprendiz_id uuid not null references aprendices(id) on delete cascade,
  categoria_id uuid references categorias(id) on delete set null,
  creado_en timestamptz not null default now()
);

create index if not exists idx_temas_aprendiz_id on temas(aprendiz_id);
create index if not exists idx_temas_categoria_id on temas(categoria_id);

-- Datos de ejemplo para ver el ranking al cargar la aplicación
insert into aprendices (id, nombre) values
  ('11111111-1111-1111-1111-111111111111', 'María'),
  ('22222222-2222-2222-2222-222222222222', 'Juan');

insert into categorias (id, nombre, color) values
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'Frontend', '#3fd6a0'),
  ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'Backend', '#6366f1');

insert into temas (nombre, posicion, aprendiz_id, categoria_id) values
  ('Java', 1, '11111111-1111-1111-1111-111111111111', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb'),
  ('SQL', 2, '22222222-2222-2222-2222-222222222222', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb'),
  ('JavaScript', 3, '11111111-1111-1111-1111-111111111111', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa'),
  ('Python', 4, '22222222-2222-2222-2222-222222222222', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb'),
  ('C++', 5, '11111111-1111-1111-1111-111111111111', NULL),
  ('PHP', 6, '22222222-2222-2222-2222-222222222222', NULL),
  ('C', 7, '11111111-1111-1111-1111-111111111111', NULL);
