import { Check } from '@phosphor-icons/react';

export function ToastBanner({ message, actionLabel, onAction }) {
  if (!message) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 rounded-[10px] bg-[#4e8e64] px-4 py-2.5 text-white shadow-[0px_8px_24px_rgba(0,0,0,0.18)] whitespace-nowrap max-w-[calc(100vw-32px)] overflow-x-auto">
      <Check size={16} weight="bold" className="shrink-0 text-white" />
      <span className="text-[13.5px] font-medium leading-tight">{message}</span>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="ml-2 text-[13.5px] font-semibold text-white underline-offset-2 hover:underline cursor-pointer shrink-0"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
