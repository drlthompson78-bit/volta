CREATE TABLE public.contact_submissions (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name text NOT NULL,
  company text,
  email text NOT NULL,
  phone text,
  service text,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;

-- No public SELECT/UPDATE/DELETE policies — only the service role (used by the edge function) can read/write.
-- We do NOT expose this table to anonymous or authenticated clients directly.
-- The edge function uses the service role key and bypasses RLS.