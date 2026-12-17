import { VideoCamera } from '@phosphor-icons/react';
import { Avatar } from '../ui/Avatar';

export function CallNotificationToast({
  mode, // 'upcoming' | 'started'
  onDismiss,
  onRemind,
  onPrimary,
}) {
  if (!mode) return null;

  const isStarted = mode === 'started';

  return (
    <div className="fixed top-6 right-8 z-50 w-[360px] max-w-[calc(100vw-32px)] rounded-[14px] border border-[#e5e4ea] bg-white p-[17px] shadow-[0px_10px_28px_rgba(0,0,0,0.12)]">
      <div className="flex items-start gap-3">
        <Avatar initial="K" size={40} variant="light" />
        <div className="flex-1 min-w-0">
          {isStarted ? (
            <div className="flex items-center gap-1.5 mb-0.5">
              <span className="size-[6px] rounded-full bg-[#c8534f] inline-block" />
              <span className="text-[11px] font-semibold tracking-[0.04em] text-[#c8534f] uppercase">
                LIVE NOW
              </span>
            </div>
          ) : (
            <div className="text-[11px] font-semibold tracking-[0.04em] text-[#5f5f69] uppercase mb-0.5">
              STARTS IN 10 MIN
            </div>
          )}
          <p className="text-[14.5px] font-semibold text-[#18171d] leading-[1.3]">
            {isStarted
              ? 'Kabir is waiting — your call has started'
              : 'Your call with Kabir is coming up'}
          </p>
          <p className="text-[12.5px] text-[#6c6c77] mt-0.5">
            Kabir Singh · Video · 30 min
          </p>
        </div>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Close notification"
          className="text-[#6c6c77] hover:text-[#18171d] text-[14px] leading-none p-0.5 cursor-pointer"
        >
          ✕
        </button>
      </div>

      <div className="mt-3 flex items-center gap-2">
        <button
          type="button"
          onClick={isStarted ? onDismiss : onRemind}
          className="flex-1 h-[35px] rounded-[8px] border border-[#e2e0e6] bg-white text-[13px] font-semibold text-[#353241] hover:bg-[#fafaf8] cursor-pointer"
        >
          {isStarted ? 'Dismiss' : 'Remind me in 5 min'}
        </button>
        <button
          type="button"
          onClick={onPrimary}
          className={`flex-1 h-[33px] rounded-[8px] text-[13px] font-semibold text-white flex items-center justify-center gap-1.5 cursor-pointer ${
            isStarted
              ? 'bg-[#c8534f] hover:bg-[#b54743]'
              : 'bg-[#18171d] hover:bg-[#2a2833]'
          }`}
        >
          <VideoCamera size={14} weight="regular" />
          <span>{isStarted ? 'Join now' : 'Open lobby'}</span>
        </button>
      </div>
    </div>
  );
}
