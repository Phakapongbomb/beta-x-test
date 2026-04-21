import { GithubState, GithubAction, Repository } from '../types';

export const initialState: GithubState = {
  repositories: [],
  status: 'idle',
  error: null,
  searchQuery: '',
  sortOption: { field: 'stars', order: 'desc' },
  selectedRepo: null,
};

export function githubReducer(state: GithubState, action: GithubAction): GithubState {
  switch (action.type) {
    case 'FETCH_START':
      return { ...state, status: 'loading', error: null };
    case 'FETCH_SUCCESS':
      return { ...state, status: 'succeeded', repositories: action.payload };
    case 'FETCH_ERROR':
      return { ...state, status: 'failed', error: action.payload };
    case 'SET_SEARCH_QUERY':
      return { ...state, searchQuery: action.payload };
    case 'SET_SORT_OPTION':
      return {
        ...state,
        sortOption: action.payload,
        repositories: sortRepositories(state.repositories, action.payload),
      };
    case 'SELECT_REPO':
      return { ...state, selectedRepo: action.payload };
    case 'CLEAR_SELECTED_REPO':
      return { ...state, selectedRepo: null };
    case 'RESET_STATE':
      return initialState;
    default:
      return state;
  }
}

// Helper to sort repositories locally if we want to sort the current list
// without refetching from the API.
function sortRepositories(repos: Repository[], sortOption: GithubState['sortOption']) {
  return [...repos].sort((a, b) => {
    if (sortOption.field === 'stars') {
      return sortOption.order === 'asc'
        ? a.stargazers_count - b.stargazers_count
        : b.stargazers_count - a.stargazers_count;
    } else {
      const dateA = new Date(a.updated_at).getTime();
      const dateB = new Date(b.updated_at).getTime();
      return sortOption.order === 'asc' ? dateA - dateB : dateB - dateA;
    }
  });
}
