import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  CaretDown,
  Check,
  Globe,
  Plus,
  Shield,
  Warning,
  X,
} from '@phosphor-icons/react';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { FloatingBookingBar } from '../components/common/FloatingBookingBar';
import { ToastBanner } from '../components/ui/ToastBanner';
import { useApp } from '../context/AppContext';
import {
  BOOKING_RULE_OPTIONS,
  END_TIME_OPTIONS,
  TIMEZONES,
  TIME_PICKER_OPTIONS,
} from '../data/bookingsData';

const CALENDAR_DAYS_OCT_2026 = [
  // Oct 1 2026 is Thursday -> Mon/Tue/Wed empty leading slots (3)
  null,
  null,
  null,
  1,
  2,
  3,
  4,
  5,
  6,
  7,
  8,
  9,
  10,
  11,
  12,
  13,
  14,
  15,
  16,
  17,
  18,
  19,
  20,
  21,
  22,
  23,
  24,
  25,
  26,
  27,
  28,
  29,
  30,
  31,
];

export function AvailabilityPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const {
    weeklyHours,
    setWeeklyHours,
    unavailableDays,
    setUnavailableDays,
    bookingRules,
    setBookingRules,
    timezone,
    setTimezone,
  } = useApp();

  const stateParam = searchParams.get('state');
  const modalParam = searchParams.get('modal');

  const [draftHours, setDraftHours] = useState(weeklyHours);
  const [isDirty, setIsDirty] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [savedToast, setSavedToast] = useState(false);
  const [activeTab, setActiveTab] = useState('availability'); // 'availability' | 'pricing'
  const [timezoneMenuOpen, setTimezoneMenuOpen] = useState(false);

  // C25 inline add hours state
  const [editingDay, setEditingDay] = useState(stateParam === 'edit-hours' ? 'Monday' : null);
  const [newStartTime, setNewStartTime] = useState('7:00 PM');
  const [newEndTime, setNewEndTime] = useState('9:00 PM');
  const [startDropdownOpen, setStartDropdownOpen] = useState(stateParam === 'edit-hours');

  // C26 / C26b Copy hours popover
  const [copyFromDay, setCopyFromDay] = useState(
    stateParam === 'copy-popover'
      ? 'Tuesday'
      : stateParam === 'copy-none'
      ? 'Wednesday'
      : null
  );
  const [copyTargets, setCopyTargets] = useState(
    stateParam === 'copy-popover' ? ['Saturday'] : []
  );

  // C27 Unavailable days modal
  const [unavailableModalOpen, setUnavailableModalOpen] = useState(modalParam === 'unavailable');
  const [selectedRange, setSelectedRange] = useState([20, 21, 22]);
  const [unavailableNote, setUnavailableNote] = useState('Goa shoot');

  // C41 / C42 Unsaved changes modals
  const [unsavedModal, setUnsavedModal] = useState(
    modalParam === 'unsaved-back'
      ? 'back'
      : modalParam === 'unsaved-tab'
      ? 'tab'
      : null
  );

  // Pricing tab local state
  const [videoPrice, setVideoPrice] = useState('1,500');
  const [voicePrice, setVoicePrice] = useState('800');
  const [brandPrice, setBrandPrice] = useState('12,000');

  useEffect(() => {
    setDraftHours(weeklyHours);
  }, [weeklyHours]);

  useEffect(() => {
    if (stateParam === 'saving') {
      setIsDirty(true);
      setIsSaving(true);
    } else if (stateParam === 'saved') {
      setIsSaving(false);
      setIsDirty(false);
      setSavedToast(true);
    }
    if (modalParam === 'unsaved-back') setUnsavedModal('back');
    if (modalParam === 'unsaved-tab') setUnsavedModal('tab');
    if (modalParam === 'unavailable') setUnavailableModalOpen(true);
  }, [stateParam, modalParam]);

  const toggleDayEnabled = (dayName) => {
    setDraftHours((prev) =>
      prev.map((d) =>
        d.day === dayName
          ? {
              ...d,
              enabled: !d.enabled,
              blocks: !d.enabled && d.blocks.length === 0 ? ['10:00 AM – 6:00 PM'] : d.blocks,
            }
          : d
      )
    );
    setIsDirty(true);
  };

  const removeBlock = (dayName, blockIdx) => {
    setDraftHours((prev) =>
      prev.map((d) =>
        d.day === dayName
          ? { ...d, blocks: d.blocks.filter((_, idx) => idx !== blockIdx) }
          : d
      )
    );
    setIsDirty(true);
  };

  const confirmAddBlock = (dayName) => {
    const newBlock = `${newStartTime} – ${newEndTime}`;
    setDraftHours((prev) =>
      prev.map((d) =>
        d.day === dayName
          ? { ...d, enabled: true, blocks: [...d.blocks, newBlock] }
          : d
      )
    );
    setEditingDay(null);
    setStartDropdownOpen(false);
    setIsDirty(true);
  };

  const handleOpenCopyPopover = (dayName) => {
    if (copyFromDay === dayName) {
      setCopyFromDay(null);
      return;
    }
    setCopyFromDay(dayName);
    setCopyTargets([]);
  };

  const handleConfirmCopy = () => {
    if (!copyFromDay || copyTargets.length === 0) return;
    const source = draftHours.find((d) => d.day === copyFromDay);
    if (!source) return;
    setDraftHours((prev) =>
      prev.map((d) =>
        copyTargets.includes(d.day)
          ? { ...d, enabled: true, blocks: [...source.blocks] }
          : d
      )
    );
    setCopyFromDay(null);
    setCopyTargets([]);
    setIsDirty(true);
  };

  const handleSaveAvailability = (afterSave) => {
    setIsSaving(true);
    setTimeout(() => {
      setWeeklyHours(draftHours);
      setIsSaving(false);
      setIsDirty(false);
      setSavedToast(true);
      if (typeof afterSave === 'function') {
        afterSave();
      }
    }, 350);
  };

  const handleBackToBookings = () => {
    if (isDirty) {
      setUnsavedModal('back');
      return;
    }
    navigate('/bookings');
  };

  const handleSwitchTab = (targetTab) => {
    if (targetTab === activeTab) return;
    if (activeTab === 'availability' && isDirty) {
      setUnsavedModal('tab');
      return;
    }
    setActiveTab(targetTab);
  };

  const handleAddUnavailableRange = () => {
    if (selectedRange.length === 0) return;
    const sorted = [...selectedRange].sort((a, b) => a - b);
    const label =
      sorted.length === 1 ? `${sorted[0]}` : `${sorted[0]}–${sorted[sorted.length - 1]}`;
    setUnavailableDays((prev) => [
      ...prev,
      {
        id: `oct-${label}-${Date.now()}`,
        month: 'OCT',
        dates: label,
        title: unavailableNote.trim() || 'Unavailable',
        subtitle: 'Unavailable all day',
        days: sorted,
      },
    ]);
    setUnavailableModalOpen(false);
    setIsDirty(true);
  };

  const existingBlockedDays = unavailableDays.flatMap((u) => u.days);

  const toggleCalendarDay = (day) => {
    if (!day || existingBlockedDays.includes(day)) return;
    setSelectedRange((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day].sort((a, b) => a - b)
    );
  };

  return (
    <DashboardLayout dimmed={Boolean(unsavedModal) || unavailableModalOpen}>
      <div className="max-w-[1174px] mx-auto px-5 sm:px-8 lg:px-10 py-6 pb-36">
        {/* Top Back Link */}
        <button
          type="button"
          onClick={handleBackToBookings}
          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#5f5f69] hover:text-[#18171d] mb-4 cursor-pointer"
        >
          <ArrowLeft size={14} />
          <span>Calls</span>
        </button>

        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
          <div>
            <h1 className="text-[28px] font-semibold tracking-[-0.02em] text-[#18171d] leading-[1.2]">
              Manage availability
            </h1>
            <p className="mt-1 text-[14px] text-[#5f5f69]">
              Set when fans and brands can book video or voice calls with you, and what they cost.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {/* Timezone Selector */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setTimezoneMenuOpen((o) => !o)}
                className="h-[40px] px-3.5 rounded-[9px] border border-[#e2e0e6] bg-white text-[13px] font-medium text-[#18171d] inline-flex items-center gap-2 hover:bg-[#fafaf8] cursor-pointer"
              >
                <Globe size={15} className="text-[#5f5f69]" />
                <span>{timezone}</span>
                <CaretDown size={12} className="text-[#5f5f69]" />
              </button>
              {timezoneMenuOpen && (
                <div className="absolute right-0 top-[44px] z-30 w-[215px] rounded-[10px] border border-[#e2e0e6] bg-white shadow-lg py-1.5">
                  {TIMEZONES.map((tz) => (
                    <button
                      key={tz}
                      type="button"
                      onClick={() => {
                        setTimezone(tz);
                        setTimezoneMenuOpen(false);
                        setIsDirty(true);
                      }}
                      className={`w-full px-3.5 py-2 text-left text-[13px] flex items-center justify-between hover:bg-[#f7f7fa] cursor-pointer ${
                        tz === timezone ? 'font-semibold text-[#18171d]' : 'text-[#353241]'
                      }`}
                    >
                      <span>{tz}</span>
                      {tz === timezone && <Check size={13} />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Save Button */}
            <button
              type="button"
              disabled={!isDirty && !isSaving}
              onClick={() => handleSaveAvailability()}
              className={`h-[40px] px-4 rounded-[9px] text-[13.5px] font-semibold transition-colors ${
                isSaving
                  ? 'bg-[#32303c] text-white cursor-wait'
                  : isDirty
                  ? 'bg-[#18171d] hover:bg-[#2a2833] text-white cursor-pointer'
                  : 'bg-[#e5e5e8] text-[#9b99a5] cursor-not-allowed'
              }`}
            >
              {isSaving ? 'Saving…' : 'Save changes'}
            </button>
          </div>
        </div>

        {/* Availability / Pricing Tabs */}
        <div className="mb-5 flex items-center gap-2 border-b border-[#ecebef] pb-3">
          <button
            type="button"
            onClick={() => handleSwitchTab('availability')}
            className={`h-[34px] px-4 rounded-[8px] text-[13.5px] font-medium transition-colors cursor-pointer ${
              activeTab === 'availability'
                ? 'bg-[#18171d] text-white font-semibold'
                : 'text-[#5f5f69] hover:text-[#18171d] hover:bg-[#f5f4f8]'
            }`}
          >
            Availability
          </button>
          <button
            type="button"
            onClick={() => handleSwitchTab('pricing')}
            className={`h-[34px] px-4 rounded-[8px] text-[13.5px] font-medium transition-colors cursor-pointer ${
              activeTab === 'pricing'
                ? 'bg-[#18171d] text-white font-semibold'
                : 'text-[#5f5f69] hover:text-[#18171d] hover:bg-[#f5f4f8]'
            }`}
          >
            Pricing
          </button>
        </div>

        {activeTab === 'pricing' ? (
          <div className="max-w-[716px] rounded-[14px] border border-[#e2e0e6] bg-white p-6 space-y-5">
            <div>
              <h2 className="text-[17px] font-semibold text-[#18171d]">Call pricing</h2>
              <p className="mt-1 text-[13.5px] text-[#5f5f69]">
                Set your rate for 1:1 fan calls and brand discovery calls.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="rounded-[10px] border border-[#e2e0e6] p-4">
                <p className="text-[12.5px] font-medium text-[#5f5f69]">Fan video · 30 min</p>
                <div className="mt-2 flex items-center gap-1 text-[18px] font-bold text-[#18171d]">
                  <span>₹</span>
                  <input
                    type="text"
                    value={videoPrice}
                    onChange={(e) => setVideoPrice(e.target.value)}
                    className="w-full outline-none bg-transparent"
                  />
                </div>
              </div>
              <div className="rounded-[10px] border border-[#e2e0e6] p-4">
                <p className="text-[12.5px] font-medium text-[#5f5f69]">Fan voice · 15 min</p>
                <div className="mt-2 flex items-center gap-1 text-[18px] font-bold text-[#18171d]">
                  <span>₹</span>
                  <input
                    type="text"
                    value={voicePrice}
                    onChange={(e) => setVoicePrice(e.target.value)}
                    className="w-full outline-none bg-transparent"
                  />
                </div>
              </div>
              <div className="rounded-[10px] border border-[#e2e0e6] p-4">
                <p className="text-[12.5px] font-medium text-[#5f5f69]">Brand collab · 30 min</p>
                <div className="mt-2 flex items-center gap-1 text-[18px] font-bold text-[#18171d]">
                  <span>₹</span>
                  <input
                    type="text"
                    value={brandPrice}
                    onChange={(e) => setBrandPrice(e.target.value)}
                    className="w-full outline-none bg-transparent"
                  />
                </div>
              </div>
            </div>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setSavedToast(true)}
                className="h-[38px] px-4 rounded-[9px] bg-[#18171d] text-white text-[13px] font-semibold cursor-pointer"
              >
                Save pricing
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 xl:grid-cols-[1fr_360px] gap-6 items-start">
            {/* Left: Weekly hours card */}
            <section className="rounded-[14px] border border-[#e2e0e6] bg-white p-6">
              <div>
                <h2 className="text-[17px] font-semibold text-[#18171d]">Weekly hours</h2>
                <p className="mt-1 text-[13.5px] leading-[1.45] text-[#5f5f69]">
                  Set when you’re free. Fans and brands book from these hours — you approve every request. Brand calls follow your AI agent’s hours while it’s on.
                </p>
              </div>

              <div className="mt-6 divide-y divide-[#f0eff4]">
                {draftHours.map((dayRow) => {
                  const isEditingThisDay = editingDay === dayRow.day;
                  const isCopyingThisDay = copyFromDay === dayRow.day;

                  const allOtherSame = draftHours.every(
                    (other) =>
                      other.day === dayRow.day ||
                      (other.enabled &&
                        JSON.stringify(other.blocks) === JSON.stringify(dayRow.blocks))
                  );

                  return (
                    <div key={dayRow.day} className="py-3.5 relative">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="flex items-center gap-3.5 min-w-[140px]">
                          <button
                            type="button"
                            onClick={() => toggleDayEnabled(dayRow.day)}
                            aria-label={`Toggle ${dayRow.day}`}
                            className={`size-[20px] rounded-[6px] flex items-center justify-center shrink-0 cursor-pointer ${
                              dayRow.enabled
                                ? 'bg-[#18171d] text-white'
                                : 'border border-[#cfcfd6] bg-white'
                            }`}
                          >
                            {dayRow.enabled && <Check size={13} weight="bold" />}
                          </button>
                          <span className="text-[14px] font-medium text-[#18171d]">
                            {dayRow.day}
                          </span>
                        </div>

                        {/* Time blocks + Add */}
                        <div className="flex-1 flex flex-wrap items-center gap-2">
                          {!dayRow.enabled ? (
                            <span className="text-[13px] text-[#8d8d98]">Unavailable</span>
                          ) : (
                            <>
                              {dayRow.blocks.map((block, idx) => (
                                <button
                                  key={`${dayRow.day}-${block}-${idx}`}
                                  type="button"
                                  title="Click to remove slot"
                                  onClick={() => removeBlock(dayRow.day, idx)}
                                  className="group h-[33px] px-3 rounded-[8px] border border-[#e2e0e6] bg-[#fafaf8] text-[13px] font-medium text-[#18171d] inline-flex items-center gap-1.5 hover:border-[#c8534f] hover:bg-[#fdf2f2] cursor-pointer"
                                >
                                  <span>{block}</span>
                                  <X
                                    size={12}
                                    className="text-[#8d8d98] group-hover:text-[#c8534f]"
                                  />
                                </button>
                              ))}
                              <button
                                type="button"
                                onClick={() => {
                                  setEditingDay(isEditingThisDay ? null : dayRow.day);
                                  setStartDropdownOpen(false);
                                }}
                                aria-label={`Add hours to ${dayRow.day}`}
                                className="size-[30px] rounded-[8px] border border-dashed border-[#cfcfd6] text-[#5f5f69] hover:border-[#18171d] hover:text-[#18171d] flex items-center justify-center cursor-pointer"
                              >
                                <Plus size={14} />
                              </button>
                            </>
                          )}
                        </div>

                        {/* Copy action */}
                        <div className="relative self-end sm:self-center">
                          <button
                            type="button"
                            onClick={() => handleOpenCopyPopover(dayRow.day)}
                            className="text-[13px] font-medium text-[#6c6c77] hover:text-[#18171d] cursor-pointer"
                          >
                            Copy
                          </button>

                          {/* C26 / C26b Copy Popover */}
                          {isCopyingThisDay && (
                            <div className="absolute right-0 top-[30px] z-30 w-[290px] rounded-[12px] border border-[#e2e0e6] bg-white p-4 shadow-[0px_14px_34px_rgba(0,0,0,0.14)]">
                              <div className="flex items-center justify-between mb-2">
                                <p className="text-[13.5px] font-semibold text-[#18171d]">
                                  Copy {dayRow.day}’s hours to
                                </p>
                                <button
                                  type="button"
                                  onClick={() => setCopyFromDay(null)}
                                  className="text-[#6c6c77] hover:text-[#18171d] cursor-pointer"
                                >
                                  <X size={14} />
                                </button>
                              </div>

                              {stateParam === 'copy-none' || allOtherSame ? (
                                <p className="text-[12px] leading-[1.45] text-[#6c6c77] bg-[#f7f7fa] rounded-[8px] p-2.5 mb-2.5">
                                  Mon, Wed, Thu and Fri already have these hours — nothing to copy there.
                                </p>
                              ) : null}

                              <div className="space-y-1.5 max-h-[240px] overflow-y-auto">
                                {draftHours
                                  .filter((other) => other.day !== dayRow.day)
                                  .map((other) => {
                                    const sameHours =
                                      other.enabled &&
                                      JSON.stringify(other.blocks) ===
                                        JSON.stringify(dayRow.blocks);
                                    const checked = copyTargets.includes(other.day);

                                    return (
                                      <button
                                        key={other.day}
                                        type="button"
                                        disabled={sameHours}
                                        onClick={() =>
                                          setCopyTargets((prev) =>
                                            prev.includes(other.day)
                                              ? prev.filter((x) => x !== other.day)
                                              : [...prev, other.day]
                                          )
                                        }
                                        className={`w-full px-2.5 py-2 rounded-[8px] flex items-center justify-between text-[13px] ${
                                          sameHours
                                            ? 'opacity-50 cursor-not-allowed'
                                            : 'hover:bg-[#f7f7fa] cursor-pointer'
                                        }`}
                                      >
                                        <span className="flex items-center gap-2.5">
                                          <span
                                            className={`size-[16px] rounded-[4px] flex items-center justify-center ${
                                              checked
                                                ? 'bg-[#18171d] text-white'
                                                : 'border border-[#cfcfd6] bg-white'
                                            }`}
                                          >
                                            {checked && <Check size={11} weight="bold" />}
                                          </span>
                                          <span className="text-[#18171d] font-medium">
                                            {other.day}
                                          </span>
                                        </span>

                                        {sameHours ? (
                                          <span className="text-[11px] text-[#8d8d98]">
                                            Same hours
                                          </span>
                                        ) : !other.enabled ? (
                                          <span className="text-[11px] text-[#4e8e64] font-medium">
                                            Turns it on
                                          </span>
                                        ) : null}
                                      </button>
                                    );
                                  })}
                              </div>

                              <button
                                type="button"
                                disabled={copyTargets.length === 0}
                                onClick={handleConfirmCopy}
                                className={`mt-3 w-full h-[36px] rounded-[8px] text-[13px] font-semibold ${
                                  copyTargets.length > 0
                                    ? 'bg-[#18171d] text-white hover:bg-[#2a2833] cursor-pointer'
                                    : 'bg-[#e5e5e8] text-[#9b99a5] cursor-not-allowed'
                                }`}
                              >
                                {copyTargets.length === 1
                                  ? `Copy to ${copyTargets[0]}`
                                  : copyTargets.length > 1
                                  ? `Copy to ${copyTargets.length} days`
                                  : 'Select days to copy'}
                              </button>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* C25 Inline Edit Time Slot Row + Dropdown */}
                      {isEditingThisDay && (
                        <div className="mt-3 sm:pl-[154px] flex flex-wrap items-center gap-2 relative">
                          <div className="relative">
                            <button
                              type="button"
                              onClick={() => setStartDropdownOpen((o) => !o)}
                              className="h-[34px] px-3 rounded-[8px] border border-[#18171d] bg-white text-[13px] font-medium text-[#18171d] inline-flex items-center gap-2 cursor-pointer"
                            >
                              <span>{newStartTime}</span>
                              <CaretDown size={11} />
                            </button>

                            {startDropdownOpen && (
                              <div className="absolute left-0 top-[38px] z-30 w-[210px] rounded-[10px] border border-[#e2e0e6] bg-white shadow-[0px_14px_30px_rgba(0,0,0,0.14)] py-1.5">
                                <div className="px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.04em] text-[#6c6c77]">
                                  Time list
                                </div>
                                {TIME_PICKER_OPTIONS.map((opt) => (
                                  <button
                                    key={opt.label}
                                    type="button"
                                    disabled={opt.inUse}
                                    onClick={() => {
                                      setNewStartTime(opt.label);
                                      setStartDropdownOpen(false);
                                    }}
                                    className={`w-full px-3 py-1.5 text-left text-[13px] flex items-center justify-between ${
                                      opt.inUse
                                        ? 'text-[#a3a1ad] cursor-not-allowed'
                                        : 'text-[#18171d] hover:bg-[#f7f7fa] cursor-pointer'
                                    }`}
                                  >
                                    <span>{opt.label}</span>
                                    {opt.inUse ? (
                                      <span className="text-[11px] text-[#a3a1ad]">In use</span>
                                    ) : newStartTime === opt.label ? (
                                      <Check size={13} />
                                    ) : null}
                                  </button>
                                ))}
                                <div className="mt-1 px-3 pt-1.5 border-t border-[#f0eff4] text-[11px] text-[#6c6c77]">
                                  Times already in your hours are greyed out.
                                </div>
                              </div>
                            )}
                          </div>

                          <span className="text-[#6c6c77]">–</span>

                          <div className="relative">
                            <select
                              value={newEndTime}
                              onChange={(e) => setNewEndTime(e.target.value)}
                              className="h-[34px] pl-3 pr-7 rounded-[8px] border border-[#e2e0e6] bg-white text-[13px] font-medium text-[#18171d] outline-none appearance-none cursor-pointer focus:border-[#18171d]"
                            >
                              {END_TIME_OPTIONS.map((t) => (
                                <option key={t} value={t}>
                                  {t}
                                </option>
                              ))}
                            </select>
                            <CaretDown
                              size={11}
                              className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[#5f5f69]"
                            />
                          </div>

                          <button
                            type="button"
                            onClick={() => confirmAddBlock(dayRow.day)}
                            aria-label="Confirm time slot"
                            className="size-[32px] rounded-[8px] bg-[#18171d] text-white flex items-center justify-center hover:bg-[#2a2833] cursor-pointer"
                          >
                            <Check size={14} weight="bold" />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setEditingDay(null);
                              setStartDropdownOpen(false);
                            }}
                            aria-label="Cancel new time slot"
                            className="size-[32px] rounded-[8px] border border-[#e2e0e6] bg-white text-[#5f5f69] flex items-center justify-center hover:bg-[#fafaf8] cursor-pointer"
                          >
                            <X size={14} />
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Approval shield note */}
              <div className="mt-5 rounded-[10px] bg-[#f7f7fa] border border-[#ecebef] p-3.5 flex items-start gap-2.5 text-[12.5px] leading-[1.45] text-[#5f5f69]">
                <Shield size={15} className="shrink-0 mt-0.5 text-[#353241]" />
                <span>
                  Changes to your hours only apply to new bookings — calls already booked won’t change. Every request needs your approval, and unanswered requests expire after 48h or 2h before the call.
                </span>
              </div>
            </section>

            {/* Right Column Cards */}
            <aside className="space-y-4">
              {/* Unavailable days */}
              <div className="rounded-[14px] border border-[#e2e0e6] bg-white p-5">
                <h3 className="text-[16px] font-semibold text-[#18171d]">
                  Unavailable days
                </h3>
                <p className="mt-1 text-[13px] leading-[1.45] text-[#5f5f69]">
                  No one can book you on these days. If your AI agent is on, it still takes brand calls.
                </p>

                <div className="mt-3.5 space-y-2">
                  {unavailableDays.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-[10px] border border-[#e6e5eb] bg-[#fafaf8] p-2.5 flex items-center justify-between gap-2.5"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="px-2.5 py-1.5 rounded-[7px] bg-white border border-[#e6e5eb] text-center shrink-0">
                          <div className="text-[9.5px] font-semibold text-[#6c6c77] uppercase">
                            {item.month}
                          </div>
                          <div className="text-[12.5px] font-bold text-[#18171d] leading-tight">
                            {item.dates}
                          </div>
                        </div>
                        <div className="min-w-0">
                          <p className="text-[13px] font-semibold text-[#18171d] truncate">
                            {item.title}
                          </p>
                          <p className="text-[11.5px] text-[#6c6c77]">{item.subtitle}</p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setUnavailableDays((prev) => prev.filter((x) => x.id !== item.id));
                          setIsDirty(true);
                        }}
                        aria-label={`Remove ${item.title}`}
                        className="p-1 text-[#6c6c77] hover:text-[#18171d] cursor-pointer"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setUnavailableModalOpen(true)}
                  className="mt-3.5 w-full h-[38px] rounded-[9px] border border-[#e2e0e6] bg-white text-[13px] font-semibold text-[#18171d] inline-flex items-center justify-center gap-1.5 hover:bg-[#fafaf8] cursor-pointer"
                >
                  <Calendar size={14} />
                  <span>Add unavailable days</span>
                </button>
              </div>

              {/* Booking rules */}
              <div className="rounded-[14px] border border-[#e2e0e6] bg-white p-5">
                <h3 className="text-[16px] font-semibold text-[#18171d]">
                  Booking rules
                </h3>
                <p className="mt-1 text-[13px] leading-[1.45] text-[#5f5f69]">
                  Recommended settings — most creators keep these.
                </p>

                <div className="mt-4 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[13px] text-[#353241]">Break between calls</span>
                    <div className="relative">
                      <select
                        value={bookingRules.breakBetween}
                        onChange={(e) => {
                          setBookingRules((prev) => ({
                            ...prev,
                            breakBetween: e.target.value,
                          }));
                          setIsDirty(true);
                        }}
                        className="h-[31px] pl-2.5 pr-7 rounded-[7px] border border-[#e2e0e6] bg-white text-[12.5px] font-medium text-[#18171d] outline-none appearance-none cursor-pointer focus:border-[#18171d]"
                      >
                        {BOOKING_RULE_OPTIONS.breakBetween.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      <CaretDown
                        size={11}
                        className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-[#5f5f69]"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[13px] text-[#353241]">Notice before a booking</span>
                    <div className="relative">
                      <select
                        value={bookingRules.noticeBefore}
                        onChange={(e) => {
                          setBookingRules((prev) => ({
                            ...prev,
                            noticeBefore: e.target.value,
                          }));
                          setIsDirty(true);
                        }}
                        className="h-[31px] pl-2.5 pr-7 rounded-[7px] border border-[#e2e0e6] bg-white text-[12.5px] font-medium text-[#18171d] outline-none appearance-none cursor-pointer focus:border-[#18171d]"
                      >
                        {BOOKING_RULE_OPTIONS.noticeBefore.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      <CaretDown
                        size={11}
                        className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-[#5f5f69]"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[13px] text-[#353241]">Book up to</span>
                    <div className="relative">
                      <select
                        value={bookingRules.bookUpTo}
                        onChange={(e) => {
                          setBookingRules((prev) => ({
                            ...prev,
                            bookUpTo: e.target.value,
                          }));
                          setIsDirty(true);
                        }}
                        className="h-[31px] pl-2.5 pr-7 rounded-[7px] border border-[#e2e0e6] bg-white text-[12.5px] font-medium text-[#18171d] outline-none appearance-none cursor-pointer focus:border-[#18171d]"
                      >
                        {BOOKING_RULE_OPTIONS.bookUpTo.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      <CaretDown
                        size={11}
                        className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-[#5f5f69]"
                      />
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setBookingRules({
                      breakBetween: '15 min',
                      noticeBefore: '24 hours',
                      bookUpTo: '30 days ahead',
                    });
                    setIsDirty(true);
                  }}
                  className="mt-4 text-[12.5px] font-medium text-[#6c6c77] hover:text-[#18171d] cursor-pointer"
                >
                  Reset to recommended
                </button>
              </div>

              {/* Barter collaborations */}
              <div className="rounded-[14px] border border-[#e2e0e6] bg-white p-5">
                <h3 className="text-[16px] font-semibold text-[#18171d]">
                  Barter collaborations
                </h3>
                <p className="mt-1 text-[13px] leading-[1.45] text-[#5f5f69]">
                  Whether brands can offer you a product-exchange deal instead of a paid one — based on your Instagram follower count.
                </p>

                <div className="mt-3.5 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#e9f2ed] text-[#346947] text-[12px] font-medium">
                  <span className="size-[6px] rounded-full bg-[#4e8e64]" />
                  <span>Available to you — under 10,000 Instagram followers</span>
                </div>

                <p className="mt-3 text-[12px] leading-[1.45] text-[#6c6c77]">
                  AI never takes a barter call, even if your AI agent is on. You’ll handle those yourself.
                </p>
              </div>
            </aside>
          </div>
        )}
      </div>

      {/* C27 Add Unavailable Days Modal */}
      {unavailableModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 p-4"
          onClick={() => setUnavailableModalOpen(false)}
        >
          <div
            className="w-full max-w-[460px] rounded-[16px] bg-white p-6 shadow-[0px_24px_48px_rgba(0,0,0,0.2)] max-h-[92vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-[19px] font-semibold text-[#18171d]">
                  Add unavailable days
                </h2>
                <p className="mt-0.5 text-[13px] text-[#6c6c77]">
                  Pick a single day or a date range when you can’t take calls.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setUnavailableModalOpen(false)}
                className="text-[#6c6c77] hover:text-[#18171d] p-1 cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Calendar Header */}
            <div className="mt-4 rounded-[12px] border border-[#e6e5eb] p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[14px] font-semibold text-[#18171d]">
                  October 2026
                </span>
                <span className="text-[11.5px] text-[#6c6c77]">
                  Oct 15–18 is already unavailable (Travelling)
                </span>
              </div>

              <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-medium text-[#8d8d98] mb-1.5">
                {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
                  <span key={`${d}-${i}`}>{d}</span>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-1 text-center">
                {CALENDAR_DAYS_OCT_2026.map((day, idx) => {
                  if (!day) {
                    return <div key={`empty-${idx}`} className="h-[34px]" />;
                  }
                  const alreadyBlocked = existingBlockedDays.includes(day);
                  const selected = selectedRange.includes(day);
                  return (
                    <button
                      key={day}
                      type="button"
                      disabled={alreadyBlocked}
                      onClick={() => toggleCalendarDay(day)}
                      className={`h-[34px] rounded-[7px] text-[13px] font-medium transition-colors ${
                        alreadyBlocked
                          ? 'bg-[#f1f0f5] text-[#a3a1ad] line-through cursor-not-allowed'
                          : selected
                          ? 'bg-[#18171d] text-white font-semibold cursor-pointer'
                          : 'text-[#18171d] hover:bg-[#f5f4f8] cursor-pointer'
                      }`}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>
            </div>

            {selectedRange.length > 0 && (
              <p className="mt-3 text-[13px] font-medium text-[#18171d]">
                Tue, Oct {selectedRange[0]} – Thu, Oct {selectedRange[selectedRange.length - 1]} ·{' '}
                {selectedRange.length} days unavailable
              </p>
            )}

            <div className="mt-3.5">
              <label className="text-[12.5px] font-medium text-[#353241]">
                Note for yourself (optional)
              </label>
              <input
                type="text"
                value={unavailableNote}
                onChange={(e) => setUnavailableNote(e.target.value)}
                placeholder="e.g. Goa shoot"
                className="mt-1.5 w-full h-[38px] px-3 rounded-[8px] border border-[#e2e0e6] text-[13.5px] text-[#18171d] outline-none focus:border-[#18171d]"
              />
            </div>

            {/* Warm amber conflict warning */}
            <div className="mt-4 rounded-[10px] bg-[#fdf4e6] border border-[#f5e1bf] p-3.5 text-[#7a4b0b]">
              <div className="flex items-center gap-1.5 text-[13px] font-semibold">
                <Warning size={15} weight="fill" />
                <span>2 booked calls fall on these days</span>
              </div>
              <div className="mt-2 space-y-1 text-[12px]">
                <div className="flex items-center justify-between">
                  <span className="font-medium">Ananya Rao</span>
                  <span>Wed, Oct 21 · 6:00 PM · Voice</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-medium">Mamaearth</span>
                  <span>Thu, Oct 22 · 2:00 PM · Video</span>
                </div>
              </div>
              <p className="mt-2 text-[11.5px] leading-[1.45] opacity-90">
                These calls stay booked. If you can’t make one, cancel it from Upcoming — they’ll get your booking link to pick another time.
              </p>
            </div>

            <div className="mt-5 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setUnavailableModalOpen(false)}
                className="h-[38px] px-4 rounded-[9px] border border-[#e2e0e6] bg-white text-[13px] font-semibold text-[#353241] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleAddUnavailableRange}
                className="h-[38px] px-4 rounded-[9px] bg-[#18171d] text-white text-[13px] font-semibold cursor-pointer"
              >
                Add unavailable days
              </button>
            </div>
          </div>
        </div>
      )}

      {/* C41 / C42 Unsaved Changes Modals */}
      {unsavedModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 p-4"
          onClick={() => setUnsavedModal(null)}
        >
          <div
            className="w-full max-w-[440px] rounded-[16px] bg-white p-6 shadow-[0px_24px_48px_rgba(0,0,0,0.2)]"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-[18px] font-semibold text-[#18171d]">
              Save changes to availability?
            </h2>
            <p className="mt-2 text-[13.5px] leading-[1.5] text-[#5f5f69]">
              {unsavedModal === 'tab'
                ? "You changed your weekly hours. Save them before you switch to Pricing, or they'll be lost."
                : "You changed your weekly hours. If you leave now, these changes won't be saved."}
            </p>

            <div className="mt-5 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setDraftHours(weeklyHours);
                  setIsDirty(false);
                  const mode = unsavedModal;
                  setUnsavedModal(null);
                  if (mode === 'back') navigate('/bookings');
                  else setActiveTab('pricing');
                }}
                className="h-[42px] rounded-[9px] border border-[#e2e0e6] bg-white text-[13.5px] font-semibold text-[#353241] hover:bg-[#fafaf8] cursor-pointer"
              >
                Discard
              </button>
              <button
                type="button"
                onClick={() => {
                  const mode = unsavedModal;
                  setUnsavedModal(null);
                  handleSaveAvailability(() => {
                    if (mode === 'back') navigate('/bookings');
                    else setActiveTab('pricing');
                  });
                }}
                className="h-[42px] rounded-[9px] bg-[#18171d] text-white text-[13.5px] font-semibold hover:bg-[#2a2833] cursor-pointer"
              >
                {unsavedModal === 'back' ? 'Save and leave' : 'Save availability'}
              </button>
            </div>

            <button
              type="button"
              onClick={() => setUnsavedModal(null)}
              className="mt-3 w-full text-center text-[13px] font-medium text-[#6c6c77] hover:text-[#18171d] cursor-pointer"
            >
              {unsavedModal === 'back' ? 'Keep editing' : 'Stay on Availability'}
            </button>
          </div>
        </div>
      )}

      <FloatingBookingBar />

      {savedToast && (
        <ToastBanner
          message="Availability saved · Your booked calls stay as they are"
          actionLabel="Dismiss"
          onAction={() => setSavedToast(false)}
        />
      )}
    </DashboardLayout>
  );
}
