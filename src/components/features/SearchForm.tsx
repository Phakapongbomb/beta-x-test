'use client';

import React, { useState } from 'react';
import { useGithubContext } from '@/src/context/GithubContext';
import { fetchRepositories } from '@/src/lib/api';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { Search } from 'lucide-react';

export function SearchForm() {
  const { state, dispatch } = useGithubContext();
  const [localQuery, setLocalQuery] = useState(state.searchQuery);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    const query = localQuery.trim();
    if (!query) return;

    dispatch({ type: 'SET_SEARCH_QUERY', payload: query });
    dispatch({ type: 'FETCH_START' });

    try {
      const repos = await fetchRepositories(query);
      dispatch({ type: 'FETCH_SUCCESS', payload: repos });
    } catch (error) {
      if (error instanceof Error) {
        dispatch({ type: 'FETCH_ERROR', payload: error.message });
      } else {
        dispatch({ type: 'FETCH_ERROR', payload: 'An unknown error occurred' });
      }
    }
  };

  return (
    <form onSubmit={handleSearch} className="flex w-full max-w-2xl gap-2">
      <Input
        type="text"
        placeholder="Search GitHub repositories..."
        value={localQuery}
        onChange={(e) => setLocalQuery(e.target.value)}
        className="flex-1"
      />
      <Button type="submit" disabled={state.status === 'loading'}>
        <Search className="mr-2 h-4 w-4" />
        Search
      </Button>
    </form>
  );
}
