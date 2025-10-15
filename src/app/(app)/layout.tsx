'use client';

import AppLayout from '@/components/app-layout';
import { AppStateProvider } from '@/components/providers/app-state-provider';
import Spinner from '@/components/ui/spinner';
import { useUser } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function ProtectedAppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isUserLoading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.replace('/');
    }
  }, [user, isUserLoading, router]);

  if (isUserLoading || !user) {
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
