-- One profile per Identity user: the name and picture chosen during onboarding.
CREATE TABLE IF NOT EXISTS profiles (
  user_id      text PRIMARY KEY,
  name         text NOT NULL,
  avatar_type  text,
  avatar_data  text, -- base64 PNG or JPEG, at most 250 KB before encoding
  created_at   timestamptz NOT NULL DEFAULT now(),
  updated_at   timestamptz NOT NULL DEFAULT now()
);

-- One check-in per user per local calendar day.
CREATE TABLE IF NOT EXISTS mood_entries (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     text NOT NULL,
  entry_date  date NOT NULL,
  mood        smallint NOT NULL CHECK (mood BETWEEN -2 AND 2),
  feelings    text[] NOT NULL DEFAULT '{}',
  journal     text NOT NULL CHECK (char_length(journal) <= 150),
  sleep       smallint NOT NULL CHECK (sleep BETWEEN 0 AND 4),
  created_at  timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, entry_date)
);

CREATE INDEX IF NOT EXISTS mood_entries_user_date ON mood_entries (user_id, entry_date DESC);
