import { createContext, useContext, useState } from 'react';
import {
  INITIAL_CALL_REQUESTS,
  INITIAL_BRAND_REQUESTS,
  INITIAL_UPCOMING_CALLS,
  INITIAL_WEEKLY_HOURS,
  INITIAL_UNAVAILABLE_DAYS,
} from '../data/bookingsData';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  // Onboarding / Auth state
  const [authContact, setAuthContact] = useState('aanya@example.com');
  const [authPhone, setAuthPhone] = useState('+91 98765 43210');
  const [profile, setProfile] = useState({
    firstName: 'Aanya',
    lastName: 'Kapoor',
    username: 'aanya',
    hasPhoto: false,
  });
  const [websiteTheme, setWebsiteTheme] = useState('purple');
  const [websiteFont, setWebsiteFont] = useState('geist');

  // Bookings state
  const [callRequests, setCallRequests] = useState(INITIAL_CALL_REQUESTS);
  const [brandRequests, setBrandRequests] = useState(INITIAL_BRAND_REQUESTS);
  const [upcomingCalls, setUpcomingCalls] = useState(INITIAL_UPCOMING_CALLS);
  const [weeklyHours, setWeeklyHours] = useState(INITIAL_WEEKLY_HOURS);
  const [unavailableDays, setUnavailableDays] = useState(INITIAL_UNAVAILABLE_DAYS);
  const [bookingRules, setBookingRules] = useState({
    breakBetween: '15 min',
    noticeBefore: '24 hours',
    bookUpTo: '30 days ahead',
  });
  const [timezone, setTimezone] = useState('Asia/Kolkata (IST)');

  // Global call notification state (C51 / C51b)
  const [globalNotification, setGlobalNotification] = useState(null); // null | 'upcoming' | 'started'

  return (
    <AppContext.Provider
      value={{
        authContact,
        setAuthContact,
        authPhone,
        setAuthPhone,
        profile,
        setProfile,
        websiteTheme,
        setWebsiteTheme,
        websiteFont,
        setWebsiteFont,
        callRequests,
        setCallRequests,
        brandRequests,
        setBrandRequests,
        upcomingCalls,
        setUpcomingCalls,
        weeklyHours,
        setWeeklyHours,
        unavailableDays,
        setUnavailableDays,
        bookingRules,
        setBookingRules,
        timezone,
        setTimezone,
        globalNotification,
        setGlobalNotification,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
