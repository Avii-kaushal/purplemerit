import { Navigate, Route, Routes } from 'react-router-dom';
import { LandingPage } from '../pages/LandingPage';
import { AuthEntryPage } from '../pages/AuthEntryPage';
import { AuthLoginPage } from '../pages/AuthLoginPage';
import { ResetPasswordPage } from '../pages/ResetPasswordPage';
import { AuthRegisterPage } from '../pages/AuthRegisterPage';
import { AuthOtpPage } from '../pages/AuthOtpPage';
import { ProfileCompletionPage } from '../pages/ProfileCompletionPage';
import { WebsiteCustomizePage } from '../pages/WebsiteCustomizePage';
import { DashboardHomePage } from '../pages/DashboardHomePage';
import { BookingsIntroPage } from '../pages/BookingsIntroPage';
import { BookingsCallsPage } from '../pages/BookingsCallsPage';
import { AvailabilityPage } from '../pages/AvailabilityPage';

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/auth" element={<AuthEntryPage />} />
      <Route path="/auth/login" element={<AuthLoginPage />} />
      <Route path="/auth/reset-password" element={<ResetPasswordPage />} />
      <Route path="/auth/register" element={<AuthRegisterPage />} />
      <Route path="/auth/verify-otp" element={<AuthOtpPage />} />
      <Route path="/onboarding/profile" element={<ProfileCompletionPage />} />
      <Route
        path="/onboarding/profile/crop"
        element={<ProfileCompletionPage cropMode />}
      />
      <Route path="/onboarding/website" element={<WebsiteCustomizePage />} />
      <Route path="/home" element={<DashboardHomePage />} />
      <Route path="/bookings" element={<BookingsCallsPage />} />
      <Route path="/bookings/intro" element={<BookingsIntroPage />} />
      <Route path="/bookings/availability" element={<AvailabilityPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
