import { useEffect, useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { AuthBackdrop } from '../components/common/AuthBackdrop';
import { Button } from '../components/ui/Button';
import { ErrorRow } from '../components/ui/ErrorRow';
import { useApp } from '../context/AppContext';
import iconArrowLeft from '../assets/icons/icon-arrow-left.svg';

const DEMO_VALID_DIGITS = ['4', '8', '2', '9', '1', '6'];

export function AuthOtpPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { authPhone } = useApp();
  const inputsRef = useRef([]);

  const initialState = searchParams.get('state') || 'default';
  const [digits, setDigits] = useState(() =>
    initialState === 'filled' || initialState === 'error'
      ? [...DEMO_VALID_DIGITS]
      : ['', '', '', '', '', '']
  );
  const [error, setError] = useState(() =>
    initialState === 'error' ? "That code didn't match. Try again." : ''
  );
  const [secondsLeft, setSecondsLeft] = useState(30);

  useEffect(() => {
    const pState = searchParams.get('state') || 'default';
    if (pState === 'filled') {
      setDigits([...DEMO_VALID_DIGITS]);
      setError('');
    } else if (pState === 'error') {
      setDigits([...DEMO_VALID_DIGITS]);
      setError("That code didn't match. Try again.");
    }
  }, [searchParams]);

  useEffect(() => {
    if (secondsLeft <= 0) return undefined;
    const timer = setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [secondsLeft]);

  const isFilled = digits.every((d) => d.length === 1);

  const handleDigitChange = (index, raw) => {
    const digit = raw.replace(/\D/g, '').slice(-1);
    const next = [...digits];
    next[index] = digit;
    setDigits(next);
    if (error) setError('');
    if (digit && index < 5) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (!pasted) return;
    e.preventDefault();
    const next = Array.from({ length: 6 }, (_, i) => pasted[i] || '');
    setDigits(next);
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isFilled) return;
    if (digits.join('') === '000000') {
      setError("That code didn't match. Try again.");
      return;
    }
    navigate('/onboarding/profile');
  };

  const formattedTime = `00:${String(secondsLeft).padStart(2, '0')}`;

  return (
    <AuthBackdrop heavyBlur={true}>
      <form
        onSubmit={handleSubmit}
        className="w-[560px] max-w-[calc(100%-32px)] bg-white border border-[#e2e0e6] rounded-[24px] shadow-[0px_4px_12px_0px_#00000014] p-6 sm:p-[48px] flex flex-col gap-[24px]"
      >
        <button
          type="button"
          onClick={() => navigate('/auth?mode=phone')}
          aria-label="Back"
          className="w-fit flex items-center cursor-pointer hover:opacity-75"
        >
          <img src={iconArrowLeft} alt="" className="size-[16px]" />
        </button>

        <div className="flex flex-col gap-[4px] w-full">
          <h1 className="text-[18px] font-medium leading-[28px] text-[#353241]">
            Enter verification code
          </h1>
          <p className="text-[16px] font-normal leading-[24px] text-[#5f5f69]">
            We sent a 6-digit code to {authPhone || '+91 98765 43210'}.
          </p>
        </div>

        <div className="flex flex-col gap-[12px] w-full">
          <div className="grid grid-cols-6 gap-2 sm:gap-3.5 w-full">
            {digits.map((digit, idx) => (
              <input
                key={idx}
                ref={(el) => {
                  inputsRef.current[idx] = el;
                }}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleDigitChange(idx, e.target.value)}
                onKeyDown={(e) => handleKeyDown(idx, e)}
                onPaste={handlePaste}
                aria-label={`Verification digit ${idx + 1}`}
                className={`h-[56px] w-full rounded-[8px] text-center text-[18px] font-medium text-[#353241] bg-white focus:outline-none transition-colors ${
                  error
                    ? 'border-[1.5px] border-[#db332e]'
                    : 'border border-[#e2e0e6] focus:border-[#353241]'
                }`}
              />
            ))}
          </div>

          <ErrorRow message={error} />
        </div>

        <p className="text-center text-[12px] font-['Inter',sans-serif] text-[#6c6c77]">
          Didn't get a code?{' '}
          {secondsLeft > 0 ? (
            <span className="font-semibold text-[#353241]">
              Resend in {formattedTime}
            </span>
          ) : (
            <button
              type="button"
              onClick={() => setSecondsLeft(30)}
              className="font-semibold text-[#18171d] hover:underline cursor-pointer"
            >
              Resend code
            </button>
          )}
        </p>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={!isFilled}
          className="w-full"
        >
          Verify
        </Button>
      </form>
    </AuthBackdrop>
  );
}
