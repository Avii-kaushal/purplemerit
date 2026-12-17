import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { AuthBackdrop } from '../components/common/AuthBackdrop';
import { Button } from '../components/ui/Button';
import { TextField } from '../components/ui/TextField';
import { ErrorRow } from '../components/ui/ErrorRow';
import { useApp } from '../context/AppContext';
import iconArrowLeft from '../assets/icons/icon-arrow-left.svg';

export function AuthRegisterPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { authContact } = useApp();

  const initialState = searchParams.get('state') || 'default';
  const [password, setPassword] = useState(() => {
    if (initialState === 'filled') return 'Strong@123';
    if (initialState === 'error') return 'weak123';
    return '';
  });
  const [error, setError] = useState(() =>
    initialState === 'error'
      ? 'Password must be 8+ characters and include a letter, a number, and a symbol.'
      : ''
  );

  useEffect(() => {
    const pState = searchParams.get('state') || 'default';
    if (pState === 'filled') {
      setPassword('Strong@123');
      setError('');
    } else if (pState === 'error') {
      setPassword('weak123');
      setError(
        'Password must be 8+ characters and include a letter, a number, and a symbol.'
      );
    }
  }, [searchParams]);

  const email =
    authContact && authContact !== 'aanya@example.com'
      ? authContact
      : 'new.creator@example.com';

  const isStrongPassword = (pw) =>
    pw.length >= 8 && /[A-Za-z]/.test(pw) && /\d/.test(pw) && /[^A-Za-z0-9]/.test(pw);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!password) return;
    if (!isStrongPassword(password)) {
      setError(
        'Password must be 8+ characters and include a letter, a number, and a symbol.'
      );
      return;
    }
    navigate('/onboarding/profile');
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
            to="/auth?mode=email"
            className="text-[16px] font-semibold leading-[24px] text-[#18171d] hover:underline shrink-0 ml-3"
          >
            Edit
          </Link>
        </div>

        <div className="flex flex-col gap-[4px] w-full">
          <h1 className="text-[18px] font-medium leading-[28px] text-[#353241]">
            Create a password
          </h1>
          <p className="text-[16px] font-normal leading-[24px] text-[#5f5f69]">
            You're creating a new Creators.app account.
          </p>
        </div>

        <div className="flex flex-col gap-[12px] w-full">
          <TextField
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (error) setError('');
            }}
            placeholder="Create a password"
            showPasswordToggle={true}
            error={Boolean(error)}
          />
          {error ? (
            <ErrorRow message={error} />
          ) : (
            <p className="text-[12px] font-['Inter',sans-serif] text-[#6c6c77]">
              Use 8+ characters with a mix of letters, numbers &amp; symbols.
            </p>
          )}
        </div>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={!password || Boolean(error)}
          className="w-full"
        >
          Create Account
        </Button>
      </form>
    </AuthBackdrop>
  );
}
