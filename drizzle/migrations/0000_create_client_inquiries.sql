CREATE TABLE public.client_inquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  company TEXT,
  email TEXT NOT NULL,
  service TEXT NOT NULL,
  message TEXT NOT NULL,
  wants_meeting BOOLEAN NOT NULL DEFAULT false,
  preferred_time TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

GRANT INSERT ON public.client_inquiries TO anon;
GRANT ALL ON public.client_inquiries TO service_role;

ALTER TABLE public.client_inquiries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit an inquiry"
ON public.client_inquiries
FOR INSERT
TO anon
WITH CHECK (true);