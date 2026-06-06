import { Suspense } from 'react';
import { supabase } from '@/lib/supabase/server';
import { DashboardShell } from '@/components/dashboard/dashboard-shell';
import { DashboardContent } from '@/components/dashboard/dashboard-content';
import type { Course } from '@/types';

async function DashboardData() {
  const { data, error } = await supabase
    .from('courses')
    .select('id, title, progress, icon_name, created_at')
    .order('created_at', { ascending: true });

  if (error) {
    throw new Error('Failed to load courses');
  }

  return <DashboardContent courses={data as Course[]} />;
}

export default function HomePage() {
  return (
    <DashboardShell>
      <Suspense fallback={null}>
        <DashboardData />
      </Suspense>
    </DashboardShell>
  );
}