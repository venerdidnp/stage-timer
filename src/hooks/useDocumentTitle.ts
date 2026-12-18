import { useEffect } from 'react';
import { BASE_DOCUMENT_TITLE } from '../constants';
import { formatDocumentTitle } from '../lib/time';

interface DocumentTitleState {
  isRunning: boolean;
  isFinished: boolean;
  hasProgress: boolean;
}

export function useDocumentTitle(displayText: string, state: DocumentTitleState): void {
  const { isRunning, isFinished, hasProgress } = state;

  useEffect(() => {
    document.title = formatDocumentTitle(displayText, { isRunning, isFinished, hasProgress });
  }, [displayText, hasProgress, isFinished, isRunning]);

  useEffect(() => {
    return () => {
      document.title = BASE_DOCUMENT_TITLE;
    };
  }, []);
}
