'use client';

import React from 'react';
import { Repository } from '@/src/types';
import { Card, CardContent } from '../ui/Card';
import { Star, CircleDot, GitFork, Calendar } from 'lucide-react';
import { format } from 'date-fns';

interface RepoItemProps {
  repo: Repository;
  onClick: (repo: Repository) => void;
}

export function RepoItem({ repo, onClick }: RepoItemProps) {
  const formattedDate = format(new Date(repo.updated_at), 'MMM d, yyyy');

  return (
    <Card
      className="cursor-pointer transition-all hover:border-blue-500 hover:shadow-md dark:hover:border-blue-400 group"
      onClick={() => onClick(repo)}
    >
      <CardContent className="p-4 flex flex-col gap-3">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col">
            <h3 className="text-lg font-semibold text-blue-600 dark:text-blue-400 group-hover:underline break-all">
              {repo.full_name}
            </h3>
            {repo.description && (
              <p className="text-sm text-neutral-600 dark:text-neutral-400 line-clamp-2 mt-1">
                {repo.description}
              </p>
            )}
          </div>
          <img
            src={repo.owner.avatar_url}
            alt={`${repo.owner.login} avatar`}
            className="w-10 h-10 rounded-full border border-neutral-200 dark:border-neutral-800"
            loading="lazy"
          />
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs text-neutral-500 dark:text-neutral-400 mt-2">
          {repo.language && (
            <div className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
              <span>{repo.language}</span>
            </div>
          )}

          <div className="flex items-center gap-1">
            <Star className="w-3.5 h-3.5" />
            <span>{repo.stargazers_count.toLocaleString()}</span>
          </div>

          <div className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            <span>Updated on {formattedDate}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
