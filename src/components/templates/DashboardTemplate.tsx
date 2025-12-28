"use client"

import { DashboardLayout } from '@/components/layouts';

interface DashboardTemplateProps {
  children: React.ReactNode;
}

/**
 * Dashboard Template
 * Wraps pages that need the dashboard layout with sidebar navigation
 */
export default function DashboardTemplate({ children }: DashboardTemplateProps) {
  return (
    <DashboardLayout>
      {children}
    </DashboardLayout>
  );
}
