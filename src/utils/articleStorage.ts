// Utility for managing articles across the application
// Articles are stored in localStorage for persistence

export interface Article {
  id: string;
  title: string;
  description: string;
  content: string; // Full article content
  photoUrl: string;
  categoryId: string;
  categoryName?: string;
  author: string;
  createdBy?: string; // User ID of the sub-admin who created the article
  section: 'news' | 'editorial' | 'literary' | 'feature' | 'research' | 'sports' | 'layout' | 'cartoonist' | 'photojournalist';
  createdAt: Date;
  views: number;
}

const STORAGE_KEY = 'publication_articles';

// Get all articles from localStorage
export const getArticles = (): Article[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    
    const articles = JSON.parse(stored);
    // Convert date strings back to Date objects
    return articles.map((article: any) => ({
      ...article,
      createdAt: new Date(article.createdAt)
    }));
  } catch (error) {
    console.error('Error getting articles:', error);
    return [];
  }
};

// Get articles for a specific section
export const getArticlesForSection = (section: string): Article[] => {
  const allArticles = getArticles();
  return allArticles.filter(article => article.section === section);
};

// Save an article (called by sub-admin article management)
export const saveArticle = (article: Article): void => {
  const allArticles = getArticles();
  
  // Check if article already exists
  const existingIndex = allArticles.findIndex(art => art.id === article.id);
  
  if (existingIndex >= 0) {
    // Update existing article
    allArticles[existingIndex] = article;
  } else {
    // Add new article
    allArticles.push(article);
  }
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(allArticles));
};

// Delete an article
export const deleteArticle = (articleId: string): void => {
  const allArticles = getArticles();
  const filtered = allArticles.filter(art => art.id !== articleId);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
};

// Update an article
export const updateArticle = (article: Article): void => {
  const allArticles = getArticles();
  const index = allArticles.findIndex(art => art.id === article.id);
  
  if (index >= 0) {
    allArticles[index] = article;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(allArticles));
  }
};

// Clear all articles (for testing/reset)
export const clearAllArticles = (): void => {
  localStorage.removeItem(STORAGE_KEY);
};
