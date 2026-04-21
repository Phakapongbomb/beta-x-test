'use client';

import React from 'react';
import { useGithubContext } from '@/src/context/GithubContext';
import { RepoItem } from './RepoItem';
import { Skeleton } from '../ui/Spinner';
import { ErrorMessage } from '../ui/ErrorMessage';
import { EmptyState } from '../ui/EmptyState';
import { Repository } from '@/src/types';

export function RepoList() {
  const { state, dispatch } = useGithubContext();
  const { repositories, status, error } = state;

  const handleRepoClick = (repo: Repository) => {
    dispatch({ type: 'SELECT_REPO', payload: repo });
  };

  if (status === 'loading') {
    return (
      <div className="flex flex-col gap-4 mt-6">
        {[1, 2, 3, 4, 5].map((i) => (
          <Skeleton key={i} className="h-[120px] w-full" />
        ))}
      </div>
    );
  }

  if (status === 'failed' && error) {
    return <ErrorMessage message={error} />;
  }

  if (status === 'succeeded' && repositories.length === 0) {
    return <EmptyState />;
  }

  if (repositories.length === 0) {
    // Initial idle state, or cleared search
    return null;
  }

  return (
    <div className="flex flex-col gap-4 mt-6">
      {repositories.map((repo) => (
        <RepoItem key={repo.id} repo={repo} onClick={handleRepoClick} />
      ))}
    </div>
  );
}
