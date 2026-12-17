import { useEffect, useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { User, Plus, Warning, Image as ImageIcon } from '@phosphor-icons/react';
import { AuthBackdrop } from '../components/common/AuthBackdrop';
import { Button } from '../components/ui/Button';
import { ErrorRow } from '../components/ui/ErrorRow';
import { useApp } from '../context/AppContext';
import aanyaAvatar from '../assets/images/aanya-avatar.png';

const USERNAME_SUGGESTIONS = ['aanya.kapoor', 'aanya_k', 'itsaanya'];

export function ProfileCompletionPage({ cropMode = false }) {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { profile, setProfile } = useApp();
  const fileInputRef = useRef(null);

  const stateParam = searchParams.get('state') || 'default';

  const [firstName, setFirstName] = useState(() =>
    stateParam === 'default' && !cropMode && !profile.hasPhoto
      ? ''
      : profile.firstName || 'Aanya'
  );
  const [lastName, setLastName] = useState(() =>
    stateParam === 'default' && !cropMode && !profile.hasPhoto
      ? ''
      : profile.lastName || 'Kapoor'
  );
  const [username, setUsername] = useState(() =>
    stateParam === 'default' && !cropMode && !profile.hasPhoto
      ? ''
      : profile.username || 'aanya'
  );
  const [hasPhoto, setHasPhoto] = useState(() =>
    stateParam === 'photo-saved' || profile.hasPhoto
  );
  const [zoom, setZoom] = useState(40);
  const [uploadFailed, setUploadFailed] = useState(stateParam === 'upload-failed');
  const [usernameError, setUsernameError] = useState(() =>
    stateParam === 'username-error' ? 'This username is already taken.' : ''
  );
  const [photoError, setPhotoError] = useState(() => {
    if (stateParam === 'upload-size-error') {
      return 'This file is too large. Please use a PNG or JPG under 5MB.';
    }
    if (stateParam === 'upload-required-error') {
      return 'A profile photo is required';
    }
    return '';
  });

  useEffect(() => {
    const st = searchParams.get('state') || 'default';
    setUploadFailed(st === 'upload-failed');
    if (st === 'filled') {
      setFirstName('Aanya');
      setLastName('Kapoor');
      setUsername('aanya');
      setUsernameError('');
      setPhotoError('');
    } else if (st === 'username-error') {
      setFirstName('Aanya');
      setLastName('Kapoor');
      setUsername('aanya');
      setUsernameError('This username is already taken.');
      setPhotoError('');
    } else if (st === 'upload-size-error') {
      setFirstName('Aanya');
      setLastName('Kapoor');
      setUsername('aanya');
      setPhotoError('This file is too large. Please use a PNG or JPG under 5MB.');
      setUsernameError('');
    } else if (st === 'upload-required-error') {
      setFirstName('Aanya');
      setLastName('Kapoor');
      setUsername('aanya');
      setPhotoError('A profile photo is required');
      setUsernameError('');
    } else if (st === 'photo-saved') {
      setFirstName('Aanya');
      setLastName('Kapoor');
      setUsername('aanya');
      setHasPhoto(true);
      setPhotoError('');
      setUsernameError('');
    }
  }, [searchParams]);

  // Crop modal view (3f — Crop Photo After Upload / Upload Failed)
  if (cropMode) {
    return (
      <AuthBackdrop heavyBlur={true}>
        <div className="w-[460px] max-w-[calc(100%-32px)] bg-white border border-[#e2e0e6] rounded-[24px] shadow-[0px_4px_12px_0px_#00000014] p-7 sm:p-8 flex flex-col items-center gap-5">
          {uploadFailed ? (
            <>
              <div className="text-center">
                <h1 className="text-[20px] font-semibold text-[#18171d]">
                  Upload failed
                </h1>
                <p className="text-[13.5px] text-[#5f5f69] mt-1">
                  Check your connection and try again.
                </p>
              </div>

              <div className="w-full aspect-square max-w-[340px] rounded-[12px] bg-[#efeee9] flex flex-col items-center justify-center gap-3">
                <div className="size-[48px] rounded-full bg-white flex items-center justify-center shadow-xs">
                  <Warning size={22} className="text-[#353241]" />
                </div>
                <p className="text-[14px] font-medium text-[#353241]">
                  Upload failed
                </p>
              </div>

              <div className="w-full flex items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => navigate('/onboarding/profile')}
                  className="flex-1 h-[44px] text-[14px] font-medium text-[#353241] hover:text-[#18171d] cursor-pointer"
                >
                  Cancel
                </button>
                <Button
                  variant="primary"
                  size="lg"
                  className="flex-1 h-[44px]"
                  onClick={() => setUploadFailed(false)}
                >
                  Try Again
                </Button>
              </div>
            </>
          ) : (
            <>
              <div className="text-center">
                <h1 className="text-[20px] font-semibold text-[#18171d]">
                  Crop your photo
                </h1>
                <p className="text-[13.5px] text-[#5f5f69] mt-1 max-w-[290px]">
                  For best results, use a PNG or JPG image at least 300 × 300px.
                </p>
              </div>

              <div className="relative w-full aspect-square max-w-[340px] rounded-[12px] overflow-hidden bg-[#2c2a2e] flex items-center justify-center">
                <img
                  src={aanyaAvatar}
                  alt="Upload preview"
                  style={{ transform: `scale(${1 + zoom / 120})` }}
                  className="w-full h-full object-cover transition-transform"
                />
                {/* Circular crop ring overlay matching Figma */}
                <div className="pointer-events-none absolute inset-0 bg-black/35" />
                <div className="pointer-events-none absolute size-[230px] rounded-full border-2 border-white shadow-[0_0_0_999px_rgba(0,0,0,0.35)] overflow-hidden">
                  <img
                    src={aanyaAvatar}
                    alt=""
                    style={{ transform: `scale(${1 + zoom / 120})` }}
                    className="w-full h-full object-cover transition-transform"
                  />
                </div>
              </div>

              <div className="w-full flex items-center gap-3 px-1">
                <ImageIcon size={16} className="text-[#5f5f69] shrink-0" />
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={zoom}
                  onChange={(e) => setZoom(Number(e.target.value))}
                  aria-label="Zoom photo"
                  className="w-full accent-[#18171d] cursor-pointer"
                />
                <ImageIcon size={20} className="text-[#353241] shrink-0" />
              </div>

              <div className="w-full flex items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => navigate('/onboarding/profile')}
                  className="flex-1 h-[44px] text-[14px] font-medium text-[#353241] hover:text-[#18171d] cursor-pointer"
                >
                  Cancel
                </button>
                <Button
                  variant="primary"
                  size="lg"
                  className="flex-1 h-[44px]"
                  onClick={() => {
                    setProfile((prev) => ({
                      ...prev,
                      firstName: firstName || 'Aanya',
                      lastName: lastName || 'Kapoor',
                      username: username || 'aanya',
                      hasPhoto: true,
                    }));
                    navigate('/onboarding/profile?state=photo-saved');
                  }}
                >
                  Save Photo
                </Button>
              </div>
            </>
          )}
        </div>
      </AuthBackdrop>
    );
  }

  const isFormFilled =
    firstName.trim().length > 0 &&
    lastName.trim().length > 0 &&
    username.trim().length > 0;

  const isUploadErrorState =
    stateParam === 'upload-size-error' || stateParam === 'upload-required-error';

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) {
      navigate('/onboarding/profile/crop');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setPhotoError('This file is too large. Please use a PNG or JPG under 5MB.');
      return;
    }
    setPhotoError('');
    navigate('/onboarding/profile/crop');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isFormFilled) return;
    if (username.trim().toLowerCase() === 'taken') {
      setUsernameError('This username is already taken.');
      return;
    }
    setProfile({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      username: username.trim(),
      hasPhoto,
    });
    navigate('/onboarding/website');
  };

  return (
    <AuthBackdrop heavyBlur={true}>
      <form
        onSubmit={handleSubmit}
        className="w-[460px] max-w-[calc(100%-32px)] bg-white border border-[#e2e0e6] rounded-[24px] shadow-[0px_4px_12px_0px_#00000014] px-6 sm:px-[36px] py-[40px] flex flex-col items-center gap-[20px]"
      >
        <div className="text-center">
          <h1 className="text-[24px] font-semibold text-[#18171d] tracking-[-0.01em]">
            Complete your profile
          </h1>
          <p className="text-[13.5px] text-[#5f5f69] mt-1">
            This is how fans will see you.
          </p>
        </div>

        {/* Avatar uploader */}
        <div className="flex flex-col items-center gap-2">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/png,image/jpeg"
            onChange={handleFileChange}
            className="hidden"
          />
          {hasPhoto ? (
            <div className="flex flex-col items-center gap-2">
              <img
                src={aanyaAvatar}
                alt="Profile"
                className="size-[76px] rounded-full object-cover border border-[#e2e0e6]"
              />
              <button
                type="button"
                onClick={() => navigate('/onboarding/profile/crop')}
                className="text-[12.5px] font-medium text-[#353241] underline underline-offset-2 hover:text-[#18171d] cursor-pointer"
              >
                Replace Photo
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => navigate('/onboarding/profile/crop')}
              aria-label="Upload profile photo"
              className={`relative size-[76px] rounded-full bg-[#d9d9dc] flex items-center justify-center cursor-pointer hover:bg-[#cfcfd4] transition-colors ${
                photoError ? 'ring-[1.5px] ring-[#db332e]' : ''
              }`}
            >
              <User size={34} className="text-[#5f5f69]" />
              <span className="absolute -bottom-0.5 -right-0.5 size-[22px] rounded-full bg-[#18171d] text-white flex items-center justify-center border-2 border-white">
                <Plus size={12} weight="bold" />
              </span>
            </button>
          )}
          <ErrorRow message={photoError} className="justify-center" />
        </div>

        {/* Name row */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="flex flex-col gap-1.5">
            <label className="text-[12px] font-medium text-[#353241]">
              First Name
            </label>
            <input
              type="text"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              placeholder="First name"
              className="h-[46px] w-full rounded-[8px] border border-[#e2e0e6] px-3.5 text-[14.5px] text-[#353241] placeholder:text-[#6c6c77] focus:border-[#353241] focus:outline-none"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-[12px] font-medium text-[#353241]">
              Last Name
            </label>
            <input
              type="text"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              placeholder="Last name"
              className="h-[46px] w-full rounded-[8px] border border-[#e2e0e6] px-3.5 text-[14.5px] text-[#353241] placeholder:text-[#6c6c77] focus:border-[#353241] focus:outline-none"
            />
          </div>
        </div>

        {/* Username field */}
        <div className="w-full flex flex-col gap-1.5">
          <label className="text-[12px] font-medium text-[#353241]">
            Username
          </label>
          <input
            type="text"
            value={username}
            onChange={(e) => {
              setUsername(e.target.value);
              if (usernameError) setUsernameError('');
            }}
            placeholder="Choose a username"
            className={`h-[46px] w-full rounded-[8px] px-3.5 text-[14.5px] text-[#353241] placeholder:text-[#6c6c77] focus:outline-none ${
              usernameError
                ? 'border-[1.5px] border-[#db332e]'
                : 'border border-[#e2e0e6] focus:border-[#353241]'
            }`}
          />
          {usernameError && (
            <div className="flex flex-col gap-1.5 mt-0.5">
              <ErrorRow message={usernameError} />
              <div className="flex flex-wrap items-center gap-1.5 text-[12px] text-[#6c6c77]">
                <span>Try:</span>
                {USERNAME_SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => {
                      setUsername(s);
                      setUsernameError('');
                    }}
                    className="px-2.5 py-0.5 rounded-full bg-[#f1f0ec] text-[#353241] hover:bg-[#e5e3dc] cursor-pointer"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <p className="text-[12px] text-[#6c6c77]">
          creators.app/{username.trim() || 'username'}
        </p>

        <Button
          type="submit"
          variant={hasPhoto ? 'purple' : 'primary'}
          size="lg"
          disabled={!isFormFilled || isUploadErrorState}
          className={`w-full h-[46px] ${
            isUploadErrorState ? '!bg-[#878591] !text-white' : ''
          }`}
        >
          Continue
        </Button>
      </form>
    </AuthBackdrop>
  );
}
