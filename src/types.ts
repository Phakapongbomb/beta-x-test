export interface Repository {
  id: number;
  name: string;
  full_name: string;
  owner: {
    login: string;
    avatar_url: string;
  };
  stargazers_count: number;
  language: string;
  updated_at: string;
  description: string | null;
  topics: string[];
  open_issues_count: number;
  forks_count: number;
  html_url: string;
}

export type SortField = 'stars' | 'updated';
export type SortOrder = 'asc' | 'desc';

export interface SortOption {
  field: SortField;
  order: SortOrder;
}

export interface GithubState {
  repositories: Repository[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  searchQuery: string;
  sortOption: SortOption;
  selectedRepo: Repository | null;
}

export type GithubAction =
  | { type: 'FETCH_START' }
  | { type: 'FETCH_SUCCESS'; payload: Repository[] }
  | { type: 'FETCH_ERROR'; payload: string }
  | { type: 'SET_SEARCH_QUERY'; payload: string }
  | { type: 'SET_SORT_OPTION'; payload: SortOption }
  | { type: 'SELECT_REPO'; payload: Repository }
  | { type: 'CLEAR_SELECTED_REPO' }
  | { type: 'RESET_STATE' };
