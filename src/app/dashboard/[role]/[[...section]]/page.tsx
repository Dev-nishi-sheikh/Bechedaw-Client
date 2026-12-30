'use client';

import { Suspense } from 'react';
import { useParams } from 'next/navigation';
import Dashboard from '@/components/dashboard';

function DashboardRoute() {
  const params = useParams<{ role: string; section?: string[] }>();
  return <Dashboard role={params.role} section={params.section ?? []} />;
}

export default function Page() {
  return <Suspense fallback={<main className="section wrap">Loading dashboard…</main>}><DashboardRoute /></Suspense>;
}
