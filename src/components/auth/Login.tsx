'use client';

import { useAuth } from '@/hooks/use-auth';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { GoogleIcon } from '@/components/ui/icons';

export default function Login() {
  const { login } = useAuth();

  return (
    <div className="flex h-full min-h-screen items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md shadow-2xl">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold tracking-tight text-primary">
            Desktop Wiki Zero
          </CardTitle>
          <CardDescription className="pt-2">
            Use sua conta Google para continuar.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button
            onClick={login}
            className="w-full h-12 text-base bg-[#4285F4] hover:bg-[#357ae8] text-white"
          >
            <GoogleIcon className="mr-3 h-6 w-6" />
            Entrar com Google
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
