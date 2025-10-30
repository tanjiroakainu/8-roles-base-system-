// Utility for managing categories across the application
// Categories are stored in localStorage for persistence

export interface Category {
  id: string;
  name: string;
  description: string;
  createdAt: Date;
  section: 'news' | 'editorial' | 'literary' | 'feature' | 'research' | 'sports' | 'layout' | 'cartoonist' | 'photojournalist';
}

const STORAGE_KEY = 'publication_categories';

// Get all categories from localStorage
export const getCategories = (): Category[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    
    const categories = JSON.parse(stored);
    // Convert date strings back to Date objects
    return categories.map((cat: any) => ({
      ...cat,
      createdAt: new Date(cat.createdAt)
    }));
  } catch (error) {
    console.error('Error getting categories:', error);
    return [];
  }
};

// Get categories for a specific section
export const getCategoriesForSection = (section: string): Category[] => {
  const allCategories = getCategories();
  return allCategories.filter(cat => cat.section === section);
};

// Save a category (called by sub-admin category management)
export const saveCategory = (category: Category): void => {
  const allCategories = getCategories();
  
  // Check if category already exists
  const existingIndex = allCategories.findIndex(cat => cat.id === category.id);
  
  if (existingIndex >= 0) {
    // Update existing category
    allCategories[existingIndex] = category;
  } else {
    // Add new category
    allCategories.push(category);
  }
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(allCategories));
};

// Delete a category
export const deleteCategory = (categoryId: string): void => {
  const allCategories = getCategories();
  const filtered = allCategories.filter(cat => cat.id !== categoryId);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
};

// Update a category
export const updateCategory = (category: Category): void => {
  const allCategories = getCategories();
  const index = allCategories.findIndex(cat => cat.id === category.id);
  
  if (index >= 0) {
    allCategories[index] = category;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(allCategories));
  }
};

// Clear all categories (for testing/reset)
export const clearAllCategories = (): void => {
  localStorage.removeItem(STORAGE_KEY);
};
