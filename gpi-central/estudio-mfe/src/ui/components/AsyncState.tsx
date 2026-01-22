import React from 'react';
import { observer } from 'mobx-react-lite';
import { visualStateStore } from '../../domain';

interface AsyncStateProps {
  status?: 'idle' | 'loading' | 'success' | 'error';
  message?: string;
  showSpinner?: boolean;
  onRetry?: () => void;
  retryLabel?: string;
}

const loadingSpinner = (
  <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
  </svg>
);

export const AsyncState: React.FC<AsyncStateProps> = observer(({
  status,
  message,
  showSpinner = true,
  onRetry,
  retryLabel = 'Reintentar',
}) => {
  const currentStatus = status ?? visualStateStore.asyncStatus;
  const blocks = visualStateStore.blocks;

  if (currentStatus === 'idle') {
    return null;
  }

  const isLoading = currentStatus === 'loading';
  const isSuccess = currentStatus === 'success';
  const isError = currentStatus === 'error';

  const defaultMessages: Record<string, string> = {
    loading: 'Procesando...',
    success: 'Completado',
    error: 'Error',
  };

  const displayMessage = message ?? defaultMessages[currentStatus];

  return (
    <div className="flex flex-col gap-2">
      <div className={`
        inline-flex items-center gap-2 px-3 py-2 rounded-lg text-sm
        ${isLoading ? 'bg-blue-50 text-blue-700' : ''}
        ${isSuccess ? 'bg-emerald-50 text-emerald-700' : ''}
        ${isError ? 'bg-red-50 text-red-700' : ''}
      `}>
        {showSpinner && isLoading && loadingSpinner}
        <span className="flex items-center gap-1.5">
          {displayMessage}
          {isSuccess && (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          )}
          {isError && (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          )}
        </span>
      </div>

      {blocks.length > 0 && (
        <div className="space-y-2 ml-4">
          {blocks.map((block) => (
            <div
              key={block.type}
              className="flex items-center gap-2 text-sm text-amber-700 bg-amber-50 px-3 py-2 rounded-lg border border-amber-200"
            >
              <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <span className="flex-1">{block.message}</span>
              {block.retryable && onRetry && (
                <button
                  onClick={onRetry}
                  className="text-xs bg-amber-100 hover:bg-amber-200 text-amber-800 px-2 py-1 rounded transition-colors"
                >
                  {retryLabel}
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
});

AsyncState.displayName = 'AsyncState';
