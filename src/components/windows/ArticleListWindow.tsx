'use client';

import { useState, useEffect, useMemo, useTransition } from 'react';
import { getArticles } from '@/app/actions/articles';
import { useWindows } from '@/hooks/use-windows';
import type { Article } from '@/types';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Skeleton } from '@/components/ui/skeleton';
import { formatTimestamp } from '@/lib/utils';
import ArticleViewer from './ArticleViewer';
import { useAuth } from '@/hooks/use-auth';
import { Button } from '../ui/button';
import { deleteArticle } from '@/app/actions/articles';
import { useToast } from '@/hooks/use-toast';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

export default function ArticleListWindow() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [isPending, startTransition] = useTransition();
  const { user } = useAuth();
  const { toast } = useToast();

  const fetchArticles = async () => {
    setIsLoading(true);
    const fetchedArticles = await getArticles();
    setArticles(fetchedArticles);
    setIsLoading(false);
  };

  useEffect(() => {
    fetchArticles();
  }, []);

  const filteredArticles = useMemo(() => {
    if (!searchTerm) return articles;
    return articles.filter(
      (article) =>
        article.titulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
        article.descricao.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [articles, searchTerm]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    startTransition(() => {
      setSearchTerm(e.target.value);
    });
  };

  const handleSelectArticle = (article: Article) => {
    setSelectedArticle(article);
  };
  
  const handleDelete = async (articleId: string) => {
    const result = await deleteArticle(articleId);
    if(result.success) {
        toast({ title: "Sucesso", description: "Artigo removido." });
        setSelectedArticle(null);
        fetchArticles();
    } else {
        toast({ variant: "destructive", title: "Erro", description: "Não foi possível remover o artigo." });
    }
  }

  return (
    <div className="flex h-full bg-background">
      <div className="w-1/3 border-r">
        <div className="p-2 border-b">
          <Input
            placeholder="Buscar artigos..."
            value={searchTerm}
            onChange={handleSearchChange}
          />
        </div>
        <ScrollArea className="h-[calc(100%-49px)]">
          {isLoading || isPending ? (
            <div className="p-2 space-y-2">
              {[...Array(10)].map((_, i) => (
                <div key={i} className="p-2">
                  <Skeleton className="h-4 w-3/4 mb-1" />
                  <Skeleton className="h-3 w-1/2" />
                </div>
              ))}
            </div>
          ) : (
            filteredArticles.map((article) => (
              <div
                key={article.id}
                className={`p-3 border-b cursor-pointer hover:bg-muted ${selectedArticle?.id === article.id ? 'bg-muted' : ''}`}
                onClick={() => handleSelectArticle(article)}
              >
                <h3 className="font-semibold truncate">{article.titulo}</h3>
                <p className="text-sm text-muted-foreground">
                  ID: {article.id}
                </p>
              </div>
            ))
          )}
        </ScrollArea>
      </div>
      <div className="w-2/3">
        {selectedArticle ? (
          <ArticleViewer 
            article={selectedArticle} 
            onEdit={() => { /* Logic to open editor window */ }}
            onHistory={() => { /* Logic to open history window */ }}
            onDelete={() => handleDelete(selectedArticle.id)}
            isAdmin={user?.role === 'admin'}
          />
        ) : (
          <div className="flex h-full items-center justify-center text-muted-foreground">
            <p>Selecione um artigo na lista para ver os detalhes.</p>
          </div>
        )}
      </div>
    </div>
  );
}
