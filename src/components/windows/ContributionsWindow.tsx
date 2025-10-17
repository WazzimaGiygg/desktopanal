'use client';

import { useState, useEffect } from 'react';
import { getUserContributions } from '@/app/actions/articles';
import { useAuth } from '@/hooks/use-auth';
import type { Contribution } from '@/types';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function ContributionsWindow() {
  const [contributions, setContributions] = useState<Contribution[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    const fetchContributions = async () => {
      if (!user) return;
      setIsLoading(true);
      const fetchedContributions = await getUserContributions(user.uid);
      setContributions(fetchedContributions);
      setIsLoading(false);
    };

    fetchContributions();
  }, [user]);

  if (isLoading) {
    return (
      <div className="p-4 space-y-3">
        <Skeleton className="h-6 w-1/2" />
        {[...Array(5)].map((_, i) => (
          <Skeleton key={i} className="h-16 w-full" />
        ))}
      </div>
    );
  }

  return (
    <ScrollArea className="h-full">
      <div className="p-4">
        <h2 className="text-xl font-bold mb-4">Minhas Contribuições</h2>
        {contributions.length === 0 ? (
          <p className="text-muted-foreground text-center mt-8">Nenhuma contribuição encontrada.</p>
        ) : (
          <div className="space-y-3">
            {contributions.map((contrib, index) => (
              <Card key={index}>
                <CardHeader className="p-4 flex flex-row items-center justify-between space-y-0">
                  <CardTitle className="text-base font-medium truncate pr-4">{contrib.titulo}</CardTitle>
                  <Badge variant={contrib.tipo === 'Criação de Artigo' ? 'default' : 'secondary'}>
                    {contrib.tipo}
                  </Badge>
                </CardHeader>
                <CardContent className="p-4 pt-0 text-sm text-muted-foreground">
                  <p>Data: {contrib.data.toLocaleDateString('pt-BR')}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </ScrollArea>
  );
}
