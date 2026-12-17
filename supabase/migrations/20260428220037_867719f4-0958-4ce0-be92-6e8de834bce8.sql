-- Explicit deny-all policies for clarity. The service role used by the edge function bypasses RLS.
CREATE POLICY "Deny all public select" ON public.contact_submissions FOR SELECT TO anon, authenticated USING (false);
CREATE POLICY "Deny all public insert" ON public.contact_submissions FOR INSERT TO anon, authenticated WITH CHECK (false);
CREATE POLICY "Deny all public update" ON public.contact_submissions FOR UPDATE TO anon, authenticated USING (false);
CREATE POLICY "Deny all public delete" ON public.contact_submissions FOR DELETE TO anon, authenticated USING (false);