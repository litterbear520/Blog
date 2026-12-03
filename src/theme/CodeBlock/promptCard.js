import {createContext, useContext} from 'react';

export const PromptCardContext = createContext(false);

export function useInPromptCard() {
  return useContext(PromptCardContext);
}
