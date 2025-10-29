import { useState } from 'react';
import { LoginScreen } from './components/LoginScreen';
import { DashboardLayout, Page } from './components/DashboardLayout';
import { OverviewPage } from './components/pages/OverviewPage';
import { TransaksiPage } from './components/pages/TransaksiPage';
import { ReportPage } from './components/pages/ReportPage';
import { PengaturanPage } from './components/pages/PengaturanPage';
import { ProfilePage } from './components/pages/ProfilePage';
import { Toaster } from './components/ui/sonner';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentPage, setCurrentPage] = useState<Page>('overview');

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentPage('overview');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'overview':
        return <OverviewPage />;
      case 'transaksi':
        return <TransaksiPage />;
      case 'report':
        return <ReportPage />;
      case 'pengaturan':
        return <PengaturanPage />;
      case 'profile':
        return <ProfilePage />;
      default:
        return <OverviewPage />;
    }
  };

  if (!isLoggedIn) {
    return (
      <>
        <LoginScreen onLogin={handleLogin} />
        <Toaster position="top-center" richColors />
      </>
    );
  }

  return (
    <>
      <DashboardLayout
        currentPage={currentPage}
        onPageChange={setCurrentPage}
        onLogout={handleLogout}
      >
        {renderPage()}
      </DashboardLayout>
      <Toaster position="top-center" richColors />
    </>
  );
}
