'use server';

import { db } from '@/lib/firebase';
import type { Article, ArticleHistory, Contribution } from '@/types';
import {
  collection,
  addDoc,
  getDocs,
  getDoc,
  doc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  serverTimestamp,
  Timestamp,
} from 'firebase/firestore';
import { revalidatePath } from 'next/cache';

// Fetch all articles
export async function getArticles(filters: { title?: string; description?: string; uid?: string } = {}): Promise<Article[]> {
  try {
    const articlesRef = collection(db, 'materias');
    let q = query(articlesRef, orderBy('ultimaEdicao', 'desc'));
    
    // Server-side filtering would go here if complex.
    // For this implementation, we fetch and then filter.
    // This is less efficient for large datasets but simpler for the demo.
    
    const querySnapshot = await getDocs(q);
    const articles = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Article));

    // Client-side like filtering on server
    let filteredArticles = articles;
    if (filters.uid) {
        const docSnap = await getDoc(doc(db, 'materias', filters.uid));
        return docSnap.exists() ? [{ id: docSnap.id, ...docSnap.data() } as Article] : [];
    }
    if (filters.title) {
        filteredArticles = filteredArticles.filter(a => a.titulo.toLowerCase().includes(filters.title!.toLowerCase()));
    }
    if (filters.description) {
        filteredArticles = filteredArticles.filter(a => a.descricao.toLowerCase().includes(filters.description!.toLowerCase()));
    }
    
    return filteredArticles;
  } catch (error) {
    console.error('Error getting articles:', error);
    return [];
  }
}

// Fetch a single article by ID
export async function getArticleById(id: string): Promise<Article | null> {
    try {
        const docRef = doc(db, 'materias', id);
        const docSnap = await getDoc(docRef);
        if(docSnap.exists()){
            return { id: docSnap.id, ...docSnap.data() } as Article;
        }
        return null;
    } catch(error) {
        console.error("Error getting article by ID", error);
        return null;
    }
}

// Create a new article
export async function createArticle(data: {
  titulo: string;
  descricao: string;
  setor: string;
  armario: string;
  criadorId: string;
  criadorEmail: string;
}): Promise<{ success: boolean, error?: string }> {
  try {
    await addDoc(collection(db, 'materias'), {
      ...data,
      dataCriacao: serverTimestamp(),
      ultimaEdicao: serverTimestamp(),
      fontes: []
    });
    revalidatePath('/');
    return { success: true };
  } catch (error) {
    console.error('Error creating article:', error);
    return { success: false, error: (error as Error).message };
  }
}

// Update an article
export async function updateArticle(id: string, data: {
    titulo: string;
    descricao: string;
    sumario: string;
    editorId: string;
    editorEmail: string;
    tituloAnterior: string;
    descricaoAnterior: string;
}): Promise<{ success: boolean, error?: string }> {
    try {
        const articleRef = doc(db, 'materias', id);
        await updateDoc(articleRef, {
            titulo: data.titulo,
            descricao: data.descricao,
            ultimaEdicao: serverTimestamp(),
        });

        await addDoc(collection(db, 'historico'), {
            docId: id,
            editorId: data.editorId,
            editorEmail: data.editorEmail,
            dataEdicao: serverTimestamp(),
            sumario: data.sumario,
            tituloAnterior: data.tituloAnterior,
            descricaoAnterior: data.descricaoAnterior,
        });

        revalidatePath('/');
        return { success: true };
    } catch (error) {
        console.error('Error updating article:', error);
        return { success: false, error: (error as Error).message };
    }
}


// Delete an article
export async function deleteArticle(id: string): Promise<{ success: boolean, error?: string }> {
  try {
    await deleteDoc(doc(db, 'materias', id));
    revalidatePath('/');
    return { success: true };
  } catch (error) {
    console.error('Error deleting article:', error);
    return { success: false, error: (error as Error).message };
  }
}

// Get article history
export async function getArticleHistory(articleId: string): Promise<ArticleHistory[]> {
    try {
        const historyRef = collection(db, 'historico');
        const q = query(historyRef, where('docId', '==', articleId), orderBy('dataEdicao', 'desc'));
        const querySnapshot = await getDocs(q);
        return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as ArticleHistory));
    } catch (error) {
        console.error('Error getting article history:', error);
        return [];
    }
}

// Get user contributions
export async function getUserContributions(userId: string): Promise<Contribution[]> {
    try {
        const creationsQuery = query(collection(db, 'materias'), where('criadorId', '==', userId));
        const editsQuery = query(collection(db, 'historico'), where('editorId', '==', userId));

        const [creationsSnapshot, editsSnapshot] = await Promise.all([
            getDocs(creationsQuery),
            getDocs(editsQuery)
        ]);

        const contributions: Contribution[] = [];

        creationsSnapshot.forEach(doc => {
            const data = doc.data() as Article;
            contributions.push({
                tipo: 'Criação de Artigo',
                titulo: data.titulo,
                data: (data.dataCriacao as Timestamp).toDate(),
                docId: doc.id
            });
        });

        editsSnapshot.forEach(doc => {
            const data = doc.data() as ArticleHistory;
            contributions.push({
                tipo: 'Edição de Artigo',
                titulo: data.tituloAnterior || 'Título não disponível',
                data: (data.dataEdicao as Timestamp).toDate(),
                docId: data.docId
            });
        });
        
        return contributions.sort((a, b) => b.data.getTime() - a.data.getTime());

    } catch (error) {
        console.error('Error getting user contributions:', error);
        return [];
    }
}
