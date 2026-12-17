import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { AuthBackdrop } from '../components/common/AuthBackdrop';
import { Button } from '../components/ui/Button';
import { TextField } from '../components/ui/TextField';
import { ErrorRow } from '../components/ui/ErrorRow';
import { useApp } from '../context/AppContext';
import iconArrowLeft from '../assets/icons/icon-arrow-left.svg';

export function AuthLoginPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { authContact } = useApp();

  const initialState = searchParams.get('state') || 'default';
  const [password, setPassword] = useState(() => {
    if (initialState === 'filled' || initialState === 'error') {
      return 'password';
    }
    return '';
  });
  const [error, setError] = useState(() =>
    initialState === 'error' ? 'Incorrect password. Try again or reset it.' : ''
  );

  useEffect(() => {
    const pState = searchParams.get('state') || 'default';
    if (pState === 'filled') {
      setPassword('password');
      setError('');
    } else if (pState === 'error') {
      setPassword('password');
      setError('Incorrect password. Try again or reset it.');
    }
  }, [searchParams]);

  const email = authContact || 'aanya@example.com';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!password) return;
    if (password === 'wrong' || password.length < 6) {
      setError('Incorrect password. Try again or reset it.');
      return;
    }
    navigate('/bookings');
  };

  return (
    <AuthBackdrop heavyBlur={true}>
      <form
        onSubmit={handleSubmit}
        className="w-[560px] max-w-[calc(100%-32px)] bg-white border border-[#e2e0e6] rounded-[24px] shadow-[0px_4px_12px_0px_#00000014] p-6 sm:p-[48px] flex flex-col gap-[24px]"
      >
        <button
          type="button"
          onClick={() => navigate('/auth')}
          aria-label="Back"
          className="w-fit flex items-center cursor-pointer hover:opacity-75"
        >
          <img src={iconArrowLeft} alt="" className="size-[16px]" />
        </button>

        <div className="h-[56px] w-full bg-[#f1f0ec] rounded-[8px] px-4 flex items-center justify-between">
          <span className="text-[16px] leading-[24px] text-[#353241] truncate">
            {email}
          </span>
          <Link
            to="/auth?mode=email&state=filled"
            className="text-[16px] font-semibold leading-[24px] text-[#18171d] hover:underline shrink-0 ml-3"
          >
            Edit
          </Link>
        </div>

        <div className="flex flex-col gap-[4px] w-full">
          <h1 className="text-[18px] font-medium leading-[28px] text-[#353241]">
            Enter your password
          </h1>
          <p className="text-[16px] font-normal leading-[24px] text-[#5f5f69]">
            Welcome back! Enter your password to continue.
          </p>
        </div>

        <div className="flex flex-col gap-[8px] w-full">
          <TextField
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (error) setError('');
            }}
            placeholder="Enter your password"
            showPasswordToggle={true}
            error={Boolean(error)}
          />
          <ErrorRow message={error} />
          <div className="flex justify-end w-full">
            <Link
              to="/auth/reset-password"
              className="text-[16px] font-semibold leading-[24px] text-[#18171d] hover:underline"
            >
              Forgot password?
            </Link>
          </div>
        </div>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={password.length === 0}
          className="w-full"
        >
          Log In
        </Button>
      </form>
    </AuthBackdrop>
  );
}
