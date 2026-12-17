import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  ArrowUpRight,
  Broadcast,
  Calendar,
  CaretRight,
  Check,
  Clock,
  Copy,
  Microphone,
  Phone,
  Sparkle,
  TrendUp,
  VideoCamera,
  Wallet,
  X,
} from '@phosphor-icons/react';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { Avatar } from '../components/ui/Avatar';
import { ToastBanner } from '../components/ui/ToastBanner';
import { useApp } from '../context/AppContext';
import { DECLINE_REASONS } from '../data/bookingsData';

function KpiCard({ title, value, delta }) {
  return (
    <div className="rounded-[12px] border border-[#e6e5eb] bg-white p-[11px] flex flex-col justify-between min-h-[134px]">
      <div className="rounded-[8px] bg-[#f7f7fa] p-2.5 flex items-start gap-2.5">
        <div className="size-[22px] rounded-[6px] bg-[#f1ecf7] text-[#613584] flex items-center justify-center shrink-0 mt-0.5">
          <Broadcast size={14} />
        </div>
        <div className="min-w-0">
          <p className="text-[13px] font-medium text-[#5f5f69] truncate">{title}</p>
          <p className="mt-1 text-[22px] font-bold tracking-[-0.02em] text-[#18171d] leading-tight">
            {value}
          </p>
        </div>
      </div>
      <div className="mt-3 px-1.5 flex items-center gap-1.5 text-[12.5px] font-medium text-[#339933]">
        <TrendUp size={15} weight="bold" />
        <span>{delta}</span>
      </div>
    </div>
  );
}

