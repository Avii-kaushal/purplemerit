import { Link } from 'react-router-dom';

const navigationItems = ['Nav 1', 'Nav 2', 'Nav 3', 'Nav 4'];

export function LandingPage() {
  return (
    <div className="min-h-screen w-full bg-white flex flex-col items-start">
      <header className="w-full bg-[#f5f5f5] px-6 py-4 flex flex-wrap items-center justify-between gap-4">
        <Link
          to="/"
          aria-label="Homepage"
          className="w-[110px] h-[24px] bg-[#bfbfbf] shrink-0 block"
        />

        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-6 sm:gap-8 bg-white px-2 py-0.5 text-[14px] font-normal text-[#737373] font-['Inter',sans-serif]"
        >
          {navigationItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(' ', '-')}`}
              className="hover:text-[#1e1e1e] transition-colors whitespace-nowrap"
            >
              {item}
            </a>
          ))}
        </nav>

        <div className="flex items-center justify-end gap-6 sm:w-[466.667px]">
          <Link
            to="/auth?mode=email&state=filled"
            className="text-[14px] font-normal text-[#000100] font-['Inter',sans-serif] hover:underline whitespace-nowrap"
          >
            Sign In
          </Link>
          <Link
            to="/auth"
            className="bg-[#1e1e1e] text-white text-[14px] font-normal font-['Inter',sans-serif] px-4 py-2 rounded-[4px] hover:bg-[#333333] transition-colors whitespace-nowrap"
          >
            Join as a Creator
          </Link>
        </div>
      </header>

      <main className="w-full flex-1 bg-[#fafafa] px-6 py-24 flex flex-col items-center gap-5 min-h-[1331px]">
        <p className="font-['Inter',sans-serif] text-[12px] font-normal tracking-[1.2px] text-[#8c8c8c] text-center">
          PLACEHOLDER EYEBROW TEXT
        </p>

        <h1 className="font-['Inter',sans-serif] text-[36px] sm:text-[48px] font-bold leading-tight text-[#333333] text-center max-w-[760px]">
          Lo-Fi Dummy Headline Goes Here
        </h1>

        <p className="font-['Inter',sans-serif] text-[16px] sm:text-[18px] font-normal leading-normal text-[#737373] text-center max-w-[560px]">
          Placeholder supporting copy for the dummy landing page. This text stands in for real messaging until content is finalized.
        </p>

        <div className="bg-white flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/auth"
            className="bg-[#4d4d4d] text-white text-[14px] font-normal font-['Inter',sans-serif] px-6 py-3 rounded-[4px] hover:bg-[#383838] transition-colors whitespace-nowrap"
          >
            Get Started
          </Link>
          <Link
            to="/bookings/intro"
            className="border border-[#b3b3b3] text-[#4d4d4d] text-[14px] font-normal font-['Inter',sans-serif] px-6 py-3 rounded-[4px] hover:bg-[#f5f5f5] transition-colors whitespace-nowrap"
          >
            Learn More
          </Link>
        </div>

        <div className="w-full max-w-[1000px] h-[300px] sm:h-[460px] bg-[#d9d9d9] flex items-center justify-center mt-1">
          <span className="font-['Inter',sans-serif] text-[14px] font-normal text-[#8c8c8c]">
            IMAGE PLACEHOLDER
          </span>
        </div>
      </main>
    </div>
  );
}
