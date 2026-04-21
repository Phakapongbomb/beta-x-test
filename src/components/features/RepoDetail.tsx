'use client';

import React from 'react';
import { useGithubContext } from '@/src/context/GithubContext';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Star, CircleDot, GitFork, ExternalLink, Code2 } from 'lucide-react';

export function RepoDetail() {
  const { state, dispatch } = useGithubContext();
  const repo = state.selectedRepo;

  const handleClose = () => {
    dispatch({ type: 'CLEAR_SELECTED_REPO' });
  };

  return (
    <Modal isOpen={!!repo} onClose={handleClose} title={repo?.full_name}>
      {repo && (
        <div className="flex flex-col gap-6">
          {/* Header info */}
          <div className="flex items-center gap-4">
            <img
              src={repo.owner.avatar_url}
              alt={repo.owner.login}
              className="w-16 h-16 rounded-full border border-neutral-200 dark:border-neutral-800"
            />
            <div>
              <h3 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">
                {repo.name}
              </h3>
              <p className="text-neutral-500 dark:text-neutral-400">
                by {repo.owner.login}
              </p>
            </div>
          </div>

          {/* Description */}
          <div>
            <h4 className="text-sm font-medium text-neutral-900 dark:text-neutral-100 mb-2">About</h4>
            <p className="text-neutral-700 dark:text-neutral-300">
              {repo.description || 'No description provided.'}
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="flex flex-col items-center p-3 rounded-lg bg-neutral-50 dark:bg-neutral-800/50">
              <Star className="w-5 h-5 text-yellow-500 mb-1" />
              <span className="font-semibold text-neutral-900 dark:text-neutral-100">
                {repo.stargazers_count.toLocaleString()}
              </span>
              <span className="text-xs text-neutral-500 dark:text-neutral-400">Stars</span>
            </div>

            <div className="flex flex-col items-center p-3 rounded-lg bg-neutral-50 dark:bg-neutral-800/50">
              <GitFork className="w-5 h-5 text-blue-500 mb-1" />
              <span className="font-semibold text-neutral-900 dark:text-neutral-100">
                {repo.forks_count.toLocaleString()}
              </span>
              <span className="text-xs text-neutral-500 dark:text-neutral-400">Forks</span>
            </div>

            <div className="flex flex-col items-center p-3 rounded-lg bg-neutral-50 dark:bg-neutral-800/50">
              <CircleDot className="w-5 h-5 text-green-500 mb-1" />
              <span className="font-semibold text-neutral-900 dark:text-neutral-100">
                {repo.open_issues_count.toLocaleString()}
              </span>
              <span className="text-xs text-neutral-500 dark:text-neutral-400">Issues</span>
            </div>

            <div className="flex flex-col items-center p-3 rounded-lg bg-neutral-50 dark:bg-neutral-800/50">
              <Code2 className="w-5 h-5 text-purple-500 mb-1" />
              <span className="font-semibold text-neutral-900 dark:text-neutral-100 truncate w-full text-center">
                {repo.language || 'N/A'}
              </span>
              <span className="text-xs text-neutral-500 dark:text-neutral-400">Language</span>
            </div>
          </div>

          {/* Topics */}
          {repo.topics && repo.topics.length > 0 && (
            <div>
              <h4 className="text-sm font-medium text-neutral-900 dark:text-neutral-100 mb-2">Topics</h4>
              <div className="flex flex-wrap gap-2">
                {repo.topics.map(topic => (
                  <span
                    key={topic}
                    className="px-2.5 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full dark:bg-blue-900/30 dark:text-blue-300"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Action */}
          <div className="pt-4 mt-2 border-t border-neutral-200 dark:border-neutral-800 flex justify-end">
            <a href={repo.html_url} target="_blank" rel="noopener noreferrer">
              <Button>
                View on GitHub
                <ExternalLink className="ml-2 w-4 h-4" />
              </Button>
            </a>
          </div>
        </div>
      )}
    </Modal>
  );
}
