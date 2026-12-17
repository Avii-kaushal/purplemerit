import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  PaperPlaneTilt,
  SealCheck,
  CaretDown,
  PushPin,
  Image as ImageIcon,
  VideoCamera,
  Play,
  Lock,
  Lightning,
  CreditCard,
  LinkSimple,
  Sparkle,
} from '@phosphor-icons/react';
import { useApp } from '../context/AppContext';
import {
  WEBSITE_THEMES,
  WEBSITE_FONTS,
  HIGHLIGHTS,
  ANNOUNCEMENTS,
  SUBSCRIPTION_PLANS,
  FEED_POSTS,
} from '../data/websitePreviewData';
import mayaHero from '../assets/images/maya-hero.png';
import mayaAvatar from '../assets/images/maya-avatar.png';

export function WebsiteCustomizePage() {
  const navigate = useNavigate();
  const {
    profile,
    websiteTheme,
    setWebsiteTheme,
    websiteFont,
    setWebsiteFont,
  } = useApp();

  const [feedFilter, setFeedFilter] = useState('All');
  const [expandedBio, setExpandedBio] = useState(false);
  const [expandedPost, setExpandedPost] = useState(false);
  const [announcementIdx, setAnnouncementIdx] = useState(0);
  const [selectedPollOption, setSelectedPollOption] = useState('hiit');
  const [reminderSet, setReminderSet] = useState(false);

  const activeTheme =
    WEBSITE_THEMES.find((t) => t.id === websiteTheme) || WEBSITE_THEMES[0];
  const activeFont =
    WEBSITE_FONTS.find((f) => f.id === websiteFont) || WEBSITE_FONTS[0];

  const filteredPosts = FEED_POSTS.filter((p) => {
    if (feedFilter === 'All') return true;
    return p.visibility === feedFilter;
  });

  const activeAnnouncement = ANNOUNCEMENTS[announcementIdx];

  return (
    <div className="min-h-screen w-full bg-white flex flex-col items-center px-4 sm:px-12 py-10">
      {/* Top Heading */}
      <div className="w-full max-w-[1344px] text-center mb-10">
        <h1 className="text-[28px] sm:text-[32px] font-semibold text-[#18171d] leading-[36px]">
          Here's your website
        </h1>
        <p className="text-[14px] text-[#5f5f69] mt-1">
          Preview and customize the look — you can always change this later.
        </p>
      </div>

      {/* Main 2-column grid matching 800px + 512px layout */}
      <div className="w-full max-w-[1344px] flex flex-col xl:flex-row items-start justify-center gap-6">
        {/* Left: Browser Chrome + Action Buttons below */}
        <div className="w-full xl:w-[800px] shrink-0 flex flex-col gap-10">
          <div className="w-full h-[763px] rounded-[16px] border border-[#e2e0e6] bg-white shadow-[0px_8px_28px_rgba(0,0,0,0.08)] overflow-hidden flex flex-col">
            {/* Chrome Bar */}
            <div className="h-[44px] w-full bg-[#f5f4f1] border-b border-[#e8e6e1] px-4 flex items-center gap-3 shrink-0">
              <div className="flex items-center gap-2">
                <span className="size-[8px] rounded-full bg-[#d4d2cc]" />
                <span className="size-[8px] rounded-full bg-[#d4d2cc]" />
                <span className="size-[8px] rounded-full bg-[#d4d2cc]" />
              </div>
              <div className="h-[25px] px-3 rounded-[6px] bg-white border border-[#e6e4df] flex items-center">
                <span className="text-[11px] font-medium text-[#5f5f69]">
                  creators.app/{profile.username || 'aanya'}
                </span>
              </div>
            </div>

            {/* Live Preview Site Content */}
            <div
              style={{ fontFamily: activeFont.family }}
              className="flex-1 overflow-y-auto bg-white relative text-[#18171d]"
            >
              {/* Sticky Website Header */}
              <div className="sticky top-0 z-10 h-[40px] bg-white/95 backdrop-blur-xs border-b border-[#f0eeeb] px-[22px] flex items-center justify-between">
                <div className="flex items-center gap-[18px] text-[10px]">
                  <span
                    className="font-semibold pb-0.5 border-b"
                    style={{ borderColor: activeTheme.color }}
                  >
                    Home
                  </span>
                  <span className="text-[#5f5f69]">Exclusive</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="text-[10px] font-medium text-[#353241]">
                    Log In
                  </span>
                  <button
                    type="button"
                    style={{ backgroundColor: activeTheme.color }}
                    className="h-[26px] px-3 rounded-[6px] text-white text-[10px] font-semibold cursor-pointer"
                  >
                    Join
                  </button>
                  <button
                    type="button"
                    aria-label="Share"
                    className="size-[20px] rounded-[5px] border border-[#e2e0e6] flex items-center justify-center text-[#5f5f69]"
                  >
                    <PaperPlaneTilt size={9} />
                  </button>
                </div>
              </div>

              {/* 3-Column Website Body */}
              <div className="px-[22px] sm:px-[44px] py-[16px] grid grid-cols-1 md:grid-cols-[211px_minmax(0,1fr)_165px] gap-[13px] items-start">
                {/* Column 1: Profile + Highlights */}
                <div className="flex flex-col gap-3">
                  <div className="rounded-[12px] border border-[#efeeeb] bg-white overflow-hidden pb-3">
                    <div className="relative h-[200px] w-full overflow-hidden">
                      <img
                        src={mayaHero}
                        alt="Maya Chen"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="px-3 -mt-7 relative flex flex-col items-center text-center">
                      <img
                        src={mayaAvatar}
                        alt="Maya Chen"
                        style={{ borderColor: activeTheme.color }}
                        className="size-[59px] rounded-full object-cover border-2 bg-white"
                      />
                      <div className="flex items-center gap-1 mt-1.5">
                        <span className="text-[13px] font-semibold text-[#18171d]">
                          Maya Chen
                        </span>
                        <SealCheck
                          size={11}
                          weight="fill"
                          style={{ color: activeTheme.color }}
                        />
                      </div>
                      <p className="text-[8.5px] leading-[12px] text-[#5f5f69] mt-1.5">
                        {expandedBio
                          ? 'Yoga teacher & wellness coach · slow living advocate. Sharing what’s helping me build a life that feels good, one mindful step at a time every morning.'
                          : 'Yoga teacher & wellness coach · slow living advocate. Sharing what’s helping me build a life that feels good, one mindful step at a time '}
                        <button
                          type="button"
                          onClick={() => setExpandedBio((v) => !v)}
                          style={{ color: activeTheme.color }}
                          className="font-medium cursor-pointer"
                        >
                          {expandedBio ? 'less' : 'see more'}
                        </button>
                      </p>

                      <div className="w-full grid grid-cols-2 gap-1.5 mt-2.5">
                        <button
                          type="button"
                          style={{ backgroundColor: activeTheme.color }}
                          className="h-[26px] rounded-[6px] text-white text-[9px] font-semibold cursor-pointer"
                        >
                          Send Enquiry
                        </button>
                        <button
                          type="button"
                          className="h-[26px] rounded-[6px] border border-[#e2e0e6] bg-white text-[#18171d] text-[9px] font-semibold flex items-center justify-center gap-1 cursor-pointer"
                        >
                          <span>Connect</span>
                          <CaretDown size={8} />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Highlights */}
                  <div className="rounded-[10px] border border-[#efeeeb] bg-white p-2">
                    <p className="text-[10px] font-semibold text-[#18171d] mb-2">
                      Highlights
                    </p>
                    <div className="grid grid-cols-6 gap-1">
                      {HIGHLIGHTS.map((h) => (
                        <div
                          key={h}
                          className="flex flex-col items-center gap-1 min-w-0"
                        >
                          <div className="size-[26px] rounded-[7px] border border-[#e8e6e1] bg-[#f4f3ef]" />
                          <span className="text-[6.5px] text-[#5f5f69] truncate max-w-full">
                            {h}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Column 2: Posts Feed */}
                <div className="flex flex-col gap-3 min-w-0">
                  {/* Filter Row */}
                  <div className="flex items-center gap-1.5">
                    {['All', 'Members Only', 'Public'].map((tab) => {
                      const active = feedFilter === tab;
                      return (
                        <button
                          key={tab}
                          type="button"
                          onClick={() => setFeedFilter(tab)}
                          className={`h-[21px] px-2.5 rounded-full text-[8.5px] font-medium cursor-pointer transition-colors ${
                            active
                              ? 'bg-[#18171d] text-white'
                              : 'bg-white border border-[#e2e0e6] text-[#5f5f69] hover:text-[#18171d]'
                          }`}
                        >
                          {tab}
                        </button>
                      );
                    })}
                  </div>

                  <p className="text-[9.5px] font-semibold text-[#18171d]">
                    Recent
                  </p>

                  <div className="flex flex-col gap-4 divide-y divide-[#f0eeeb]">
                    {filteredPosts.map((post) => (
                      <div key={post.id} className="pt-3 first:pt-0">
                        <div className="flex items-center justify-between text-[8px] text-[#6c6c77] mb-1.5">
                          <div className="flex items-center gap-1.5">
                            {post.pinned && (
                              <span className="flex items-center gap-0.5 text-[#5f5f69] font-medium">
                                <PushPin size={8} />
                                Pinned
                              </span>
                            )}
                            <span>{post.time}</span>
                          </div>
                          {post.badge && (
                            <span className="px-1.5 py-0.5 rounded bg-[#f1f0ec] text-[#353241] font-medium flex items-center gap-0.5 text-[7.5px]">
                              {post.badge === 'PPV' && <Lock size={7} />}
                              {post.badge}
                            </span>
                          )}
                        </div>

                        {post.type === 'carousel' && (
                          <div className="grid grid-cols-[1.7fr_1fr] gap-1 h-[186px] mb-1.5">
                            <div className="rounded-[6px] bg-[#cdccc8] flex items-center justify-center">
                              <ImageIcon size={14} className="text-[#5f5f69]" />
                            </div>
                            <div className="grid grid-cols-2 grid-rows-2 gap-1">
                              {[0, 1, 2].map((idx) => (
                                <div
                                  key={idx}
                                  className="rounded-[6px] bg-[#cdccc8] flex items-center justify-center"
                                >
                                  <ImageIcon size={11} className="text-[#5f5f69]" />
                                </div>
                              ))}
                              <div className="rounded-[6px] bg-[#3f3e42] text-white flex items-center justify-center text-[13px] font-semibold">
                                {post.moreCount}
                              </div>
                            </div>
                          </div>
                        )}

                        {post.type === 'text' && (
                          <div>
                            <p className="text-[9.5px] leading-[13.5px] text-[#18171d]">
                              {expandedPost ? post.fullBody : post.body}
                            </p>
                            <button
                              type="button"
                              onClick={() => setExpandedPost((v) => !v)}
                              className="text-[8.5px] font-semibold text-[#18171d] mt-1 cursor-pointer"
                            >
                              {expandedPost ? 'see less' : 'see more'}
                            </button>
                          </div>
                        )}

                        {post.type === 'photo-3' && (
                          <div className="grid grid-cols-[1.5fr_1fr] gap-1 h-[186px] mb-1.5">
                            <div className="rounded-[6px] bg-[#cdccc8] flex items-center justify-center">
                              <ImageIcon size={14} className="text-[#5f5f69]" />
                            </div>
                            <div className="grid grid-rows-2 gap-1">
                              <div className="rounded-[6px] bg-[#cdccc8] flex items-center justify-center">
                                <ImageIcon size={13} className="text-[#5f5f69]" />
                              </div>
                              <div className="rounded-[6px] bg-[#cdccc8] flex items-center justify-center">
                                <ImageIcon size={13} className="text-[#5f5f69]" />
                              </div>
                            </div>
                          </div>
                        )}

                        {post.type === 'reel' && (
                          <div className="flex justify-center mb-1.5">
                            <div className="relative w-[136px] h-[241px] rounded-[8px] bg-[#cdccc8] flex items-center justify-center">
                              <div className="size-[26px] rounded-full bg-white/80 flex items-center justify-center">
                                <Play size={10} weight="fill" className="text-[#18171d]" />
                              </div>
                              <span className="absolute bottom-2 right-2 px-1.5 py-0.5 rounded bg-black/70 text-white text-[7.5px]">
                                {post.duration}
                              </span>
                            </div>
                          </div>
                        )}

                        {post.type === 'video-ppv' && (
                          <div className="relative w-full h-[170px] rounded-[8px] bg-[#cdccc8] flex flex-col items-center justify-center gap-1.5 mb-1.5">
                            <span className="absolute top-2 left-2 px-1.5 py-0.5 rounded bg-black/60 text-white text-[7.5px]">
                              {post.ratio}
                            </span>
                            <VideoCamera size={16} className="text-[#5f5f69]" />
                            <span className="px-2.5 py-1 rounded-full bg-white text-[#18171d] text-[8.5px] font-semibold flex items-center gap-1 shadow-xs">
                              <Lock size={8} />
                              {post.unlockLabel}
                            </span>
                            <span className="absolute bottom-2 right-2 px-1.5 py-0.5 rounded bg-black/70 text-white text-[7.5px]">
                              {post.duration}
                            </span>
                          </div>
                        )}

                        {post.type === 'poll' && (
                          <div className="flex flex-col gap-1.5 mb-1.5">
                            {post.options.map((opt) => {
                              const picked = selectedPollOption === opt.id;
                              return (
                                <button
                                  key={opt.id}
                                  type="button"
                                  onClick={() => setSelectedPollOption(opt.id)}
                                  className="relative h-[22px] w-full rounded-[4px] border border-[#e2e0e6] overflow-hidden flex items-center justify-between px-2 text-[8.5px] cursor-pointer"
                                >
                                  <span
                                    className="absolute inset-y-0 left-0 opacity-20"
                                    style={{
                                      width: `${opt.percent}%`,
                                      backgroundColor: picked
                                        ? activeTheme.color
                                        : '#d4d4d8',
                                    }}
                                  />
                                  <span className="relative font-medium text-[#18171d]">
                                    {opt.label}
                                  </span>
                                  <span className="relative text-[#5f5f69]">
                                    {opt.percent}%
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        )}

                        {post.type === 'photo-locked' && (
                          <div className="relative grid grid-cols-[1.7fr_1fr] gap-1 h-[186px] mb-1.5">
                            <div className="rounded-[6px] bg-[#cdccc8] flex items-center justify-center relative">
                              <span className="px-2.5 py-1 rounded-full bg-white text-[#18171d] text-[8.5px] font-semibold flex items-center gap-1 shadow-xs">
                                <Lock size={8} />
                                {post.unlockLabel}
                              </span>
                            </div>
                            <div className="grid grid-cols-2 grid-rows-2 gap-1">
                              {[0, 1, 2, 3].map((idx) => (
                                <div
                                  key={idx}
                                  className="rounded-[6px] bg-[#cdccc8] flex items-center justify-center"
                                >
                                  <ImageIcon size={11} className="text-[#5f5f69]" />
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {post.type === 'audio' && (
                          <div className="h-[33px] rounded-[6px] bg-[#f4f3ef] px-3 flex items-center justify-between mb-1.5">
                            <Play size={9} weight="fill" className="text-[#18171d]" />
                            <div className="flex-1 mx-2.5 h-[2px] bg-[#d9d7d0] rounded-full" />
                            <span className="text-[8px] text-[#5f5f69]">
                              {post.duration}
                            </span>
                          </div>
                        )}

                        {post.type === 'photo-single' && (
                          <div className="h-[154px] rounded-[6px] bg-[#cdccc8] flex items-center justify-center mb-1.5">
                            <ImageIcon size={14} className="text-[#5f5f69]" />
                          </div>
                        )}

                        {post.caption && (
                          <p className="text-[9.5px] font-medium text-[#18171d]">
                            {post.caption}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Column 3: Announcements + Subscriptions */}
                <div className="flex flex-col gap-3">
                  {/* Announcement Banner */}
                  <div>
                    <div className="relative rounded-[12px] p-3 text-white overflow-hidden bg-gradient-to-br from-[#2b1f4d] via-[#1c1a2e] to-[#111018] min-h-[154px] flex flex-col justify-between">
                      <span className="inline-flex w-fit items-center gap-1 px-2 py-0.5 rounded-full bg-white/15 text-[7px] font-semibold tracking-wider uppercase">
                        <span
                          className="size-[4px] rounded-full"
                          style={{ backgroundColor: activeTheme.color }}
                        />
                        {activeAnnouncement.badge}
                      </span>

                      <div className="mt-4">
                        <p className="text-[10.5px] font-semibold leading-[14px]">
                          {activeAnnouncement.title}
                        </p>
                        <p className="text-[8px] text-white/75 mt-1">
                          {activeAnnouncement.date}
                        </p>
                        <button
                          type="button"
                          onClick={() => setReminderSet((v) => !v)}
                          className="mt-2 h-[19px] px-2.5 rounded-[5px] bg-white text-[#18171d] text-[8px] font-semibold cursor-pointer"
                        >
                          {reminderSet ? 'Reminder Set ✓' : activeAnnouncement.cta}
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center justify-center gap-1 mt-1.5">
                      {ANNOUNCEMENTS.map((_, i) => (
                        <button
                          key={i}
                          type="button"
                          aria-label={`Slide ${i + 1}`}
                          onClick={() => setAnnouncementIdx(i)}
                          className={`h-[3px] rounded-full transition-all cursor-pointer ${
                            i === announcementIdx
                              ? 'w-3 bg-[#18171d]'
                              : 'w-1.5 bg-[#d4d2cc]'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Subscriptions */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-semibold text-[#18171d]">
                        Subscriptions
                      </span>
                      <span className="text-[8px] font-medium text-[#5f5f69]">
                        View all ›
                      </span>
                    </div>

                    <div className="flex flex-col gap-2">
                      {SUBSCRIPTION_PLANS.map((plan) => (
                        <div
                          key={plan.id}
                          className="rounded-[10px] border border-[#eceae4] bg-[#f7f6f3] p-3"
                        >
                          <p className="text-[9.5px] font-semibold text-[#18171d]">
                            {plan.name}
                          </p>
                          <div className="flex items-baseline gap-0.5 mt-0.5">
                            <span className="text-[14px] font-bold text-[#18171d]">
                              {plan.price}
                            </span>
                            <span className="text-[8px] text-[#6c6c77]">
                              {plan.interval}
                            </span>
                          </div>
                          <p className="text-[8px] text-[#5f5f69] mt-0.5">
                            {plan.description}
                          </p>
                          <button
                            type="button"
                            style={{ backgroundColor: activeTheme.color }}
                            className="mt-2 w-full h-[27px] rounded-[6px] text-white text-[9.5px] font-semibold cursor-pointer"
                          >
                            Subscribe
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex justify-end mt-1">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#18171d] text-white text-[8px] font-medium">
                      <Sparkle size={8} weight="fill" />
                      Create your own website
                    </span>
                  </div>
                </div>
              </div>

              {/* Footer inside Browser Preview */}
              <div className="border-t border-[#f0eeeb] px-[22px] sm:px-[44px] py-4 flex flex-col gap-3 bg-white">
                <div className="flex items-center justify-between text-[8.5px] text-[#5f5f69]">
                  <span className="flex items-center gap-1 font-medium text-[#18171d]">
                    <Lightning size={9} weight="fill" />
                    Powered by Creator-O
                  </span>
                  <span>2.4K Subscribers</span>
                </div>
                <div className="flex items-center justify-between text-[8px] text-[#6c6c77]">
                  <span>© 2026 Maya Chen · creators.app/mayachen</span>
                  <span className="px-2.5 py-1 rounded-full bg-[#18171d] text-white font-medium">
                    Create your own website
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom-left CTAs (desktop) */}
          <div className="hidden xl:flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => navigate('/bookings/intro')}
              style={{ backgroundColor: activeTheme.color }}
              className="h-[64px] px-7 rounded-[12px] text-white text-[16px] font-semibold hover:opacity-95 transition-opacity cursor-pointer"
            >
              Complete Building the Website
            </button>
            <button
              type="button"
              onClick={() => navigate('/bookings')}
              className="h-[64px] px-7 rounded-[12px] border border-[#e2e0e6] bg-[#fafaf8] text-[16px] font-semibold text-[#18171d] hover:bg-[#f1f0ec] transition-colors cursor-pointer"
            >
              Skip to Dashboard
            </button>
          </div>
        </div>

        {/* Right: Customize Panel + Benefits Card */}
        <div className="w-full xl:w-[512px] shrink-0 flex flex-col gap-4">
          <div className="w-full rounded-[16px] border border-[#e2e0e6] bg-white p-7 shadow-[0px_4px_12px_rgba(0,0,0,0.04)]">
            <h2 className="text-[20px] font-semibold text-[#18171d]">
              Make it yours
            </h2>
            <p className="text-[14px] text-[#5f5f69] mt-2">
              Pick a look for your site. You can change this anytime.
            </p>

            {/* Color Swatches */}
            <div className="mt-6">
              <p className="text-[13px] font-semibold text-[#353241] mb-3">
                Color
              </p>
              <div className="flex items-center gap-4">
                {WEBSITE_THEMES.map((theme) => {
                  const selected = websiteTheme === theme.id;
                  return (
                    <button
                      key={theme.id}
                      type="button"
                      onClick={() => setWebsiteTheme(theme.id)}
                      className="flex flex-col items-center gap-1.5 cursor-pointer"
                    >
                      <span
                        className={`size-[48px] rounded-full flex items-center justify-center transition-all ${
                          selected
                            ? 'ring-2 ring-offset-2 ring-[#523df5]'
                            : 'hover:scale-105'
                        }`}
                        style={{
                          backgroundColor: theme.color,
                          ...(selected ? { '--tw-ring-color': theme.color } : {}),
                        }}
                      />
                      <span className="text-[12px] text-[#5f5f69]">
                        {theme.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Font Picker */}
            <div className="mt-6">
              <p className="text-[13px] font-semibold text-[#353241] mb-3">
                Font
              </p>
              <div className="flex flex-col gap-2.5">
                {WEBSITE_FONTS.map((font) => {
                  const selected = websiteFont === font.id;
                  return (
                    <button
                      key={font.id}
                      type="button"
                      onClick={() => setWebsiteFont(font.id)}
                      style={{ fontFamily: font.family }}
                      className={`h-[46px] w-full rounded-[10px] px-4 flex items-center gap-3 text-left transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#f4f3ef] border-[1.5px] border-[#18171d]'
                          : 'bg-[#f4f3ef] border border-transparent hover:border-[#d4d2cc]'
                      }`}
                    >
                      <span className="text-[18px] font-semibold text-[#18171d]">
                        Aa
                      </span>
                      <span className="text-[14.5px] font-medium text-[#353241]">
                        {font.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Info / Benefits Card */}
          <div className="w-full rounded-[16px] border border-[#e2e0e6] bg-white p-7 flex flex-col gap-5 shadow-[0px_4px_12px_rgba(0,0,0,0.04)]">
            <div className="flex items-center gap-3 text-[15px] text-[#5f5f69]">
              <ImageIcon size={19} className="text-[#5f5f69] shrink-0" />
              <span>Post exclusive content for your subscribers</span>
            </div>
            <div className="flex items-center gap-3 text-[15px] text-[#5f5f69]">
              <CreditCard size={19} className="text-[#5f5f69] shrink-0" />
              <span>Sell memberships &amp; one-off unlocks</span>
            </div>
            <div className="flex items-center gap-3 text-[15px] text-[#5f5f69]">
              <LinkSimple size={19} className="text-[#5f5f69] shrink-0" />
              <span>Replace every other bio link with this one</span>
            </div>
          </div>

          {/* Mobile / Tablet CTAs below customizer */}
          <div className="flex flex-col sm:flex-row xl:hidden gap-3 pt-1">
            <button
              type="button"
              onClick={() => navigate('/bookings/intro')}
              style={{ backgroundColor: activeTheme.color }}
              className="w-full sm:flex-1 h-[56px] px-6 rounded-[12px] text-white text-[15.5px] font-semibold hover:opacity-95 transition-opacity cursor-pointer"
            >
              Complete Building the Website
            </button>
            <button
              type="button"
              onClick={() => navigate('/bookings')}
              className="w-full sm:w-auto h-[56px] px-6 rounded-[12px] border border-[#e2e0e6] bg-[#fafaf8] text-[15.5px] font-semibold text-[#18171d] hover:bg-[#f1f0ec] transition-colors cursor-pointer"
            >
              Skip to Dashboard
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
