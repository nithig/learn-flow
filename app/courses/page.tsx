import { supabase } from '@/lib/supabase/server';
import { DashboardShell } from '@/components/dashboard/dashboard-shell';
import { CoursesContent } from '@/components/pages/courses-content';
import type { Course } from '@/types';

export default async function CoursesPage() {
  const { data, error } = await supabase
    .from('courses')
    .select('id, title, progress, icon_name, created_at')
    .order('created_at', { ascending: true });

  const courses: Course[] = error ? [] : (data as Course[]);

  return (
    <DashboardShell>
      <CoursesContent courses={courses} />
    </DashboardShell>
  );
}
