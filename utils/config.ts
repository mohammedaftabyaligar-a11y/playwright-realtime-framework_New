import dotenv from 'dotenv';

dotenv.config();

export const env = {
  baseURL: process.env.BASE_URL || 'https://www.amazon.com',
  apiBaseUrl: process.env.API_BASE_URL || 'https://jsonplaceholder.typicode.com',
  searchTerm: process.env.SEARCH_TERM || 'iPhone 15',
};
