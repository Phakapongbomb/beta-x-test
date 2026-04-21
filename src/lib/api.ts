import axios from 'axios';
import { Repository } from '../types';

const API_URL = process.env.NEXT_PUBLIC_GITHUB_API_URL || 'https://api.github.com/search/repositories';

export const fetchRepositories = async (query: string): Promise<Repository[]> => {
  if (!query.trim()) return [];

  try {
    const response = await axios.get(API_URL, {
      params: {
        q: query,
        per_page: 30, // Default limit, can be adjusted
      },
      headers: {
        Accept: 'application/vnd.github.v3+json',
      },
    });

    return response.data.items;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(error.response?.data?.message || 'Failed to fetch repositories from GitHub.');
    }
    throw new Error('An unexpected error occurred.');
  }
};
