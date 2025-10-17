'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { performAdvancedSearch } from '@/app/actions/search';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Sparkles } from 'lucide-react';
import { formatTimestamp } from '@/lib/utils';
import type { Timestamp } from 'firebase/firestore';


const formSchema = z.object({
  query: z.string().min(5, 'A busca deve ter pelo menos 5 caracteres.'),
});

interface SearchResult {
    id: string;
    title?: string;
    description?: string;
    timestamp?: Timestamp;
    [key: string]: any;
}

export default function AdvancedSearchWindow() {
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [searched, setSearched] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { query: '' },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSearching(true);
    setSearched(true);
    const searchResults = await performAdvancedSearch(values.query);
    setResults(searchResults);
    setIsSearching(false);
  }

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b">
        <h2 className="text-xl font-bold flex items-center gap-2"><Sparkles className="text-primary"/> Busca com Inteligência Artificial</h2>
        <p className="text-sm text-muted-foreground">
            Descreva o que você procura em linguagem natural. A IA traduzirá sua busca.
        </p>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="flex items-start gap-2 mt-4">
            <FormField
              control={form.control}
              name="query"
              render={({ field }) => (
                <FormItem className="flex-grow">
                  <FormControl>
                    <Input placeholder="Ex: artigos sobre filosofia grega escritos por admin@example.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isSearching}>
              {isSearching ? 'Buscando...' : 'Buscar'}
            </Button>
          </form>
        </Form>
      </div>
      <ScrollArea className="flex-grow">
        <div className="p-4">
          {isSearching ? (
             <div className="space-y-4">
                {[...Array(3)].map((_, i) => (
                    <Card key={i}>
                        <CardHeader>
                            <Skeleton className="h-6 w-3/4" />
                        </CardHeader>
                        <CardContent className="space-y-2">
                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-4 w-2/3" />
                        </CardContent>
                    </Card>
                ))}
             </div>
          ) : searched && results.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-muted-foreground">Nenhum resultado encontrado para sua busca.</p>
            </div>
          ) : results.length > 0 ? (
            <div className="space-y-4">
              {results.map((result) => (
                <Card key={result.id}>
                  <CardHeader>
                    <CardTitle>{result.title || 'Título Indisponível'}</CardTitle>
                    <CardDescription>ID: {result.id}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm line-clamp-3">{result.description || 'Sem descrição.'}</p>
                    <p className="text-xs text-muted-foreground mt-2">
                        Criado em: {formatTimestamp(result.timestamp)}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
             <div className="text-center py-16">
              <p className="text-muted-foreground">Insira uma busca acima para ver os resultados.</p>
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
