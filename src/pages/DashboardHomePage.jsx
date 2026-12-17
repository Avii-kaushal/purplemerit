import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { useApp } from '../context/AppContext';

export function DashboardHomePage() {
  const [searchParams] = useSearchParams();
  const { globalNotification, setGlobalNotification, profile } = useApp();

  useEffect(() => {
    const notifParam = searchParams.get('notif');
    if (notifParam === 'started') {
      setGlobalNotification('started');
    } else if (notifParam === 'upcoming') {
      setGlobalNotification('upcoming');
    } else if (!globalNotification) {
      setGlobalNotification('upcoming');
    }
    // Only run on mount / query change
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const firstName = profile?.firstName || 'Aanya';

  return (
    <DashboardLayout>
      <div className="max-w-[1174px] mx-auto px-5 sm:px-8 lg:px-10 py-8">
        <header className="mb-7">
          <h1 className="text-[26px] font-semibold tracking-[-0.02em] text-[#18171d] leading-[1.2]">
            Good afternoon, {firstName}
          </h1>
          <p className="mt-1.5 text-[14px] text-[#6c6c77]">
            Here’s what’s happening with your page today.
          </p>
        </header>

        {/* Top 4 KPI Skeleton Cards matching C51 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-5">
          {[0, 1, 2, 3].map((idx) => (
            <div
              key={idx}
              className="h-[118px] rounded-[14px] border border-[#ecebef] bg-[#fafaf8] p-5 flex flex-col justify-between"
            >
              <div className="h-[12px] w-[42%] rounded-full bg-[#e9e8ee]" />
              <div className="h-[22px] w-[58%] rounded-[6px] bg-[#ecebef]" />
            </div>
          ))}
        </div>

        {/* Lower 2 Content Panel Skeletons matching C51 */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-5">
          <div className="h-[340px] rounded-[14px] border border-[#ecebef] bg-[#fafaf8] p-6 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="h-[14px] w-[180px] rounded-full bg-[#e9e8ee]" />
              <div className="h-[12px] w-[260px] rounded-full bg-[#ecebef]" />
            </div>
            <div className="space-y-3">
              <div className="h-[52px] w-full rounded-[10px] bg-white border border-[#ecebef]" />
              <div className="h-[52px] w-full rounded-[10px] bg-white border border-[#ecebef]" />
              <div className="h-[52px] w-full rounded-[10px] bg-white border border-[#ecebef]" />
            </div>
          </div>

          <div className="h-[340px] rounded-[14px] border border-[#ecebef] bg-[#fafaf8] p-6 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="h-[14px] w-[140px] rounded-full bg-[#e9e8ee]" />
              <div className="h-[12px] w-[210px] rounded-full bg-[#ecebef]" />
            </div>
            <div className="h-[140px] w-full rounded-[12px] bg-white border border-[#ecebef]" />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
