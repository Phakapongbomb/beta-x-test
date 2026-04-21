'use client';

import React from 'react';
import { useGithubContext } from '@/src/context/GithubContext';
import { Select } from '../ui/Select';
import { SortField, SortOrder } from '@/src/types';

export function SortControls() {
  const { state, dispatch } = useGithubContext();

  // If there are no repositories, don't show sort controls
  if (state.repositories.length === 0 && state.status !== 'loading') return null;

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    let field: SortField = 'stars';
    let order: SortOrder = 'desc';

    if (value === 'stars-desc') { field = 'stars'; order = 'desc'; }
    if (value === 'stars-asc') { field = 'stars'; order = 'asc'; }
    if (value === 'updated-desc') { field = 'updated'; order = 'desc'; }
    if (value === 'updated-asc') { field = 'updated'; order = 'asc'; }

    dispatch({ type: 'SET_SORT_OPTION', payload: { field, order } });
  };

  const currentValue = `${state.sortOption.field}-${state.sortOption.order}`;

  return (
    <div className="flex items-center gap-2">
      <label htmlFor="sort" className="text-sm font-medium text-neutral-700 dark:text-neutral-300 whitespace-nowrap">
        Sort by:
      </label>
      <Select id="sort" value={currentValue} onChange={handleSortChange} className="w-[200px]">
        <option value="stars-desc">Stars (High to Low)</option>
        <option value="stars-asc">Stars (Low to High)</option>
        <option value="updated-desc">Recently Updated</option>
        <option value="updated-asc">Least Recently Updated</option>
      </Select>
    </div>
  );
}
