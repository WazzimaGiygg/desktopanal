'use client'

import type { Article } from '@/types';
import { formatTimestamp } from '@/lib/utils';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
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

interface ArticleViewerProps {
  article: Article;
  onEdit: () => void;
  onHistory: () => void;
  onDelete: () => void;
  isAdmin: boolean;
}

export default function ArticleViewer({ article, onEdit, onHistory, onDelete, isAdmin }: ArticleViewerProps) {
  return (
    <ScrollArea className="h-full">
      <div className="p-6">
        <div className="pb-4">
          <h1 className="text-3xl font-bold tracking-tight">{article.titulo}</h1>
          <p className="text-sm text-muted-foreground">UID: {article.id}</p>
        </div>
        
        <div className="flex items-center gap-2 mb-4">
            <Button size="sm" onClick={onEdit}>Editar</Button>
            <Button size="sm" variant="outline" onClick={onHistory}>Histórico</Button>
            {isAdmin && (
                <AlertDialog>
                    <AlertDialogTrigger asChild>
                        <Button size="sm" variant="destructive">Remover</Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                        <AlertDialogHeader>
                        <AlertDialogTitle>Você tem certeza?</AlertDialogTitle>
                        <AlertDialogDescription>
                            Essa ação não pode ser desfeita. Isso irá remover permanentemente o artigo.
                        </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                        <AlertDialogCancel>Cancelar</AlertDialogCancel>
                        <AlertDialogAction onClick={onDelete}>Continuar</AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
            )}
        </div>

        <Separator />

        <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm my-4">
            <div><strong>Criado por:</strong> {article.criadorEmail}</div>
            <div><strong>Data de Criação:</strong> {formatTimestamp(article.dataCriacao)}</div>
            <div><strong>Setor:</strong> {article.setor || 'N/A'}</div>
            <div><strong>Última Edição:</strong> {formatTimestamp(article.ultimaEdicao)}</div>
            <div><strong>Idioma:</strong> {article.armario || 'N/A'}</div>
        </div>

        <Separator />

        <div className="prose prose-sm dark:prose-invert max-w-none mt-4">
            <h2 className="text-xl font-semibold">Descrição</h2>
            <div dangerouslySetInnerHTML={{ __html: article.descricao.replace(/\n/g, '<br />') }} />
        </div>
        
        {article.fontes && article.fontes.length > 0 && (
            <div className="prose prose-sm dark:prose-invert max-w-none mt-6">
                <h3 className="font-semibold">Fontes</h3>
                <ul>
                    {article.fontes.map((fonte, index) => (
                        <li key={index}>{fonte}</li>
                    ))}
                </ul>
            </div>
        )}
      </div>
    </ScrollArea>
  );
}
