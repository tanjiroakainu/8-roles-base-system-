// Seed data initialization
// This file initializes default categories and articles for each section

import { Category } from './categoryStorage';
import { Article } from './articleStorage';

const CATEGORY_STORAGE_KEY = 'publication_categories';
const ARTICLE_STORAGE_KEY = 'publication_articles';

// Initialize default categories
export const initializeDefaultCategories = (force = false): void => {
  // Check if categories already exist
  const existing = localStorage.getItem(CATEGORY_STORAGE_KEY);
  if (existing && !force) {
    // If categories exist and not forcing, don't overwrite
    return;
  }

  const categories: Category[] = [
    // News Categories
    { id: 'news-1', name: 'Breaking News', description: 'Latest breaking news and urgent updates', createdAt: new Date(), section: 'news' },
    { id: 'news-2', name: 'Local News', description: 'Community and local events', createdAt: new Date(), section: 'news' },
    { id: 'news-3', name: 'International', description: 'Global news and world events', createdAt: new Date(), section: 'news' },
    { id: 'news-4', name: 'Politics', description: 'Political developments and analysis', createdAt: new Date(), section: 'news' },

    // Editorial Categories
    { id: 'editorial-1', name: 'Opinion', description: 'Editorial opinions and perspectives', createdAt: new Date(), section: 'editorial' },
    { id: 'editorial-2', name: 'Analysis', description: 'In-depth analysis of current issues', createdAt: new Date(), section: 'editorial' },
    { id: 'editorial-3', name: 'Reviews', description: 'Reviews of products, services, and media', createdAt: new Date(), section: 'editorial' },

    // Library Categories (Literary)
    { id: 'literary-1', name: 'Short Stories', description: 'Creative short stories and narratives', createdAt: new Date(), section: 'literary' },
    { id: 'literary-2', name: 'Poetry', description: 'Poems and poetic expressions', createdAt: new Date(), section: 'literary' },
    { id: 'literary-3', name: 'Essays', description: 'Literary essays and compositions', createdAt: new Date(), section: 'literary' },

    // Feature Categories
    { id: 'feature-1', name: 'Spotlight', description: 'Featured stories and highlights', createdAt: new Date(), section: 'feature' },
    { id: 'feature-2', name: 'Interviews', description: 'Exclusive interviews with notable people', createdAt: new Date(), section: 'feature' },
    { id: 'feature-3', name: 'Inspiration', description: 'Inspiring stories and profiles', createdAt: new Date(), section: 'feature' },

    // Sports Categories
    { id: 'sports-1', name: 'Football', description: 'Football news and updates', createdAt: new Date(), section: 'sports' },
    { id: 'sports-2', name: 'Basketball', description: 'Basketball coverage and highlights', createdAt: new Date(), section: 'sports' },
    { id: 'sports-3', name: 'Athletics', description: 'Track and field events', createdAt: new Date(), section: 'sports' },
  ];

  localStorage.setItem(CATEGORY_STORAGE_KEY, JSON.stringify(categories));
};

