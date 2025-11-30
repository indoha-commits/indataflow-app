import React, { useState, Suspense } from 'react';
import { QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { OverviewPage } from './pages/OverviewPage';
import { UploadsPage } from './pages/UploadsPage';
import { BillingPage } from './pages/BillingPage';
import { SettingsPage } from './pages/SettingsPage';
import { QueryProvider } from './providers/QueryProvider';
import { useAuth } from './hooks/useAuth';
import { logger } from './utils/logger';

// Loading fallback component
const LoadingFallback = () => (
  <div className="flex items-center justify-center h-screen bg-gradient-radial from-[#0A0D3B] via-[#010617] to-[#0A0D3B]">
    <div className="text-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#4BE0C1] mx-auto mb-4"></div>
      <p className="text-slate-400">Loading...</p>
    </div>
  </div>
);

// Authentication wrapper component
const AuthenticatedApp = () => {
  const { user, isAuthenticated, isLoading } = useAuth();
  const [activeMenuItem, setActiveMenuItem] = useState('overview');

  // Page configurations with type safety
  const pageConfig = {
    overview: {
      title: 'Overview',
      subtitle: 'Your data platform dashboard at a glance',
      component: OverviewPage,
    },
    uploads: {
      title: 'Data Uploads',
      subtitle: 'Ingest your data in seconds — no technical knowledge needed',
      component: UploadsPage,
    },
    billing: {
      title: 'Billing Overview',
      subtitle: 'Subscription status, invoices, and payment history',
      component: BillingPage,
    },
    settings: {
      title: 'Settings',
      subtitle: 'Manage your account, data, and notifications',
      component: SettingsPage,
    },
  } as const;

  // Show loading state
  if (isLoading) {
    return <LoadingFallback />;
  }

  // Show login page if not authenticated
  if (!isAuthenticated || !user) {
    return (
      <div className="min-h-screen bg-gradient-radial from-[#0A0D3B] via-[#010617] to-[#0A0D3B] flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white/5 backdrop-blur-sm border border-slate-800/50 rounded-xl p-8 text-center">
          <h1 className="text-2xl font-bold text-white mb-4">Please Log In</h1>
          <p className="text-slate-400 mb-6">
            You need to be authenticated to access the dashboard.
          </p>
          <button
            onClick={() => window.location.href = '/login'}
            className="w-full px-4 py-2 bg-[#4BE0C1] hover:bg-[#4BE0C1]/90 text-black font-medium rounded-lg transition-colors"
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  const currentPage = pageConfig[activeMenuItem as keyof typeof pageConfig] || pageConfig.overview;
  const CurrentPageComponent = currentPage.component;

  // Safe avatar URL with fallback
  const avatarUrl = user.avatar_url || 
    'https://images.unsplash.com/photo-1701463387028-3947648f1337?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMGF2YXRhcnxlbnwxfHx8fDE3NjQwMTAxMTN8MA&ixlib=rb-4.1.0&q=80&w=1080';

  logger.debug('Rendering authenticated app', { 
    userId: user.id, 
    activeMenuItem 
  }, 'APP');

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Radial Gradient Background */}
      <div className="fixed inset-0 bg-gradient-radial from-[#0A0D3B] via-[#010617] to-[#0A0D3B] -z-10"></div>

      {/* Sidebar */}
      <Sidebar activeItem={activeMenuItem} onItemClick={setActiveMenuItem} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <Header
          title={currentPage.title}
          subtitle={currentPage.subtitle}
          userAvatarUrl={avatarUrl}
        />

        {/* Scrollable Content Area with Error Boundary */}
        <div className="flex-1 overflow-y-auto">
          <ErrorBoundary
            fallback={
              <div className="flex items-center justify-center h-full">
                <div className="text-center p-8">
                  <h2 className="text-xl font-bold text-white mb-2">Page Error</h2>
                  <p className="text-slate-400">This page encountered an error.</p>
                </div>
              </div>
            }
          >
            <Suspense fallback={<LoadingFallback />}>
              <CurrentPageComponent />
            </Suspense>
          </ErrorBoundary>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <ErrorBoundary>
      <QueryProvider>
        <AuthenticatedApp />
      </QueryProvider>
    </ErrorBoundary>
  );
}