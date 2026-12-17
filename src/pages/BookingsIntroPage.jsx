import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowUpRight,
  Calendar,
  Check,
  Copy,
  Handshake,
  LinkSimple,
} from '@phosphor-icons/react';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { ToastBanner } from '../components/ui/ToastBanner';

export function BookingsIntroPage() {
  const navigate = useNavigate();
  const [hoursDone, setHoursDone] = useState(false);
  const [linkShared, setLinkShared] = useState(false);
  const [previewResponse, setPreviewResponse] = useState(null);
  const [toastMsg, setToastMsg] = useState(null);

  const completedSteps = (hoursDone ? 1 : 0) + (linkShared ? 1 : 0);

  const handleCopyBookingLink = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText('https://creator.link/aisha').catch(() => {});
    }
    setLinkShared(true);
    setToastMsg('Booking link copied · creator.link/aisha');
  };

  return (
    <DashboardLayout>
      <div className="max-w-[1174px] mx-auto px-5 sm:px-8 lg:px-10 py-8 lg:py-10">
        {/* Header */}
        <header className="mb-5">
          <h1 className="text-[28px] font-semibold tracking-[-0.02em] text-[#18171d] leading-[1.28]">
            Bookings
          </h1>
          <p className="mt-1 text-[14px] text-[#5f5f69]">
            Get booked for 1:1 calls by fans and brands.
          </p>
        </header>

        {/* Intro Hero */}
        <section className="rounded-[16px] bg-[#18171d] text-white px-6 py-8 sm:px-10 lg:px-[56px] lg:py-[52px] flex flex-col lg:flex-row items-center justify-between gap-10 relative overflow-hidden">
          <div className="max-w-[540px] relative z-10">
            <p className="text-[11.5px] font-semibold tracking-[0.06em] uppercase text-[#a0a0ad] mb-4">
              BOOKINGS · 1:1 CALLS
            </p>
            <h2 className="text-[28px] sm:text-[32px] font-bold leading-[1.18] tracking-[-0.02em] text-white max-w-[490px]">
              Get paid for your time, and let brands come to you
            </h2>
            <p className="mt-4 text-[14.5px] leading-[1.58] text-[#b5b5c0] max-w-[515px]">
              Fans book paid video or voice calls with you. Brands book calls to talk collabs. You set the hours and prices — and approve every request.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => navigate('/bookings/availability')}
                className="h-[46px] px-[22px] rounded-[10px] bg-white text-[#18171d] text-[14px] font-semibold inline-flex items-center gap-2 hover:bg-[#f2f2f5] transition-colors cursor-pointer"
              >
                <span>Set up bookings</span>
                <ArrowUpRight size={16} weight="bold" />
              </button>
              <button
                type="button"
                onClick={() => navigate('/bookings')}
                className="h-[46px] px-4 rounded-[10px] border border-white/15 text-[13.5px] font-medium text-[#d4d4dc] hover:bg-white/10 transition-colors cursor-pointer"
              >
                View active calls
              </button>
            </div>

            <p className="mt-4 text-[12px] text-[#8d8d98]">
              Takes about 3 minutes. Nothing goes live until you share your link.
            </p>
          </div>

          {/* Right Concentric Visual + Floating Request Card */}
          <div className="relative w-full max-w-[360px] h-[270px] flex items-center justify-center shrink-0">
            <div className="size-[300px] rounded-full border border-white/[0.06] flex items-center justify-center">
              <div className="size-[220px] rounded-full border border-white/[0.08] flex items-center justify-center">
                <div className="size-[140px] rounded-full bg-white/[0.03]" />
              </div>
            </div>

            <div className="absolute top-[52px] left-1/2 -translate-x-1/2 -rotate-[3deg] w-[272px] rounded-[12px] bg-white text-[#18171d] p-4 shadow-[0px_18px_40px_rgba(0,0,0,0.45)]">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="size-[26px] rounded-full bg-[#e8e8ee] text-[#353241] text-[12px] font-semibold flex items-center justify-center shrink-0">
                    P
                  </div>
                  <div>
                    <p className="text-[13.5px] font-semibold text-[#18171d] leading-tight">
                      Priya Sharma
                    </p>
                    <p className="text-[11px] text-[#6c6c77] mt-0.5">
                      Video · 30 min · Thu 4:00 PM
                    </p>
                  </div>
                </div>
                <span className="text-[13px] font-bold text-[#18171d] shrink-0">
                  ₹1,500
                </span>
              </div>

              <div className="mt-3.5 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setPreviewResponse('declined');
                    setToastMsg('Preview: Priya would be refunded automatically');
                  }}
                  className="h-[34px] rounded-[8px] border border-[#e2e0e6] bg-white text-[12.5px] font-semibold text-[#353241] hover:bg-[#fafaf8] cursor-pointer"
                >
                  {previewResponse === 'declined' ? 'Declined' : 'Decline'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPreviewResponse('accepted');
                    setToastMsg('Preview: Call added to your Upcoming list');
                  }}
                  className="h-[34px] rounded-[8px] bg-[#18171d] text-white text-[12.5px] font-semibold hover:bg-[#2a2833] cursor-pointer"
                >
                  {previewResponse === 'accepted' ? 'Accepted ✓' : 'Accept'}
                </button>
              </div>
            </div>

            <div className="absolute bottom-[22px] right-2 rotate-[2deg] rounded-full bg-white text-[#18171d] px-3.5 py-1.5 shadow-[0px_10px_24px_rgba(0,0,0,0.35)] flex items-center gap-2 text-[11.5px] font-medium">
              <Handshake size={13} className="text-[#18171d]" />
              <span>Nike wants a collab call</span>
            </div>
          </div>
        </section>

        {/* Get Started Checklist */}
        <section className="mt-5 rounded-[14px] border border-[#e2e0e6] bg-white overflow-hidden">
          <div className="px-6 sm:px-7 py-4 border-b border-[#ecebef] flex flex-wrap items-center justify-between gap-4">
            <p className="text-[11.5px] font-semibold tracking-[0.05em] uppercase text-[#5f5f69]">
              GET STARTED · 3 STEPS
            </p>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <span
                  className={`h-[4px] w-[28px] rounded-full ${
                    completedSteps >= 1 ? 'bg-[#18171d]' : 'bg-[#e6e5eb]'
                  }`}
                />
                <span
                  className={`h-[4px] w-[28px] rounded-full ${
                    completedSteps >= 2 ? 'bg-[#18171d]' : 'bg-[#e6e5eb]'
                  }`}
                />
                <span
                  className={`h-[4px] w-[28px] rounded-full ${
                    completedSteps >= 3 ? 'bg-[#18171d]' : 'bg-[#e6e5eb]'
                  }`}
                />
              </div>
              <span className="text-[12px] font-medium text-[#6c6c77]">
                {completedSteps} of 3 done
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#ecebef]">
            {/* Step 1 */}
            <div className="p-6 sm:px-7 sm:py-6 flex flex-col justify-between">
              <div>
                <div className="size-[30px] rounded-[8px] border border-[#e2e0e6] bg-[#fafaf8] text-[#18171d] text-[13px] font-semibold flex items-center justify-center">
                  {hoursDone ? <Check size={14} weight="bold" /> : '1'}
                </div>
                <h3 className="mt-3 text-[16px] font-semibold text-[#18171d]">
                  Set your hours
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-[1.5] text-[#5f5f69]">
                  Pick the days and times people can book you, and what each video or voice call costs.
                </p>
              </div>
              <div className="mt-5 flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setHoursDone(true);
                    navigate('/bookings/availability');
                  }}
                  className="h-[34px] px-4 rounded-[8px] bg-[#18171d] text-white text-[13px] font-semibold inline-flex items-center gap-2 hover:bg-[#2a2833] cursor-pointer"
                >
                  <Calendar size={14} />
                  <span>Set hours</span>
                </button>
              </div>
            </div>

            {/* Step 3 (Optional) */}
            <div className="p-6 sm:px-7 sm:py-6 flex flex-col justify-between">
              <div>
                <div className="size-[30px] rounded-[8px] border border-[#e2e0e6] bg-[#fafaf8] text-[#18171d] text-[13px] font-semibold flex items-center justify-center">
                  {linkShared ? <Check size={14} weight="bold" /> : '3'}
                </div>
                <div className="mt-3 flex items-center gap-2">
                  <h3 className="text-[16px] font-semibold text-[#18171d]">
                    Share your link
                  </h3>
                  <span className="h-[22px] px-2.5 rounded-full bg-[#f1f0f5] text-[11.5px] font-medium text-[#5f5f69] inline-flex items-center">
                    Optional
                  </span>
                </div>
                <p className="mt-1.5 text-[13.5px] leading-[1.5] text-[#5f5f69]">
                  Add your booking link to your bio, stories, or Creator Studio page when you’re ready to accept requests.
                </p>
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyBookingLink}
                  className="h-[34px] px-3.5 rounded-[8px] border border-[#e2e0e6] bg-white text-[13px] font-semibold text-[#353241] inline-flex items-center gap-1.5 hover:bg-[#fafaf8] cursor-pointer"
                >
                  <Copy size={14} />
                  <span>Copy creator.link/aisha</span>
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/onboarding/website')}
                  className="h-[34px] px-3 rounded-[8px] text-[13px] font-medium text-[#5f5f69] hover:text-[#18171d] inline-flex items-center gap-1 cursor-pointer"
                >
                  <LinkSimple size={14} />
                  <span>Preview page</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>

      {toastMsg && (
        <ToastBanner
          message={toastMsg}
          actionLabel="Dismiss"
          onAction={() => setToastMsg(null)}
        />
      )}
    </DashboardLayout>
  );
}