// Initialize default articles
export const initializeDefaultArticles = (force = false): void => {
  // Check if articles already exist
  const existing = localStorage.getItem(ARTICLE_STORAGE_KEY);
  if (existing && !force) {
    // If articles exist and not forcing, don't overwrite
    return;
  }

  const articles: Article[] = [
    // News Articles
    {
      id: 'article-news-1',
      title: 'Major Development in Education Sector',
      description: 'Significant changes announced in education policy with new opportunities for students and teachers.',
      content: 'Significant changes announced in education policy with new opportunities for students and teachers. This comprehensive update to the education sector brings forth new opportunities and challenges that will shape the future of learning.',
      photoUrl: '',
      categoryId: 'news-1',
      categoryName: 'Breaking News',
      author: 'John Smith',
      section: 'news',
      createdAt: new Date('2024-01-15'),
      views: 2450
    },
    {
      id: 'article-news-2',
      title: 'Local Community Event Draws Record Crowd',
      description: 'Annual community celebration brings together hundreds of residents for a day of fun and festivities.',
      content: 'Annual community celebration brings together hundreds of residents for a day of fun and festivities. This year marked a record attendance with families and friends coming together to celebrate the spirit of community.',
      photoUrl: '',
      categoryId: 'news-2',
      categoryName: 'Local News',
      author: 'Sarah Johnson',
      section: 'news',
      createdAt: new Date('2024-01-14'),
      views: 1820
    },
    {
      id: 'article-news-3',
      title: 'International Conference on Innovation',
      description: 'Leading experts gather to discuss the future of innovation and technology.',
      content: 'Leading experts gather to discuss the future of innovation and technology. The conference brought together thought leaders from around the world to explore groundbreaking ideas and solutions.',
      photoUrl: '',
      categoryId: 'news-3',
      categoryName: 'International',
      author: 'Michael Chen',
      section: 'news',
      createdAt: new Date('2024-01-13'),
      views: 3200
    },
    {
      id: 'article-news-4',
      title: 'New Policy Initiative Announced',
      description: 'Government introduces new initiative to support local businesses and economic growth.',
      content: 'Government introduces new initiative to support local businesses and economic growth. This significant policy shift aims to bolster economic development and create new opportunities for entrepreneurs.',
      photoUrl: '',
      categoryId: 'news-4',
      categoryName: 'Politics',
      author: 'Emily Davis',
      section: 'news',
      createdAt: new Date('2024-01-12'),
      views: 1950
    },

    // Editorial Articles
    {
      id: 'article-editorial-1',
      title: 'The Future of Digital Communication',
      description: 'Examining how technology is transforming the way we communicate and connect.',
      content: 'Examining how technology is transforming the way we communicate and connect. The digital revolution has fundamentally changed how we interact, share information, and build relationships in our modern world.',
      photoUrl: '',
      categoryId: 'editorial-1',
      categoryName: 'Opinion',
      author: 'Dr. Robert Thompson',
      section: 'editorial',
      createdAt: new Date('2024-01-15'),
      views: 1890
    },
    {
      id: 'article-editorial-2',
      title: 'Climate Change: A Comprehensive Analysis',
      description: 'In-depth analysis of climate trends and their implications for future generations.',
      content: 'In-depth analysis of climate trends and their implications for future generations. Scientists warn that immediate action is needed to mitigate the most severe impacts of climate change on our planet.',
      photoUrl: '',
      categoryId: 'editorial-2',
      categoryName: 'Analysis',
      author: 'Professor Linda Martinez',
      section: 'editorial',
      createdAt: new Date('2024-01-14'),
      views: 2240
    },
    {
      id: 'article-editorial-3',
      title: 'Book Review: The Modern Novel',
      description: 'Review of recent bestsellers and literary trends in contemporary fiction.',
      content: 'Review of recent bestsellers and literary trends in contemporary fiction. The literary world continues to evolve with new voices and perspectives shaping modern storytelling.',
      photoUrl: '',
      categoryId: 'editorial-3',
      categoryName: 'Reviews',
      author: 'Mark Anderson',
      section: 'editorial',
      createdAt: new Date('2024-01-13'),
      views: 1560
    },

    // Library (Literary) Articles
    {
      id: 'article-literary-1',
      title: 'The Journey Home',
      description: 'A poignant short story about finding your way back to where it all began.',
      content: 'A poignant short story about finding your way back to where it all began. Through the journey of self-discovery, the protagonist learns valuable lessons about home, identity, and belonging.',
      photoUrl: '',
      categoryId: 'literary-1',
      categoryName: 'Short Stories',
      author: 'Amanda Lee',
      section: 'literary',
      createdAt: new Date('2024-01-15'),
      views: 2750
    },
    {
      id: 'article-literary-2',
      title: 'Voices of the City',
      description: 'A collection of poems celebrating urban life and its rhythms.',
      content: 'A collection of poems celebrating urban life and its rhythms. These verses capture the essence of city living, from the early morning commute to the late-night solitude.',
      photoUrl: '',
      categoryId: 'literary-2',
      categoryName: 'Poetry',
      author: 'Thomas Wright',
      section: 'literary',
      createdAt: new Date('2024-01-14'),
      views: 1890
    },
    {
      id: 'article-literary-3',
      title: 'Reflections on Modern Society',
      description: 'An essay exploring the complexities of contemporary social dynamics.',
      content: 'An essay exploring the complexities of contemporary social dynamics. The author delves into the intricate relationships between individuals, communities, and the systems that shape our modern society.',
      photoUrl: '',
      categoryId: 'literary-3',
      categoryName: 'Essays',
      author: 'Jennifer Foster',
      section: 'literary',
      createdAt: new Date('2024-01-13'),
      views: 2100
    },

    // Feature Articles
    {
      id: 'article-feature-1',
      title: 'Trailblazing Female Entrepreneur Spotlight',
      description: 'Meet the inspiring women leading innovation in the tech industry.',
      content: 'Meet the inspiring women leading innovation in the tech industry. These trailblazers are breaking barriers and creating new pathways for the next generation of female entrepreneurs.',
      photoUrl: '',
      categoryId: 'feature-1',
      categoryName: 'Spotlight',
      author: 'Catherine Roberts',
      section: 'feature',
      createdAt: new Date('2024-01-15'),
      views: 3450
    },
    {
      id: 'article-feature-2',
      title: 'Exclusive Interview with Award-Winning Director',
      description: 'Conversation with acclaimed filmmaker about creative vision and storytelling.',
      content: 'Conversation with acclaimed filmmaker about creative vision and storytelling. The director shares insights into their creative process and the power of visual storytelling in contemporary cinema.',
      photoUrl: '',
      categoryId: 'feature-2',
      categoryName: 'Interviews',
      author: 'David Park',
      section: 'feature',
      createdAt: new Date('2024-01-14'),
      views: 2820
    },
    {
      id: 'article-feature-3',
      title: 'Overcoming Adversity: An Inspiring Tale',
      description: 'The remarkable story of resilience and determination against all odds.',
      content: 'The remarkable story of resilience and determination against all odds. This inspiring narrative follows one individual journey from adversity to triumph, serving as a beacon of hope for others.',
      photoUrl: '',
      categoryId: 'feature-3',
      categoryName: 'Inspiration',
      author: 'Maria Rodriguez',
      section: 'feature',
      createdAt: new Date('2024-01-13'),
      views: 4120
    },

    // Sports Articles
    {
      id: 'article-sports-1',
      title: 'Championship Victory: A Historic Win',
      description: 'Team secures championship in thrilling overtime finish.',
      content: 'Team secures championship in thrilling overtime finish. In an unforgettable game that will be remembered for years to come, the team demonstrated incredible determination and skill.',
      photoUrl: '',
      categoryId: 'sports-1',
      categoryName: 'Football',
      author: 'James Mitchell',
      section: 'sports',
      createdAt: new Date('2024-01-15'),
      views: 4560
    },
    {
      id: 'article-sports-2',
      title: 'New Season Begins with High Expectations',
      description: 'Basketball team looks forward to upcoming season with renewed energy.',
      content: 'Basketball team looks forward to upcoming season with renewed energy. With new recruits and a fresh coaching strategy, the team is poised for an outstanding year ahead.',
      photoUrl: '',
      categoryId: 'sports-2',
      categoryName: 'Basketball',
      author: 'Kevin Johnson',
      section: 'sports',
      createdAt: new Date('2024-01-14'),
      views: 3210
    },
    {
      id: 'article-sports-3',
      title: 'Record Breaking Performance at Regional Meet',
      description: 'Athletes showcase exceptional talent in regional track and field competition.',
      content: 'Athletes showcase exceptional talent in regional track and field competition. The event witnessed several record-breaking performances and outstanding displays of athletic prowess.',
      photoUrl: '',
      categoryId: 'sports-3',
      categoryName: 'Athletics',
      author: 'Lisa Chen',
      section: 'sports',
      createdAt: new Date('2024-01-13'),
      views: 2890
    },
  ];

  localStorage.setItem(ARTICLE_STORAGE_KEY, JSON.stringify(articles));
};

// Initialize all seed data
export const initializeSeedData = (force = false): void => {
  initializeDefaultCategories(force);
  initializeDefaultArticles(force);
};

