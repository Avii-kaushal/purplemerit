import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { AuthBackdrop } from '../components/common/AuthBackdrop';
import { Button } from '../components/ui/Button';
import { TextField } from '../components/ui/TextField';
import { ErrorRow } from '../components/ui/ErrorRow';
import { useApp } from '../context/AppContext';
import brandMark from '../assets/images/brand-mark.png';
import iconDeviceMobile from '../assets/icons/icon-device-mobile.svg';
import iconEnvelope from '../assets/icons/icon-envelope.svg';
import iconGoogle from '../assets/icons/icon-google.svg';
import iconApple from '../assets/icons/icon-apple.svg';

export function AuthEntryPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { setAuthContact, setAuthPhone } = useApp();

  const initialMode = searchParams.get('mode') === 'phone' ? 'phone' : 'email';
  const initialState = searchParams.get('state') || 'default';

  const [mode, setMode] = useState(initialMode);
  const [value, setValue] = useState(() => {
    if (initialState === 'filled') {
      return initialMode === 'phone' ? '+91 98765 43210' : 'aanya@example.com';
    }
    if (initialState === 'error') {
      return 'aanya.kapoor';
    }
    return '';
  });
  const [error, setError] = useState(() =>
    initialState === 'error' ? 'Please enter a valid email address.' : ''
  );

  useEffect(() => {
    const pMode = searchParams.get('mode') === 'phone' ? 'phone' : 'email';
    const pState = searchParams.get('state') || 'default';
    setMode(pMode);
    if (pState === 'filled') {
      setValue(pMode === 'phone' ? '+91 98765 43210' : 'aanya@example.com');
      setError('');
    } else if (pState === 'error') {
      setValue('aanya.kapoor');
      setError('Please enter a valid email address.');
    }
  }, [searchParams]);

  const toggleMode = () => {
    const nextMode = mode === 'email' ? 'phone' : 'email';
    setMode(nextMode);
    setValue('');
    setError('');
    setSearchParams({ mode: nextMode });
  };

  const hasValue = value.trim().length > 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!hasValue) return;

    if (mode === 'email') {
      const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
      if (!validEmail) {
        setError('Please enter a valid email address.');
        return;
      }
      const normalized = value.trim();
      setAuthContact(normalized);
      if (normalized.toLowerCase() === 'aanya@example.com') {
        navigate('/auth/login');
      } else {
        navigate('/auth/register');
      }
      return;
    }

    const digits = value.replace(/\D/g, '');
    if (digits.length < 10) {
      setError('Please enter a valid mobile number.');
      return;
    }
    setAuthPhone(value.trim());
    navigate('/auth/verify-otp');
  };

  return (
    <AuthBackdrop heavyBlur={false}>
      <div className="w-[560px] max-w-[calc(100%-32px)] bg-white border border-[#e2e0e6] rounded-[24px] shadow-[0px_4px_12px_0px_#00000014] overflow-hidden">
        <form
          onSubmit={handleSubmit}
          className="flex flex-col items-center gap-[24px] px-6 sm:px-[48px] pt-[48px] pb-[32px]"
        >
          <div className="size-[72px] rounded-[36px] overflow-hidden shrink-0">
            <img
              src={brandMark}
              alt="Creators.app"
              className="size-full object-cover"
            />
          </div>

          <div className="flex flex-col gap-[4px] text-center w-full">
            <h1 className="text-[20px] font-semibold leading-[28px] text-[#353241]">
              Welcome to Creators.app
            </h1>
            <p className="text-[16px] font-normal leading-[24px] text-[#5f5f69]">
              Please sign in or sign up below.
            </p>
          </div>

          <div className="flex items-center justify-between w-full">
            <label
              htmlFor="auth-entry-input"
              className="text-[16px] font-semibold leading-[24px] text-[#353241]"
            >
              {mode === 'email' ? 'Email' : 'Mobile number'}
            </label>
            <button
              type="button"
              onClick={toggleMode}
              className="flex items-center gap-[6px] text-[16px] font-semibold leading-[24px] text-[#5f5f69] hover:text-[#18171d] cursor-pointer"
            >
              <img
                src={mode === 'email' ? iconDeviceMobile : iconEnvelope}
                alt=""
                className="size-[16px]"
              />
              <span>
                {mode === 'email' ? 'Use Mobile Number' : 'Use Email'}
              </span>
            </button>
          </div>

          <div className="w-full flex flex-col gap-[8px]">
            <TextField
              id="auth-entry-input"
              type={mode === 'email' ? 'text' : 'tel'}
              value={value}
              error={Boolean(error)}
              onChange={(e) => {
                setValue(e.target.value);
                if (error) setError('');
              }}
              placeholder={mode === 'email' ? 'you@email.com' : '+91 00000 00000'}
              autoComplete={mode === 'email' ? 'email' : 'tel'}
            />
            <ErrorRow message={error} />
          </div>

          <Button
            type="submit"
            variant="primary"
            size="lg"
            disabled={!hasValue}
            className="w-full"
          >
            {mode === 'email' ? 'Continue with Email' : 'Send Code'}
          </Button>
        </form>

        <div className="h-px w-full bg-[#f0eeeb]" />

        {mode === 'email' && (
          <div className="flex flex-col gap-[12px] px-6 sm:px-[48px] pt-[32px] pb-[48px]">
            <button
              type="button"
              onClick={() => navigate('/bookings')}
              className="w-full h-[42px] bg-[#fafaf8] border border-[#e2e0e6] rounded-[12px] px-6 py-2 flex items-center justify-center gap-[10px] text-[16px] font-semibold leading-[24px] text-[#353241] hover:bg-[#f1f0ec] transition-colors cursor-pointer"
            >
              <img src={iconGoogle} alt="" className="size-[20px]" />
              <span>Sign in with Google</span>
            </button>

            <button
              type="button"
              onClick={() => navigate('/bookings')}
              className="w-full h-[42px] bg-[#fafaf8] border border-[#e2e0e6] rounded-[12px] px-6 py-2 flex items-center justify-center gap-[10px] text-[16px] font-semibold leading-[24px] text-[#353241] hover:bg-[#f1f0ec] transition-colors cursor-pointer"
            >
              <img src={iconApple} alt="" className="size-[20px]" />
              <span>Sign in with Apple</span>
            </button>
          </div>
        )}
      </div>
    </AuthBackdrop>
  );
}
