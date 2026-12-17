import { useState } from 'react';
import { Globe, ArrowUpRight, Check } from '@phosphor-icons/react';
import { Link } from 'react-router-dom';

export function FloatingBookingBar() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText('https://creator.link/aisha').catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="fixed bottom-6 right-8 z-30 hidden sm:flex items-center gap-2.5 rounded-[12px] border border-[#e2e0e6] bg-white pl-4 pr-2.5 py-2 shadow-[0px_6px_20px_rgba(0,0,0,0.08)]">
      <Globe size={16} className="text-[#5f5f69] shrink-0" />
      <div className="mr-2">
        <p className="text-[11px] leading-[14px] text-[#6c6c77]">Your booking page</p>
        <p className="text-[13px] font-semibold leading-[17px] text-[#18171d]">
          creator.link/aisha
        </p>
      </div>
      <button
        type="button"
        onClick={handleCopy}
        className="h-[35px] px-3.5 rounded-[8px] border border-[#e2e0e6] bg-white text-[13px] font-semibold text-[#18171d] hover:bg-[#fafaf8] flex items-center gap-1 cursor-pointer"
      >
        {copied ? (
          <>
            <Check size={13} className="text-[#4e8e64]" />
            <span>Copied</span>
          </>
        ) : (
          'Copy'
        )}
      </button>
      <Link
        to="/onboarding/website"
        className="h-[33px] px-3.5 rounded-[8px] bg-[#18171d] text-[13px] font-semibold text-white hover:bg-[#2a2833] flex items-center gap-1.5"
      >
        <ArrowUpRight size={14} />
        <span>Open</span>
      </Link>
    </div>
  );
}
