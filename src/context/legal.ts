import { createContext, useContext } from 'react';
import type { PolicyKey } from '../types';

export interface LegalContextValue {
  openPolicy: (key: PolicyKey) => void;
}

export const LegalContext = createContext<LegalContextValue | null>(null);

export const useLegal = () => {
  const ctx = useContext(LegalContext);
  if (!ctx) throw new Error('useLegal must be used within LegalProvider');
  return ctx;
};
