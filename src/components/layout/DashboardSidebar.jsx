import { Link, useLocation } from 'react-router-dom';
import {
  House,
  Calendar,
  ChatCircleDots,
  ChartBar,
  Handshake,
  Lightning,
  Images,
  Wallet,
  BookOpen,
  CaretRight,
  CaretUpDown,
  X,
} from '@phosphor-icons/react';

export function DashboardSidebar({
  showDMAutomation = true,
  showLearnEarn = true,
  activeSubtle = false,
  mobileOpen = false,
  onCloseMobile,
}) {
  const location = useLocation();
  const isHome = location.pathname === '/home';
  const isBookings = location.pathname.startsWith('/bookings');

  const navItemClass = (active) => {
    if (active) {
      return activeSubtle
        ? 'bg-[#eaecf0] text-[#18171d] font-medium'
        : 'bg-white text-[#18171d] font-medium border border-[#e6e7ec] shadow-[0px_1px_2px_rgba(0,0,0,0.04)]';
    }
    return 'text-[#5f5f69] hover:bg-[#eceef3] hover:text-[#18171d] font-normal';
  };

  const content = (
    <aside className="w-[266px] bg-[#f5f6f9] border-r border-[#eceef2] flex flex-col justify-between min-h-screen shrink-0 select-none">
      <div className="px-[21px] pt-[25px] pb-4">
        {/* Brand Row */}
        <div className="flex items-center justify-between mb-5">
          <Link to="/" className="flex items-center gap-2">
            <span className="size-[24px] rounded-[6px] bg-[#18171d] inline-block shrink-0" />
            <span className="text-[16px] font-semibold tracking-[-0.01em] text-[#18171d]">
              Creators.app
            </span>
          </Link>
          {onCloseMobile && (
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close navigation"
              className="lg:hidden p-1 text-[#5f5f69] hover:text-[#18171d]"
            >
              <X size={18} />
            </button>
          )}
        </div>

        {/* YOUR WEBSITE */}
        <div className="mb-5">
          <p className="text-[11px] font-medium tracking-[0.04em] text-[#6c6c77] uppercase mb-2">
            YOUR WEBSITE
          </p>
          <Link
            to="/onboarding/website"
            className="flex items-center justify-between h-[56px] w-full rounded-[12px] bg-white border border-[#e5e6eb] px-3 hover:border-[#cfd1da] transition-colors"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="size-[32px] rounded-full bg-[#18171d] text-white text-[12px] font-semibold flex items-center justify-center shrink-0">
                AK
              </span>
              <span className="text-[13.5px] font-medium text-[#353241] truncate">
                creators.app/aanya
              </span>
            </div>
            <CaretRight size={14} className="text-[#6c6c77] shrink-0" />
          </Link>
        </div>

        {/* OVERVIEW */}
        <div className="mb-5">
          <p className="px-2.5 text-[11px] font-medium tracking-[0.04em] text-[#6c6c77] uppercase mb-1">
            OVERVIEW
          </p>
          <nav className="flex flex-col gap-0.5">
            <Link
              to="/home"
              onClick={onCloseMobile}
              className={`flex items-center gap-2.5 h-[42px] px-2.5 rounded-[10px] text-[14px] ${navItemClass(
                isHome
              )}`}
            >
              <House size={16} />
              <span>Home</span>
            </Link>
            <Link
              to="/bookings"
              onClick={onCloseMobile}
              className={`flex items-center gap-2.5 h-[44px] px-2.5 rounded-[10px] text-[14px] ${navItemClass(
                isBookings
              )}`}
            >
              <Calendar size={16} />
              <span>Bookings</span>
            </Link>
            <Link
              to="/bookings/intro"
              onClick={onCloseMobile}
              className="flex items-center gap-2.5 h-[42px] px-2.5 rounded-[10px] text-[14px] text-[#5f5f69] hover:bg-[#eceef3] hover:text-[#18171d]"
            >
              <ChatCircleDots size={16} />
              <span>Messages</span>
            </Link>
            <Link
              to="/bookings/availability"
              onClick={onCloseMobile}
              className="flex items-center gap-2.5 h-[42px] px-2.5 rounded-[10px] text-[14px] text-[#5f5f69] hover:bg-[#eceef3] hover:text-[#18171d]"
            >
              <ChartBar size={16} />
              <span>Analytics</span>
            </Link>
          </nav>
        </div>

        {/* MAIN */}
        <div className="mb-5">
          <p className="px-2.5 text-[11px] font-medium tracking-[0.04em] text-[#6c6c77] uppercase mb-1">
            MAIN
          </p>
          <div className="flex flex-col gap-0.5">
            <Link
              to="/bookings?audience=brands"
              onClick={onCloseMobile}
              className="flex items-center justify-between h-[42px] px-2.5 rounded-[10px] text-[14px] text-[#5f5f69] hover:bg-[#eceef3] hover:text-[#18171d]"
            >
              <span className="flex items-center gap-2.5">
                <Handshake size={16} />
                <span>Brands & Work</span>
              </span>
              <span className="size-[18px] rounded-full bg-[#db332e] text-white text-[11px] font-semibold flex items-center justify-center">
                3
              </span>
            </Link>
            {showDMAutomation && (
              <Link
                to="/bookings"
                onClick={onCloseMobile}
                className="flex items-center gap-2.5 h-[42px] px-2.5 rounded-[10px] text-[14px] text-[#5f5f69] hover:bg-[#eceef3] hover:text-[#18171d]"
              >
                <Lightning size={16} />
                <span>DM Automation</span>
              </Link>
            )}
            <Link
              to="/bookings"
              onClick={onCloseMobile}
              className="flex items-center gap-2.5 h-[42px] px-2.5 rounded-[10px] text-[14px] text-[#5f5f69] hover:bg-[#eceef3] hover:text-[#18171d]"
            >
              <Images size={16} />
              <span>Scheduling Posts</span>
            </Link>
          </div>
        </div>

        {/* MORE */}
        <div>
          <p className="px-2.5 text-[11px] font-medium tracking-[0.04em] text-[#6c6c77] uppercase mb-1">
            MORE
          </p>
          <div className="flex flex-col gap-0.5">
            <Link
              to="/bookings"
              onClick={onCloseMobile}
              className="flex items-center gap-2.5 h-[42px] px-2.5 rounded-[10px] text-[14px] text-[#5f5f69] hover:bg-[#eceef3] hover:text-[#18171d]"
            >
              <Wallet size={16} />
              <span>Wallet & Earnings</span>
            </Link>
            {showLearnEarn && (
              <Link
                to="/bookings/intro"
                onClick={onCloseMobile}
                className="flex items-center gap-2.5 h-[42px] px-2.5 rounded-[10px] text-[14px] text-[#5f5f69] hover:bg-[#eceef3] hover:text-[#18171d]"
              >
                <BookOpen size={16} />
                <span>Learn & Earn</span>
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Account Block */}
      <div className="px-[21px] pb-[25px]">
        <Link
          to="/auth"
          className="flex items-center justify-between h-[63px] rounded-[12px] bg-white border border-[#e5e6eb] px-[11px] hover:border-[#cfd1da]"
        >
          <div className="flex items-center gap-3 min-w-0">
            <span className="size-[32px] rounded-full bg-[#18171d] text-white text-[12px] font-semibold flex items-center justify-center shrink-0">
              KD
            </span>
            <div className="min-w-0">
              <p className="text-[14px] font-medium text-[#18171d] leading-tight truncate">
                Karina Dang
              </p>
              <p className="text-[12px] text-[#6c6c77] leading-tight truncate mt-0.5">
                karinadang.design@gmail.com
              </p>
            </div>
          </div>
          <CaretUpDown size={15} className="text-[#6c6c77] shrink-0" />
        </Link>
      </div>
    </aside>
  );

  return (
    <>
      <div className="hidden lg:block shrink-0">{content}</div>
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/35"
            onClick={onCloseMobile}
          />
          <div className="relative z-10">{content}</div>
        </div>
      )}
    </>
  );
}
