'use client';

import { useAuth } from '@/hooks/use-auth';
import Login from '@/components/auth/Login';
import Desktop from '@/components/desktop/Desktop';
import { Skeleton } from '@/components/ui/skeleton';

export default function Home() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <Skeleton className="h-16 w-16 rounded-full" />
          <Skeleton className="h-4 w-48" />
        </div>
      </div>
    );
  }

  return <main className="h-full">{user ? <Desktop /> : <Login />}</main>;
}
