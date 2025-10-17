'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { createArticle } from '@/app/actions/articles';
import { useAuth } from '@/hooks/use-auth';
import { useWindows } from '@/hooks/use-windows';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { ScrollArea } from '@/components/ui/scroll-area';

const formSchema = z.object({
  titulo: z.string().min(3, 'O título deve ter pelo menos 3 caracteres.'),
  setor: z.string().min(1, 'Por favor, selecione uma categoria.'),
  armario: z.string().min(1, 'Por favor, selecione um idioma.'),
  descricao: z.string().min(10, 'A descrição deve ter pelo menos 10 caracteres.'),
});

export default function ArticleCreatorWindow() {
  const { user } = useAuth();
  const { closeWindow } = useWindows();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      titulo: '',
      setor: '',
      armario: '',
      descricao: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    if (!user) {
      toast({ variant: 'destructive', title: 'Erro de Autenticação', description: 'Você precisa estar logado para criar um artigo.' });
      return;
    }

    const result = await createArticle({
      ...values,
      criadorId: user.uid,
      criadorEmail: user.email || 'Anônimo',
    });

    if (result.success) {
      toast({ title: 'Sucesso!', description: 'Artigo criado.' });
      form.reset();
      closeWindow('create-article');
    } else {
      toast({ variant: 'destructive', title: 'Erro', description: result.error || 'Não foi possível criar o artigo.' });
    }
  }

  return (
    <ScrollArea className="h-full">
      <div className="p-6">
        <h2 className="text-2xl font-bold mb-4">Criar Novo Artigo</h2>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="titulo"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Título</FormLabel>
                  <FormControl>
                    <Input placeholder="Título do artigo" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="setor"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Setor / Categoria</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione uma categoria" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {['Últimas Notícias', 'Arte', 'Biografias', 'Ciência', 'Filosofia', 'Geografia', 'História', 'Matemática', 'Sociedade', 'Tecnologia'].map(cat => (
                        <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="armario"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Idioma</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione um idioma" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {['Português', 'Inglês', 'Espanhol'].map(lang => (
                        <SelectItem key={lang} value={lang}>{lang}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="descricao"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Descrição</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Conteúdo do artigo..." {...field} rows={15} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="flex gap-2">
                <Button type="submit" disabled={form.formState.isSubmitting}>
                    {form.formState.isSubmitting ? 'Criando...' : 'Criar Artigo'}
                </Button>
                <Button type="button" variant="outline" onClick={() => closeWindow('create-article')}>
                    Cancelar
                </Button>
            </div>
          </form>
        </Form>
      </div>
    </ScrollArea>
  );
}
