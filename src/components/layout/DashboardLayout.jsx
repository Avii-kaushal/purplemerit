import { useState } from 'react';
import { List } from '@phosphor-icons/react';
import { useNavigate } from 'react-router-dom';
import { DashboardSidebar } from './DashboardSidebar';
import { CallNotificationToast } from '../common/CallNotificationToast';
import { useApp } from '../../context/AppContext';

export function DashboardLayout({
  children,
  showDMAutomation = true,
  showLearnEarn = true,
  activeSubtle = false,
  dimmed = false,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { globalNotification, setGlobalNotification } = useApp();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-full bg-white flex flex-col lg:flex-row relative">
      {/* Mobile Header Bar */}
      <div className="lg:hidden flex items-center justify-between px-4 py-3 bg-[#f5f6f9] border-b border-[#eceef2]">
        <div className="flex items-center gap-2">
          <span className="size-[22px] rounded-[5px] bg-[#18171d] inline-block" />
          <span className="text-[15px] font-semibold text-[#18171d]">Creators.app</span>
        </div>
        <button
          type="button"
          onClick={() => setMobileMenuOpen(true)}
          aria-label="Open menu"
          className="p-1.5 rounded-[8px] border border-[#e2e0e6] bg-white text-[#18171d]"
        >
          <List size={20} />
        </button>
      </div>

      <DashboardSidebar
        showDMAutomation={showDMAutomation}
        showLearnEarn={showLearnEarn}
        activeSubtle={activeSubtle}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <main className="flex-1 min-w-0 bg-white relative">
        {children}
        {dimmed && (
          <div className="pointer-events-none fixed inset-0 bg-black/30 z-40" />
        )}
      </main>

      <CallNotificationToast
        mode={globalNotification}
        onDismiss={() => setGlobalNotification(null)}
        onRemind={() => setGlobalNotification('started')}
        onPrimary={() => {
          setGlobalNotification(null);
          navigate('/bookings?state=live');
        }}
      />
    </div>
  );
}
