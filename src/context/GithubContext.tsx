'use client';

import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { GithubState, GithubAction } from '../types';
import { githubReducer, initialState } from './githubReducer';

interface GithubContextProps {
  state: GithubState;
  dispatch: React.Dispatch<GithubAction>;
}

const GithubContext = createContext<GithubContextProps | undefined>(undefined);

export function GithubProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(githubReducer, initialState);

  return (
    <GithubContext.Provider value={{ state, dispatch }}>
      {children}
    </GithubContext.Provider>
  );
}

export function useGithubContext() {
  const context = useContext(GithubContext);
  if (context === undefined) {
    throw new Error('useGithubContext must be used within a GithubProvider');
  }
  return context;
}
