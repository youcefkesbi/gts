create table if not exists travel_groups (
  id serial primary key,
  name text not null unique,
  travel_date date not null,
  created_at timestamptz not null default now()
);

create table if not exists questions (
  id serial primary key,
  text_ar text not null,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists feedback_submissions (
  id serial primary key,
  group_id integer not null references travel_groups(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists answers (
  id serial primary key,
  submission_id integer not null references feedback_submissions(id) on delete cascade,
  question_id integer not null references questions(id) on delete cascade,
  answer_text text not null,
  created_at timestamptz not null default now()
);

create index if not exists answers_question_id_idx on answers(question_id);
create index if not exists answers_submission_id_idx on answers(submission_id);
create index if not exists feedback_submissions_group_id_idx on feedback_submissions(group_id);

insert into questions (text_ar, sort_order)
select * from (values
  ('ما رأيك في شركات الطيران؟', 1),
  ('ما رأيك في الطعام؟', 2),
  ('ما رأيك في الفندق والإقامة؟', 3),
  ('ما رأيك في النقل والتنقلات؟', 4),
  ('ما رأيك في تنظيم البرنامج والإرشاد؟', 5)
) as v(text_ar, sort_order)
where not exists (select 1 from questions limit 1);

insert into travel_groups (name, travel_date)
select * from (values
  ('مجموعة 1/11/2026', date '2026-11-01'),
  ('مجموعة 15/12/2026', date '2026-12-15'),
  ('مجموعة 20/01/2027', date '2027-01-20')
) as v(name, travel_date)
where not exists (select 1 from travel_groups limit 1);
