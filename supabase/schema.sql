-- =====================================================================
-- Classmate (Student Academic Planner) — Supabase Postgres Schema + RLS
-- Paste and run this entire script in your Supabase SQL Editor.
-- =====================================================================

-- 1. Student Profiles (linked 1-to-1 with Supabase Auth users)
CREATE TABLE IF NOT EXISTS public.profiles (
  id         UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name  TEXT NOT NULL,
  index_no   TEXT,
  level      TEXT DEFAULT 'Level 300 · University',
  email      TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Class Timetable
CREATE TABLE IF NOT EXISTS public.classes (
  id          BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id     UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  subject     TEXT NOT NULL,
  day_of_week TEXT NOT NULL DEFAULT 'Monday',
  start_time  TEXT NOT NULL DEFAULT '08:00',
  venue       TEXT NOT NULL DEFAULT 'Venue TBC',
  lecturer    TEXT NOT NULL DEFAULT '',
  color       TEXT NOT NULL DEFAULT 'blue',
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Examinations
CREATE TABLE IF NOT EXISTS public.exams (
  id         BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id    UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  subject    TEXT NOT NULL,
  exam_date  DATE,
  venue      TEXT NOT NULL DEFAULT 'Main Hall',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Academic Tasks & Assignments (Stories #2 - #8)
CREATE TABLE IF NOT EXISTS public.tasks (
  id         BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id    UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title      TEXT NOT NULL,
  course     TEXT NOT NULL DEFAULT '',
  due_date   DATE,
  priority   TEXT NOT NULL DEFAULT 'Medium',
  completed  BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Safe migration if tasks table already existed without course/priority
ALTER TABLE public.tasks ADD COLUMN IF NOT EXISTS course   TEXT NOT NULL DEFAULT '';
ALTER TABLE public.tasks ADD COLUMN IF NOT EXISTS priority TEXT NOT NULL DEFAULT 'Medium';

-- =====================================================================
-- Row Level Security (RLS)
-- Each student can only read and modify their own records.
-- =====================================================================
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.classes  ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.exams    ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tasks    ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users manage own profile" ON public.profiles;
CREATE POLICY "Users manage own profile"
  ON public.profiles FOR ALL
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS "Users manage own classes" ON public.classes;
CREATE POLICY "Users manage own classes"
  ON public.classes FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users manage own exams" ON public.exams;
CREATE POLICY "Users manage own exams"
  ON public.exams FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users manage own tasks" ON public.tasks;
CREATE POLICY "Users manage own tasks"
  ON public.tasks FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- =====================================================================
-- Trigger: auto-create profile row when a new user signs up
-- =====================================================================
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, index_no, level, email)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', 'Student'),
    NEW.raw_user_meta_data->>'index_no',
    COALESCE(NEW.raw_user_meta_data->>'level', 'Level 300 · University'),
    NEW.email
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
