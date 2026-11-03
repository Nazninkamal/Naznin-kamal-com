drop policy "Anyone can submit an inquiry" on public.client_inquiries;
create policy "Anyone can submit an inquiry" on public.client_inquiries for insert to anon, authenticated with check (true);
grant insert on public.client_inquiries to authenticated;