export function BookingsCallsPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const {
    callRequests,
    setCallRequests,
    brandRequests,
    setBrandRequests,
    upcomingCalls,
    setUpcomingCalls,
  } = useApp();

  const viewParam = searchParams.get('view') || searchParams.get('state') || 'default';
  const audienceParam = searchParams.get('audience') === 'brands' ? 'brands' : 'fans';
  const panelParam = searchParams.get('panel');
  const modalParam = searchParams.get('modal');
  const menuParam = searchParams.get('menu');

  const [audience, setAudience] = useState(audienceParam);
  const [showPastCalls, setShowPastCalls] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [declineTarget, setDeclineTarget] = useState(null);
  const [declineReason, setDeclineReason] = useState(DECLINE_REASONS[0]);
  const [declineMessage, setDeclineMessage] = useState('');
  const [sendBookingLink, setSendBookingLink] = useState(true);
  const [declinedUndoItem, setDeclinedUndoItem] = useState(null);
  const [toast, setToast] = useState(null);
  const [openMenuId, setOpenMenuId] = useState(menuParam === 'upcoming' ? 'kabir' : null);
  const [cancelAllOpen, setCancelAllOpen] = useState(false);
  const [liveRoomOpen, setLiveRoomOpen] = useState(false);
  const [micOn, setMicOn] = useState(true);
  const [camOn, setCamOn] = useState(true);

  const isJoinWindow = viewParam === 'join-window';
  const isLive = viewParam === 'live';
  const isDeclinedDemo = viewParam === 'declined';

  useEffect(() => {
    setAudience(audienceParam);
  }, [audienceParam]);

  useEffect(() => {
    if (panelParam === 'priya') {
      const found = callRequests.find((r) => r.id === 'priya') || callRequests[0] || null;
      setSelectedRequest(found);
    }
    if (modalParam === 'decline') {
      const found = callRequests.find((r) => r.id === 'priya') || callRequests[0] || null;
      setDeclineTarget(found);
    }
    if (viewParam === 'declined') {
      setToast({
        message: 'Request declined · Priya is refunded ₹1,500',
        undoItem: callRequests.find((r) => r.id === 'priya') || null,
      });
    }
    if (menuParam === 'upcoming') {
      setOpenMenuId('kabir');
    }
  }, [panelParam, modalParam, viewParam, menuParam, callRequests]);

  const activeRequests =
    audience === 'brands'
      ? brandRequests
      : isDeclinedDemo
      ? callRequests.filter((r) => r.id !== 'priya')
      : callRequests;

  const handleAcceptRequest = (req) => {
    if (audience === 'brands') {
      setBrandRequests((prev) => prev.filter((item) => item.id !== req.id));
    } else {
      setCallRequests((prev) => prev.filter((item) => item.id !== req.id));
    }

    const newUpcoming = {
      id: `${req.id}-${Date.now()}`,
      dayLabel: req.whenShort.split(',')[0].toUpperCase(),
      dayNumber: req.whenShort.match(/\d+/)?.[0] || '8',
      isToday: false,
      name: req.name,
      initial: req.initial,
      avatar: req.avatar,
      callType: req.callType,
      summary: `${req.whenShort.split('·')[1]?.trim() || '4:00 PM'} · ${req.callLabel} · ${req.price}`,
      nextCallSummary: `${req.whenShort} · ${req.callLabel}`,
      notifSummary: `${req.name} · ${req.callLabel}`,
      startsIn: null,
      startsInShort: null,
      opensAt: null,
    };
    setUpcomingCalls((prev) => [...prev, newUpcoming]);
    setSelectedRequest(null);
    setToast({
      message: `Request accepted · ${req.name} added to Upcoming`,
      undoItem: null,
    });
  };

  const handleOpenDecline = (req) => {
    setSelectedRequest(null);
    setDeclineTarget(req);
    setDeclineReason(DECLINE_REASONS[0]);
    setDeclineMessage('');
    setSendBookingLink(true);
  };

  const handleConfirmDecline = () => {
    if (!declineTarget) return;
    const removed = declineTarget;
    if (audience === 'brands') {
      setBrandRequests((prev) => prev.filter((item) => item.id !== removed.id));
    } else {
      setCallRequests((prev) => prev.filter((item) => item.id !== removed.id));
    }
    setDeclinedUndoItem({ item: removed, audience });
    setToast({
      message: `Request declined · ${removed.name.split(' ')[0]} is refunded ${removed.price}`,
      undoItem: removed,
    });
    setDeclineTarget(null);
  };

  const handleUndoToast = () => {
    if (declinedUndoItem) {
      if (declinedUndoItem.audience === 'brands') {
        setBrandRequests((prev) => [declinedUndoItem.item, ...prev]);
      } else {
        setCallRequests((prev) => [declinedUndoItem.item, ...prev]);
      }
      setDeclinedUndoItem(null);
    } else if (isDeclinedDemo) {
      setSearchParams({});
    }
    setToast(null);
  };

  const handleCancelUpcoming = (callId) => {
    const target = upcomingCalls.find((c) => c.id === callId);
    setUpcomingCalls((prev) => prev.filter((c) => c.id !== callId));
    setOpenMenuId(null);
    if (target) {
      setToast({
        message: `Call with ${target.name} cancelled · Full refund sent`,
        undoItem: null,
      });
    }
  };

  const handleCancelAllUpcoming = () => {
    setUpcomingCalls([]);
    setCancelAllOpen(false);
    setOpenMenuId(null);
    setToast({
      message: 'All upcoming calls cancelled · Refunds issued automatically',
      undoItem: null,
    });
  };

  const handleCopyBookingLink = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText('https://creator.link/aisha').catch(() => {});
    }
    setToast({
      message: 'Booking link copied · creator.link/aisha',
      undoItem: null,
    });
  };

  const kabirCall = upcomingCalls[0] || null;
  const showSideStats = isDeclinedDemo || Boolean(declineTarget);
  const showDrawerMode = Boolean(selectedRequest) || Boolean(declineTarget) || menuParam === 'upcoming';

  return (
    <DashboardLayout dimmed={Boolean(selectedRequest) || Boolean(declineTarget) || cancelAllOpen}>
      <div className="max-w-[1174px] mx-auto px-5 sm:px-8 lg:px-10 py-8 pb-24">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-[28px] font-semibold tracking-[-0.02em] text-[#18171d] leading-[1.2]">
              Calls
            </h1>
            <p className="mt-1 text-[14px] text-[#5f5f69]">
              Manage 1:1 call requests from fans and brands, and your upcoming calls.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => navigate('/bookings/availability')}
              className="h-[42px] px-4 rounded-[10px] border border-[#e2e0e6] bg-white text-[13.5px] font-semibold text-[#18171d] inline-flex items-center gap-2 hover:bg-[#fafaf8] cursor-pointer"
            >
              <Calendar size={16} />
              <span>Manage availability</span>
            </button>
          </div>
        </div>

        {/* KPI Cards Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-7">
          <KpiCard title="Total live streams" value="1,000" delta="+12 from last week" />
          <KpiCard title="Total video calls" value="1,000" delta="+12 from last week" />
          <KpiCard title="Total audio calls" value="1,000" delta="+12 from last week" />
          <KpiCard title="Total bookings" value="1,000" delta="+12 from last week" />
        </div>

        {/* Main 2-Column Body */}
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_340px] gap-6 items-start">
          {/* Left Column */}
          <div>
            {/* Audience / Past calls toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <div className="inline-flex items-center rounded-[10px] bg-[#f5f4f8] p-1 border border-[#e8e7ed]">
                <button
                  type="button"
                  onClick={() => setAudience('brands')}
                  className={`h-[30px] px-3.5 rounded-[7px] text-[13px] font-medium transition-colors cursor-pointer ${
                    audience === 'brands'
                      ? 'bg-white text-[#18171d] shadow-xs font-semibold'
                      : 'text-[#5f5f69] hover:text-[#18171d]'
                  }`}
                >
                  Brands
                </button>
                <button
                  type="button"
                  onClick={() => setAudience('fans')}
                  className={`h-[30px] px-3.5 rounded-[7px] text-[13px] font-medium transition-colors cursor-pointer ${
                    audience === 'fans'
                      ? 'bg-white text-[#18171d] shadow-xs font-semibold'
                      : 'text-[#5f5f69] hover:text-[#18171d]'
                  }`}
                >
                  Fans
                </button>
              </div>

              <button
                type="button"
                onClick={() => setShowPastCalls((p) => !p)}
                className="text-[13px] font-medium text-[#5f5f69] hover:text-[#18171d] inline-flex items-center gap-1 cursor-pointer"
              >
                <span>{showPastCalls ? 'Back to active calls' : 'Past calls'}</span>
                <CaretRight size={12} />
              </button>
            </div>

            {showPastCalls ? (
              <section className="rounded-[12px] border border-[#e2e0e6] bg-white divide-y divide-[#ecebef]">
                {[
                  { name: 'Neha Verma', date: 'Mon, Oct 2 · 5:00 – 5:30 PM', type: 'Video · 30 min', price: '₹1,500', status: 'Completed' },
                  { name: 'Arjun Patel', date: 'Fri, Sep 29 · 11:00 – 11:15 AM', type: 'Voice · 15 min', price: '₹800', status: 'Completed' },
                ].map((past) => (
                  <div key={past.name} className="p-5 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <Avatar initial={past.name[0]} size={32} />
                      <div>
                        <p className="text-[14px] font-semibold text-[#18171d]">{past.name}</p>
                        <p className="text-[12.5px] text-[#6c6c77]">
                          {past.date} · {past.type}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-[14px] font-semibold text-[#18171d]">{past.price}</p>
                      <span className="text-[12px] text-[#4e8e64] font-medium">{past.status}</span>
                    </div>
                  </div>
                ))}
              </section>
            ) : (
              <>
                {/* NEEDS YOUR RESPONSE */}
                <section className="mb-7">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-[11.5px] font-semibold tracking-[0.05em] uppercase text-[#5f5f69]">
                        NEEDS YOUR RESPONSE
                      </span>
                      <span className="h-[18px] min-w-[22px] px-1.5 rounded-full bg-[#18171d] text-white text-[11px] font-semibold inline-flex items-center justify-center">
                        {activeRequests.length}
                      </span>
                    </div>
                    <span className="text-[12px] text-[#6c6c77]">
                      Requests expire if not answered in 48h
                    </span>
                  </div>

                  {activeRequests.length === 0 ? (
                    <div className="rounded-[12px] border border-[#e2e0e6] bg-[#fafaf8] p-6 text-center">
                      <p className="text-[14px] font-medium text-[#18171d]">
                        All caught up
                      </p>
                      <p className="mt-1 text-[13px] text-[#6c6c77]">
                        New {audience} requests will show up here for your approval.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {activeRequests.map((req) => (
                        <div
                          key={req.id}
                          className="rounded-[12px] border border-[#e2e0e6] bg-white p-5 transition-shadow hover:shadow-[0px_2px_10px_rgba(0,0,0,0.03)]"
                        >
                          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                            <div className="flex items-start gap-2.5">
                              <Avatar
                                src={req.avatar}
                                initial={req.initial}
                                name={req.name}
                                size={24}
                              />
                              <div>
                                <div className="flex flex-wrap items-center gap-2">
                                  <h3 className="text-[15px] font-semibold text-[#18171d]">
                                    {req.name}
                                  </h3>
                                  <span className="inline-flex items-center gap-1.5 h-[22px] px-2.5 rounded-full bg-[#f5f4f8] border border-[#e7e6ec] text-[11.5px] font-medium text-[#353241]">
                                    {req.callType === 'Video' ? (
                                      <VideoCamera size={12} />
                                    ) : (
                                      <Phone size={12} />
                                    )}
                                    <span>{req.callLabel}</span>
                                  </span>
                                </div>
                                <p className="mt-0.5 text-[12.5px] text-[#6c6c77]">
                                  {req.handle} · {req.tag}
                                </p>
                              </div>
                            </div>

                            <div className="flex sm:flex-col items-center sm:items-end justify-between gap-1.5 shrink-0">
                              <span className="text-[15px] font-bold text-[#18171d]">
                                {req.price}
                              </span>
                              <span className="inline-flex items-center gap-1 h-[22px] px-2.5 rounded-full bg-[#fdf4e6] text-[#9b6010] text-[11.5px] font-medium">
                                <Clock size={11} />
                                <span>{req.respondIn}</span>
                              </span>
                            </div>
                          </div>

                          <div className="mt-3.5 space-y-2">
                            <div className="flex items-center gap-1.5 text-[13px] font-medium text-[#353241]">
                              <Calendar size={14} className="text-[#5f5f69]" />
                              <span>{req.whenShort}</span>
                            </div>

                            {req.conflictNote && (
                              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[6px] bg-[#18171d] text-white text-[11.5px] font-medium">
                                <Clock size={11} />
                                <span>{req.conflictNote}</span>
                              </div>
                            )}

                            <p className="text-[13px] text-[#5f5f69] pl-0 sm:pl-9">
                              {req.messageShort}
                            </p>
                          </div>

                          <div className="mt-4 pt-3 border-t border-[#f0eff4] flex flex-wrap items-center justify-between gap-3">
                            <button
                              type="button"
                              onClick={() => setSelectedRequest(req)}
                              className="inline-flex items-center gap-1 text-[13px] font-medium text-[#353241] hover:text-[#18171d] cursor-pointer"
                            >
                              <span>View details</span>
                              <CaretRight size={12} />
                            </button>

                            <div className="flex items-center gap-2.5">
                              <button
                                type="button"
                                onClick={() => handleOpenDecline(req)}
                                className="h-[35px] px-4 rounded-[8px] border border-[#e2e0e6] bg-white text-[13px] font-semibold text-[#353241] hover:bg-[#fafaf8] cursor-pointer"
                              >
                                Decline
                              </button>
                              <button
                                type="button"
                                onClick={() => handleAcceptRequest(req)}
                                className="h-[35px] px-4 rounded-[8px] bg-[#18171d] text-white text-[13px] font-semibold hover:bg-[#2a2833] cursor-pointer"
                              >
                                Accept
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </section>

                {/* UPCOMING */}
                <section>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-[11.5px] font-semibold tracking-[0.05em] uppercase text-[#5f5f69]">
                      UPCOMING
                    </span>
                    <span className="h-[18px] min-w-[22px] px-1.5 rounded-full bg-[#efedf5] text-[#353241] text-[11px] font-semibold inline-flex items-center justify-center">
                      {upcomingCalls.length}
                    </span>
                  </div>

                  {upcomingCalls.length === 0 ? (
                    <div className="rounded-[12px] border border-[#e2e0e6] bg-[#fafaf8] p-6 text-center">
                      <p className="text-[14px] font-medium text-[#18171d]">
                        No upcoming calls
                      </p>
                      <p className="mt-1 text-[13px] text-[#6c6c77]">
                        Accepted requests appear here automatically.
                      </p>
                    </div>
                  ) : (
                    <div className="rounded-[12px] border border-[#e2e0e6] bg-white divide-y divide-[#ecebef]">
                      {upcomingCalls.map((call, index) => {
                        const isFirstToday = index === 0 && call.isToday;
                        return (
                          <div
                            key={call.id}
                            className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative"
                          >
                            <div className="flex items-center gap-4 min-w-0">
                              <div
                                className={`w-[54px] h-[54px] rounded-[10px] flex flex-col items-center justify-center shrink-0 ${
                                  isFirstToday
                                    ? 'bg-[#18171d] text-white'
                                    : 'bg-[#f4f3f7] text-[#18171d]'
                                }`}
                              >
                                <span className="text-[10px] font-semibold uppercase tracking-[0.04em] opacity-80">
                                  {call.dayLabel}
                                </span>
                                <span className="text-[18px] font-bold leading-none mt-1">
                                  {call.dayNumber}
                                </span>
                              </div>

                              <div className="flex items-center gap-3 min-w-0">
                                <Avatar
                                  src={call.avatar}
                                  initial={call.initial}
                                  name={call.name}
                                  size={28}
                                />
                                <div className="min-w-0">
                                  <p className="text-[14.5px] font-semibold text-[#18171d]">
                                    {call.name}
                                  </p>
                                  <p className="mt-0.5 text-[12.5px] text-[#6c6c77] flex items-center gap-1.5 flex-wrap">
                                    {call.callType === 'Video' ? (
                                      <VideoCamera size={13} />
                                    ) : (
                                      <Phone size={13} />
                                    )}
                                    <span>{call.summary}</span>
                                  </p>
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center gap-2.5 self-end sm:self-center shrink-0">
                              {isFirstToday ? (
                                isLive ? (
                                  <>
                                    <span className="inline-flex items-center gap-1.5 h-[26px] px-2.5 rounded-full bg-[#fdf2f2] text-[#c8534f] text-[12px] font-semibold">
                                      <span className="size-[6px] rounded-full bg-[#c8534f]" />
                                      <span>Live</span>
                                    </span>
                                    <button
                                      type="button"
                                      onClick={() => setLiveRoomOpen(true)}
                                      className="h-[35px] px-4 rounded-[8px] bg-[#c8534f] hover:bg-[#b54743] text-white text-[13px] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                                    >
                                      <VideoCamera size={14} />
                                      <span>Join now</span>
                                    </button>
                                  </>
                                ) : isJoinWindow ? (
                                  <>
                                    <span className="inline-flex items-center h-[26px] px-2.5 rounded-full bg-[#e9f2ed] text-[#4e8e64] text-[12px] font-semibold">
                                      Starts in 8 min
                                    </span>
                                    <button
                                      type="button"
                                      onClick={() => setLiveRoomOpen(true)}
                                      className="h-[35px] px-4 rounded-[8px] bg-[#18171d] hover:bg-[#2a2833] text-white text-[13px] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                                    >
                                      <VideoCamera size={14} />
                                      <span>Join</span>
                                    </button>
                                  </>
                                ) : (
                                  <span className="text-[12.5px] text-[#6c6c77] font-medium px-2">
                                    {call.startsIn}
                                  </span>
                                )
                              ) : (
                                <button
                                  type="button"
                                  onClick={() =>
                                    setToast({
                                      message: `${call.name} · ${call.summary}`,
                                      undoItem: null,
                                    })
                                  }
                                  className="h-[34px] px-3.5 rounded-[8px] border border-[#e2e0e6] bg-white text-[13px] font-medium text-[#353241] hover:bg-[#fafaf8] cursor-pointer"
                                >
                                  Details
                                </button>
                              )}

                              <div className="relative">
                                <button
                                  type="button"
                                  onClick={() =>
                                    setOpenMenuId(openMenuId === call.id ? null : call.id)
                                  }
                                  aria-label={`More actions for ${call.name}`}
                                  className="size-[34px] rounded-[8px] border border-[#e2e0e6] bg-white text-[#5f5f69] hover:text-[#18171d] hover:bg-[#fafaf8] flex items-center justify-center cursor-pointer"
                                >
                                  ⋯
                                </button>

                                {openMenuId === call.id && (
                                  <div className="absolute right-0 top-[40px] z-30 w-[160px] rounded-[10px] border border-[#e2e0e6] bg-white shadow-[0px_10px_28px_rgba(0,0,0,0.12)] py-1.5">
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setOpenMenuId(null);
                                        setToast({
                                          message: `Details: ${call.name} · ${call.summary}`,
                                          undoItem: null,
                                        });
                                      }}
                                      className="w-full px-3.5 py-2 text-left text-[13px] text-[#353241] hover:bg-[#f7f7fa] cursor-pointer"
                                    >
                                      View details
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => handleCancelUpcoming(call.id)}
                                      className="w-full px-3.5 py-2 text-left text-[13px] font-medium text-[#c8534f] hover:bg-[#fdf2f2] cursor-pointer"
                                    >
                                      Cancel call
                                    </button>
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {upcomingCalls.length > 0 && (
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setCancelAllOpen(true)}
                        className="h-[36px] px-4 rounded-[8px] bg-[#c8534f] hover:bg-[#b54743] text-white text-[13px] font-semibold cursor-pointer"
                      >
                        Cancel all upcoming calls
                      </button>

                      {/* State preview quick switcher for testing C1 / C48 / C50 */}
                      <div className="flex items-center gap-1.5 text-[11.5px] text-[#6c6c77]">
                        <span>State:</span>
                        <button
                          type="button"
                          onClick={() => setSearchParams({})}
                          className={`px-2 py-0.5 rounded border cursor-pointer ${
                            viewParam === 'default'
                              ? 'border-[#18171d] text-[#18171d] font-medium'
                              : 'border-[#e2e0e6]'
                          }`}
                        >
                          Default
                        </button>
                        <button
                          type="button"
                          onClick={() => setSearchParams({ view: 'join-window' })}
                          className={`px-2 py-0.5 rounded border cursor-pointer ${
                            isJoinWindow
                              ? 'border-[#18171d] text-[#18171d] font-medium'
                              : 'border-[#e2e0e6]'
                          }`}
                        >
                          8m window
                        </button>
                        <button
                          type="button"
                          onClick={() => setSearchParams({ view: 'live' })}
                          className={`px-2 py-0.5 rounded border cursor-pointer ${
                            isLive
                              ? 'border-[#c8534f] text-[#c8534f] font-medium'
                              : 'border-[#e2e0e6]'
                          }`}
                        >
                          Live
                        </button>
                      </div>
                    </div>
                  )}
                </section>
              </>
            )}
          </div>

          {/* Right Column */}
          <aside className="space-y-4">
            {showSideStats && (
              <div className="space-y-2.5">
                <div className="rounded-[12px] border border-[#e6e5eb] bg-white px-4 py-3.5 flex items-center justify-between">
                  <span className="text-[13px] text-[#5f5f69]">Needs your response</span>
                  <span className="text-[18px] font-bold text-[#18171d]">
                    {String(activeRequests.length).padStart(2, '0')}
                  </span>
                </div>
                <div className="rounded-[12px] border border-[#e6e5eb] bg-white px-4 py-3.5 flex items-center justify-between">
                  <span className="text-[13px] text-[#5f5f69]">Upcoming this week</span>
                  <span className="text-[18px] font-bold text-[#18171d]">
                    {String(upcomingCalls.length).padStart(2, '0')}
                  </span>
                </div>
                <div className="rounded-[12px] border border-[#e6e5eb] bg-white px-4 py-3.5">
                  <p className="text-[12.5px] text-[#5f5f69]">Earned from calls · Oct</p>
                  <div className="mt-1 flex items-baseline justify-between">
                    <span className="text-[20px] font-bold text-[#18171d]">₹24,300</span>
                    <span className="text-[12px] font-medium text-[#339933]">
                      +18% vs September
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Next Call Dark Card */}
            {kabirCall && (
              <div className="rounded-[14px] bg-[#1e1d22] text-white p-5">
                <div className="flex items-center justify-between gap-2">
                  {isLive ? (
                    <span className="inline-flex items-center gap-1.5 h-[22px] px-2.5 rounded-full bg-[#3a2024] text-[#f28b88] text-[11.5px] font-semibold">
                      <span className="size-[6px] rounded-full bg-[#c8534f]" />
                      <span>Live now</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center h-[22px] px-2.5 rounded-full bg-white/10 text-[#d4d4dc] text-[11.5px] font-medium">
                      Next call
                    </span>
                  )}

                  <span className="text-[12px] text-[#a0a0ad]">
                    {isLive
                      ? 'Started 2 min ago'
                      : isJoinWindow
                      ? 'in 8 min'
                      : kabirCall.startsInShort || 'in 2h 15m'}
                  </span>
                </div>

                <div className="mt-4 flex items-center gap-3">
                  <Avatar
                    initial={kabirCall.initial}
                    size={40}
                    variant="dark"
                  />
                  <div className="min-w-0">
                    <p className="text-[15px] font-semibold text-white truncate">
                      {kabirCall.name}
                    </p>
                    <p className="text-[12.5px] text-[#a0a0ad] truncate">
                      {kabirCall.nextCallSummary}
                    </p>
                  </div>
                </div>

                {isLive ? (
                  <button
                    type="button"
                    onClick={() => setLiveRoomOpen(true)}
                    className="mt-4 w-full h-[38px] rounded-[9px] bg-[#c8534f] hover:bg-[#b54743] text-white text-[13.5px] font-semibold cursor-pointer"
                  >
                    Join now
                  </button>
                ) : isJoinWindow ? (
                  <button
                    type="button"
                    onClick={() => setLiveRoomOpen(true)}
                    className="mt-4 w-full h-[38px] rounded-[9px] bg-white hover:bg-[#f2f2f5] text-[#18171d] text-[13.5px] font-semibold cursor-pointer"
                  >
                    Join call
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setLiveRoomOpen(true)}
                    className="mt-4 w-full h-[38px] rounded-[9px] bg-white/10 hover:bg-white/15 text-[#d4d4dc] text-[13px] font-medium cursor-pointer"
                  >
                    Opens at 3:50 PM
                  </button>
                )}

                <p className="mt-3 text-[12px] text-[#8d8d98]">
                  {isLive
                    ? 'Kabir is waiting for you.'
                    : isJoinWindow
                    ? 'Check your camera and mic in the lobby before Kabir joins.'
                    : 'You can join 10 minutes before the call.'}
                </p>
              </div>
            )}

            {/* AI Agent Banner */}
            <div className="rounded-[12px] border border-[#e6e5eb] bg-[#fafaf8] p-4 flex items-center justify-between gap-3">
              <div className="flex items-start gap-2.5 min-w-0">
                <Sparkle size={16} className="text-[#523df5] shrink-0 mt-0.5" weight="fill" />
                <p className="text-[12.5px] leading-[1.4] text-[#353241]">
                  Your AI agent spoke with 2 brands — Zomato and Lenskart
                </p>
              </div>
              <button
                type="button"
                onClick={() => setAudience('brands')}
                className="text-[12.5px] font-semibold text-[#18171d] hover:underline inline-flex items-center gap-0.5 shrink-0 cursor-pointer"
              >
                <span>View in Brands</span>
                <CaretRight size={12} />
              </button>
            </div>

            {/* Your Booking Link Card (shown cleanly below) */}
            {(showSideStats || showDrawerMode) && (
              <div className="rounded-[12px] border border-[#e6e5eb] bg-white p-4">
                <p className="text-[12px] font-medium text-[#6c6c77]">Your booking link</p>
                <div className="mt-2 flex items-center justify-between gap-2 rounded-[8px] border border-[#e2e0e6] bg-[#fafaf8] px-3 py-2">
                  <span className="text-[13px] font-medium text-[#18171d] truncate">
                    creator.link/aisha
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyBookingLink}
                    className="text-[12px] font-semibold text-[#353241] hover:text-[#18171d] inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Copy size={12} />
                    <span>Copy</span>
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('/onboarding/website')}
                  className="mt-2.5 inline-flex items-center gap-1 text-[12.5px] font-medium text-[#5f5f69] hover:text-[#18171d] cursor-pointer"
                >
                  <ArrowUpRight size={13} />
                  <span>Preview booking page</span>
                </button>
              </div>
            )}
          </aside>
        </div>
      </div>

      {/* C23 Right Side Panel Drawer */}
      {selectedRequest && (
        <div
          className="fixed inset-0 z-40 flex justify-end bg-black/25"
          onClick={() => setSelectedRequest(null)}
        >
          <div
            className="w-full max-w-[500px] h-full bg-white shadow-[-12px_0_40px_rgba(0,0,0,0.12)] flex flex-col justify-between overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-7">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <Avatar
                    src={selectedRequest.avatar}
                    initial={selectedRequest.initial}
                    name={selectedRequest.name}
                    size={52}
                  />
                  <div>
                    <h2 className="text-[20px] font-semibold text-[#18171d]">
                      {selectedRequest.name}
                    </h2>
                    <p className="text-[13.5px] text-[#6c6c77]">
                      {selectedRequest.handle} · {selectedRequest.fanSince}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedRequest(null)}
                  aria-label="Close details"
                  className="p-1.5 rounded-[8px] text-[#6c6c77] hover:text-[#18171d] hover:bg-[#f5f4f8] cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2">
                <span className="h-[26px] px-3 rounded-full bg-[#f5f4f8] text-[#353241] text-[12px] font-medium inline-flex items-center">
                  {selectedRequest.tag}
                </span>
                <span className="h-[26px] px-3 rounded-full bg-[#fdf4e6] text-[#9b6010] text-[12px] font-medium inline-flex items-center gap-1">
                  <Clock size={12} />
                  <span>{selectedRequest.respondIn}</span>
                </span>
              </div>

              <div className="mt-6 space-y-5 border-t border-[#ecebef] pt-5">
                <div>
                  <p className="text-[12px] font-medium text-[#6c6c77]">Call</p>
                  <p className="mt-1 text-[14.5px] font-medium text-[#18171d] flex items-center gap-2">
                    {selectedRequest.callType === 'Video' ? (
                      <VideoCamera size={15} />
                    ) : (
                      <Phone size={15} />
                    )}
                    <span>{selectedRequest.fullCallLabel}</span>
                  </p>
                </div>

                <div>
                  <p className="text-[12px] font-medium text-[#6c6c77]">When</p>
                  <p className="mt-1 text-[14.5px] font-medium text-[#18171d]">
                    {selectedRequest.whenFull}
                  </p>
                  {selectedRequest.conflictFullNote && (
                    <p className="mt-1.5 text-[12.5px] text-[#9b6010]">
                      {selectedRequest.conflictFullNote}
                    </p>
                  )}
                </div>

                <div>
                  <p className="text-[12px] font-medium text-[#6c6c77]">Payment</p>
                  <p className="mt-1 text-[14.5px] font-semibold text-[#18171d]">
                    {selectedRequest.price} paid
                  </p>
                  <p className="mt-0.5 text-[12.5px] text-[#6c6c77]">
                    {selectedRequest.paymentNote}
                  </p>
                </div>

                <div>
                  <p className="text-[12px] font-medium text-[#6c6c77]">
                    Message from {selectedRequest.name.split(' ')[0]}
                  </p>
                  <div className="mt-2 rounded-[10px] bg-[#f7f6fa] border border-[#ecebef] p-4 text-[13.5px] leading-[1.5] text-[#353241]">
                    {selectedRequest.messageFull}
                  </div>
                </div>
              </div>
            </div>

            <div className="px-7 py-5 border-t border-[#ecebef] bg-[#fafaf8] flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => handleOpenDecline(selectedRequest)}
                className="h-[40px] px-5 rounded-[9px] border border-[#e5b5b3] bg-white text-[13.5px] font-semibold text-[#c8534f] hover:bg-[#fdf2f2] cursor-pointer"
              >
                Decline
              </button>
              <button
                type="button"
                onClick={() => handleAcceptRequest(selectedRequest)}
                className="h-[40px] px-5 rounded-[9px] bg-[#18171d] text-white text-[13.5px] font-semibold hover:bg-[#2a2833] cursor-pointer"
              >
                Accept
              </button>
            </div>
          </div>
        </div>
      )}

      {/* C36 Decline Request Modal */}
      {declineTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 p-4"
          onClick={() => setDeclineTarget(null)}
        >
          <div
            className="w-full max-w-[560px] rounded-[16px] bg-white p-7 shadow-[0px_24px_48px_rgba(0,0,0,0.2)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-[20px] font-semibold text-[#18171d]">
                  Decline {declineTarget.name.split(' ')[0]}’s request?
                </h2>
                <p className="mt-1 text-[13.5px] text-[#6c6c77]">
                  {declineTarget.whenCompact}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDeclineTarget(null)}
                aria-label="Close modal"
                className="text-[#6c6c77] hover:text-[#18171d] p-1 cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mt-5">
              <p className="text-[13px] font-medium text-[#18171d]">Reason</p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {DECLINE_REASONS.map((reason) => {
                  const active = declineReason === reason;
                  return (
                    <button
                      key={reason}
                      type="button"
                      onClick={() => setDeclineReason(reason)}
                      className={`h-[33px] px-3.5 rounded-full text-[13px] font-medium transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#18171d] text-white'
                          : 'bg-white border border-[#e2e0e6] text-[#353241] hover:bg-[#fafaf8]'
                      }`}
                    >
                      {reason}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-5">
              <div className="flex items-center gap-1.5 text-[13px]">
                <span className="font-medium text-[#18171d]">
                  Message for {declineTarget.name.split(' ')[0]}
                </span>
                <span className="text-[#6c6c77]">(optional)</span>
              </div>
              <p className="mt-0.5 text-[12.5px] text-[#6c6c77]">
                {declineTarget.name.split(' ')[0]} will see this. A short note on why helps them pick another time.
              </p>

              <div className="mt-2 rounded-[10px] border border-[#e2e0e6] bg-white p-3 focus-within:border-[#18171d]">
                <textarea
                  value={declineMessage}
                  onChange={(e) => setDeclineMessage(e.target.value.slice(0, 300))}
                  rows={2}
                  placeholder={`e.g. “So sorry ${declineTarget.name.split(' ')[0]}, I’m travelling that day — feel free to grab a slot next week!”`}
                  className="w-full resize-none bg-transparent text-[13.5px] text-[#18171d] placeholder:text-[#9896a3] outline-none"
                />
                <div className="text-right text-[11.5px] text-[#8d8d98]">
                  {declineMessage.length} / 300
                </div>
              </div>
            </div>

            <label className="mt-4 flex items-start gap-2.5 cursor-pointer select-none">
              <button
                type="button"
                onClick={() => setSendBookingLink((s) => !s)}
                aria-label="Send my booking link"
                className={`mt-0.5 size-[18px] rounded-[5px] flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                  sendBookingLink
                    ? 'bg-[#18171d] text-white'
                    : 'border border-[#cfcfd6] bg-white'
                }`}
              >
                {sendBookingLink && <Check size={12} weight="bold" />}
              </button>
              <div>
                <p className="text-[13.5px] font-medium text-[#18171d]">
                  Send my booking link so {declineTarget.name.split(' ')[0]} can pick another time
                </p>
                <p className="text-[12px] text-[#6c6c77]">
                  They’ll see your open times for the next 30 days.
                </p>
              </div>
            </label>

            <div className="mt-4 rounded-[9px] bg-[#f5f4f8] px-3.5 py-2.5 flex items-center gap-2 text-[12.5px] text-[#5f5f69]">
              <Wallet size={15} className="shrink-0" />
              <span>
                {declineTarget.name.split(' ')[0]} gets her {declineTarget.price} back automatically. The slot opens up for others.
              </span>
            </div>

            <div className="mt-6 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setDeclineTarget(null)}
                className="h-[40px] px-4 rounded-[9px] border border-[#e2e0e6] bg-white text-[13.5px] font-semibold text-[#353241] hover:bg-[#fafaf8] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDecline}
                className="h-[40px] px-5 rounded-[9px] bg-[#c8534f] hover:bg-[#b54743] text-white text-[13.5px] font-semibold cursor-pointer"
              >
                Decline request
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Cancel all confirmation modal */}
      {cancelAllOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 p-4"
          onClick={() => setCancelAllOpen(false)}
        >
          <div
            className="w-full max-w-[420px] rounded-[16px] bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-[18px] font-semibold text-[#18171d]">
              Cancel all upcoming calls?
            </h3>
            <p className="mt-2 text-[13.5px] leading-[1.5] text-[#5f5f69]">
              All {upcomingCalls.length} upcoming callers will be notified and refunded automatically with your booking link to reschedule.
            </p>
            <div className="mt-5 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setCancelAllOpen(false)}
                className="h-[38px] px-4 rounded-[8px] border border-[#e2e0e6] text-[13px] font-semibold text-[#353241] cursor-pointer"
              >
                Keep calls
              </button>
              <button
                type="button"
                onClick={handleCancelAllUpcoming}
                className="h-[38px] px-4 rounded-[8px] bg-[#c8534f] text-white text-[13px] font-semibold cursor-pointer"
              >
                Cancel all calls
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Call Lobby / Live Video Room Overlay */}
      {liveRoomOpen && (
        <div className="fixed inset-0 z-50 bg-[#141318] text-white flex flex-col justify-between p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5 h-[26px] px-3 rounded-full bg-[#3a2024] text-[#f28b88] text-[12px] font-semibold">
                <span className="size-[6px] rounded-full bg-[#c8534f]" />
                <span>{isLive ? 'Live · 02:14' : 'Ready in lobby'}</span>
              </span>
              <span className="text-[14px] text-[#b4b4c0]">
                1:1 Video Call with Kabir Singh · 30 min
              </span>
            </div>
            <button
              type="button"
              onClick={() => setLiveRoomOpen(false)}
              className="h-[36px] px-4 rounded-[8px] bg-[#c8534f] hover:bg-[#b54743] text-white text-[13px] font-semibold cursor-pointer"
            >
              Leave call
            </button>
          </div>

          <div className="flex-1 flex items-center justify-center my-6">
            <div className="w-full max-w-[780px] aspect-video rounded-[16px] bg-[#1e1d24] border border-white/10 flex flex-col items-center justify-center gap-4">
              <Avatar initial="K" size={52} variant="dark" />
              <div className="text-center">
                <p className="text-[18px] font-semibold text-white">Kabir Singh</p>
                <p className="text-[13px] text-[#9898a6] mt-1">
                  {camOn ? 'Camera ready' : 'Camera turned off'} · {micOn ? 'Mic active' : 'Muted'}
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setMicOn((m) => !m)}
              className={`h-[42px] px-4 rounded-full border text-[13px] font-medium inline-flex items-center gap-2 cursor-pointer ${
                micOn
                  ? 'border-white/20 bg-white/10 text-white'
                  : 'border-[#c8534f] bg-[#c8534f]/20 text-[#f28b88]'
              }`}
            >
              <Microphone size={16} />
              <span>{micOn ? 'Mic on' : 'Mic muted'}</span>
            </button>
            <button
              type="button"
              onClick={() => setCamOn((c) => !c)}
              className={`h-[42px] px-4 rounded-full border text-[13px] font-medium inline-flex items-center gap-2 cursor-pointer ${
                camOn
                  ? 'border-white/20 bg-white/10 text-white'
                  : 'border-[#c8534f] bg-[#c8534f]/20 text-[#f28b88]'
              }`}
            >
              <VideoCamera size={16} />
              <span>{camOn ? 'Camera on' : 'Camera off'}</span>
            </button>
          </div>
        </div>
      )}

      {toast && (
        <ToastBanner
          message={toast.message}
          actionLabel={toast.undoItem || isDeclinedDemo ? 'Undo' : 'Dismiss'}
          onAction={toast.undoItem || isDeclinedDemo ? handleUndoToast : () => setToast(null)}
        />
      )}
    </DashboardLayout>
  );
}
