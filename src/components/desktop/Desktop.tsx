'use client';

import DesktopBackground from './DesktopBackground';
import DesktopIcon from './DesktopIcon';
import WindowManager from './WindowManager';
import { useWindows } from '@/hooks/use-windows';
import { useAuth } from '@/hooks/use-auth';
import ArticleListWindow from '@/components/windows/ArticleListWindow';
import ArticleCreatorWindow from '@/components/windows/ArticleCreatorWindow';
import ContributionsWindow from '@/components/windows/ContributionsWindow';
import AdvancedSearchWindow from '@/components/windows/AdvancedSearchWindow';
import { Newspaper, FilePlus, History, Sparkles, LogOut } from 'lucide-react';
import { Button } from '../ui/button';

export default function Desktop() {
  const { openWindow } = useWindows();
  const { logout, user } = useAuth();
  
  const icons = [
    {
      id: 'articles',
      label: 'Artigos',
      icon: Newspaper,
      content: <ArticleListWindow />,
      size: { width: 800, height: 600 }
    },
    {
      id: 'create-article',
      label: 'Novo Artigo',
      icon: FilePlus,
      content: <ArticleCreatorWindow />,
      size: { width: 700, height: 750 }
    },
    {
      id: 'my-contributions',
      label: 'Contribuições',
      icon: History,
      content: <ContributionsWindow />,
      size: { width: 600, height: 500 }
    },
    {
      id: 'ai-search',
      label: 'Busca IA',
      icon: Sparkles,
      content: <AdvancedSearchWindow />,
      size: { width: 900, height: 700 }
    },
  ];

  return (
    <div className="relative h-full w-full">
      <DesktopBackground />
      <div className="absolute inset-0 flex flex-col p-4">
        <div className="grid grid-cols-[repeat(auto-fill,minmax(6rem,1fr))] grid-rows-[repeat(auto-fill,minmax(6rem,1fr))] gap-2">
          {icons.map(({ id, label, icon, content, size }) => (
            <DesktopIcon
              key={id}
              label={label}
              icon={icon}
              onClick={() => openWindow({ id, title: label, icon, content, size })}
            />
          ))}
        </div>
      </div>
      
      <div className="absolute bottom-4 right-4">
        <Button onClick={logout} variant="ghost" className="text-white hover:bg-white/10 hover:text-white">
          <LogOut className="mr-2 h-5 w-5" /> Sair
        </Button>
      </div>

      <WindowManager />
    </div>
  );
}
