import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { AuthBackdrop } from '../components/common/AuthBackdrop';
import { Button } from '../components/ui/Button';
import { useApp } from '../context/AppContext';
import iconArrowLeft from '../assets/icons/icon-arrow-left.svg';

export function ResetPasswordPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { authContact } = useApp();

  const initialStep = searchParams.get('step') === 'sent' ? 'sent' : 'request';
  const [step, setStep] = useState(initialStep);
  const [resent, setResent] = useState(false);

  useEffect(() => {
    setStep(searchParams.get('step') === 'sent' ? 'sent' : 'request');
  }, [searchParams]);

  const email = authContact || 'aanya@example.com';

  return (
    <AuthBackdrop heavyBlur={true}>
      <div className="w-[560px] max-w-[calc(100%-32px)] bg-white border border-[#e2e0e6] rounded-[24px] shadow-[0px_4px_12px_0px_#00000014] p-6 sm:p-[48px] flex flex-col gap-[24px]">
        <button
          type="button"
          onClick={() => navigate('/auth/login')}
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

        {step === 'request' ? (
          <>
            <div className="flex flex-col gap-[4px] w-full">
              <h1 className="text-[18px] font-medium leading-[28px] text-[#353241]">
                Reset your password
              </h1>
              <p className="text-[16px] font-normal leading-[24px] text-[#5f5f69]">
                We'll send a reset link to the email above.
              </p>
            </div>

            <Button
              variant="primary"
              size="lg"
              className="w-full"
              onClick={() => {
                setStep('sent');
                setSearchParams({ step: 'sent' });
              }}
            >
              Send Reset Link
            </Button>
          </>
        ) : (
          <>
            <div className="flex flex-col gap-[4px] w-full">
              <h1 className="text-[18px] font-medium leading-[28px] text-[#353241]">
                Check your inbox
              </h1>
              <p className="text-[16px] font-normal leading-[24px] text-[#5f5f69]">
                We've sent a password reset link to {email}.
              </p>
            </div>

            <Button
              variant="primary"
              size="lg"
              className="w-full"
              onClick={() => navigate('/auth/login')}
            >
              Back to Log In
            </Button>

            <button
              type="button"
              onClick={() => setResent(true)}
              className="text-[13px] font-['Inter',sans-serif] text-[#6c6c77] hover:text-[#18171d] text-left cursor-pointer"
            >
              {resent ? 'Reset link resent!' : "Didn't get it? Resend link"}
            </button>
          </>
        )}
      </div>
    </AuthBackdrop>
  );
}
