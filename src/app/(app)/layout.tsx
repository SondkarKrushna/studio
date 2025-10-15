'use client';

import AppLayout from '@/components/app-layout';
import { AppStateProvider } from '@/components/providers/app-state-provider';
import Spinner from '@/components/ui/spinner';
import { useAuth } from '@/hooks/use-auth';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function ProtectedAppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.replace('/');
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <AppStateProvider>
      <AppLayout>{children}</AppLayout>
    </AppStateProvider>
  );
}
