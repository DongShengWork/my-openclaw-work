import { useCallback } from 'react';

/**
 * Auto-title is now handled by the backend (autoTitleService).
 * This hook is kept for API compatibility but is a no-op.
 */
export const useAutoTitle = () => {
  const checkAndUpdateTitle = useCallback(
    async (_conversationId: string, _messageContent: string) => {
      // No-op: title generation moved to backend
    },
    [],
  );

  return { checkAndUpdateTitle };
};
