CREATE SCHEMA IF NOT EXISTS routine_tracker;

CREATE EXTENSION IF NOT EXISTS citext;

CREATE OR REPLACE FUNCTION routine_tracker.set_updated_at()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

CREATE TABLE routine_tracker.users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email citext UNIQUE NOT NULL,
  display_name text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE routine_tracker.categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES routine_tracker.users(id) ON DELETE CASCADE,
  name text NOT NULL,
  color text NOT NULL DEFAULT '#3b82f6',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, name)
);

CREATE TABLE routine_tracker.routines (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES routine_tracker.users(id) ON DELETE CASCADE,
  category_id uuid REFERENCES routine_tracker.categories(id) ON DELETE SET NULL,
  title text NOT NULL,
  notes text,
  is_active boolean NOT NULL DEFAULT true,
  sort_order int NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT routines_title_not_blank CHECK (length(trim(title)) > 0),
  UNIQUE (user_id, title)
);

CREATE TABLE routine_tracker.routine_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  routine_id uuid NOT NULL REFERENCES routine_tracker.routines(id) ON DELETE CASCADE,
  log_date date NOT NULL,
  completed boolean NOT NULL DEFAULT false,
  completed_at timestamptz,
  notes text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (routine_id, log_date)
);

CREATE INDEX idx_routines_user_id ON routine_tracker.routines (user_id);
CREATE INDEX idx_routines_category_id ON routine_tracker.routines (category_id);
CREATE INDEX idx_routine_logs_routine_id ON routine_tracker.routine_logs (routine_id);
CREATE INDEX idx_routine_logs_date ON routine_tracker.routine_logs (log_date);

CREATE TRIGGER trg_users_updated_at BEFORE UPDATE ON routine_tracker.users
  FOR EACH ROW EXECUTE FUNCTION routine_tracker.set_updated_at();
CREATE TRIGGER trg_categories_updated_at BEFORE UPDATE ON routine_tracker.categories
  FOR EACH ROW EXECUTE FUNCTION routine_tracker.set_updated_at();
CREATE TRIGGER trg_routines_updated_at BEFORE UPDATE ON routine_tracker.routines
  FOR EACH ROW EXECUTE FUNCTION routine_tracker.set_updated_at();
CREATE TRIGGER trg_routine_logs_updated_at BEFORE UPDATE ON routine_tracker.routine_logs
  FOR EACH ROW EXECUTE FUNCTION routine_tracker.set_updated_at();
