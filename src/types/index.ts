import type { Timestamp } from 'firebase/firestore';
import type React from 'react';

export interface UserProfile {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
  role: 'admin' | 'user' | 'guest';
}

export interface Article {
  id: string;
  titulo: string;
  descricao: string;
  setor?: string;
  armario?: string;
  criadorId: string;
  criadorEmail: string;
  dataCriacao: Timestamp;
  ultimaEdicao: Timestamp;
  fontes?: string[];
}

export interface ArticleHistory {
  id: string;
  docId: string;
  editorId: string;
  editorEmail: string;
  dataEdicao: Timestamp;
  sumario: string;
  tituloAnterior: string;
  descricaoAnterior: string;
}

export interface Contribution {
  tipo: 'Criação de Artigo' | 'Edição de Artigo';
  titulo: string;
  data: Date;
  docId: string;
}

export interface WindowInstance {
  id: string;
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  content: React.ReactNode;
  zIndex: number;
  position: { x: number; y: number };
  size: { width: number | string; height: number | string };
}
