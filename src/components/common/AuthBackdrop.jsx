import landingBg from '../../assets/images/landing-bg.png';

export function AuthBackdrop({ children, heavyBlur = false }) {
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-white flex items-center justify-center py-8 px-4">
      <img
        src={landingBg}
        alt=""
        className="pointer-events-none fixed inset-0 h-full w-full object-cover select-none"
      />
      <div
        className={`fixed inset-0 ${
          heavyBlur
            ? 'bg-[#ffffff80] backdrop-blur-[9.3px]'
            : 'bg-[#ffffffcc] backdrop-blur-[2px]'
        }`}
      />
      <div className="relative z-10 w-full flex items-center justify-center">
        {children}
      </div>
    </div>
  );
}
