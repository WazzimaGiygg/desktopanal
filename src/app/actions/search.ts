'use server';

import { advancedArticleSearch } from '@/ai/flows/advanced-article-search';
import { db } from '@/lib/firebase';
import { collection, getDocs, query, where, orderBy } from 'firebase/firestore';

// Note: The GenAI flow is designed for 'articlesdoc' collection as per the original HTML script.
// This might be different from the 'materias' collection used elsewhere.
// We will query 'articlesdoc' as intended by the flow's context.

interface ArticleDoc {
  id: string;
  [key: string]: any;
}

export async function performAdvancedSearch(complexQuery: string): Promise<ArticleDoc[]> {
  try {
    if (!complexQuery.trim()) {
      return [];
    }
    
    // 1. Use AI to translate the complex query
    const { searchTerms } = await advancedArticleSearch({ query: complexQuery });
    
    // For demo purposes, the AI might return a simple string.
    // A real implementation would parse this into structured query parameters.
    // Let's assume the AI gives us keywords to search for in titles or descriptions.
    
    // 2. Query Firestore with the translated terms
    // The original HTML's search logic was complex, searching across many fields.
    // We'll simplify here by searching the 'title' field in 'articlesdoc'.
    
    const articlesRef = collection(db, 'articlesdoc');
    
    // A simple search where title contains the search term. 
    // Firestore is limited in text search, this is a basic implementation.
    // For production, a dedicated search service like Algolia or Elasticsearch is recommended.
    const q = query(
        articlesRef,
        where('title', '>=', searchTerms),
        where('title', '<=', searchTerms + '\uf8ff'),
        orderBy('title')
    );

    const querySnapshot = await getDocs(q);
    
    const results: ArticleDoc[] = [];
    querySnapshot.forEach((doc) => {
      results.push({ id: doc.id, ...doc.data() });
    });

    return results;

  } catch (error) {
    console.error("Error performing advanced search:", error);
    // Return an empty array or throw an error to be handled by the client
    return [];
  }
}
