ALTER TABLE public.client_inquiries ADD COLUMN IF NOT EXISTS status text NOT NULL DEFAULT 'new' CHECK (status IN ('new','replied','archived'));
ALTER TABLE public.client_inquiries ADD COLUMN IF NOT EXISTS notes text;
GRANT UPDATE ON public.client_inquiries TO authenticated;
CREATE POLICY "Admins update inquiries" ON public.client_inquiries FOR UPDATE TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));