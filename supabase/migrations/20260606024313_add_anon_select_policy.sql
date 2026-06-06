-- Allow unauthenticated (anon key) reads so the dashboard works without user auth
CREATE POLICY "courses_anon_select" ON courses FOR SELECT
  TO anon USING (true);
