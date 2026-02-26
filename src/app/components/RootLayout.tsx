import { Outlet } from 'react-router';
import { Header } from './Header';
import { HeaderAuth } from './HeaderAuth';
import { Footer } from './Footer';
import { ScrollToTop } from './ScrollToTop';
import { AuthRedirect } from './AuthRedirect';
import { BookingModal } from './BookingModal';
import { AccountCreationModal } from './AccountCreationModal';
import { BookingPaymentModal } from './BookingPaymentModal';
import { DebugPanel } from './DebugPanel';
import { FloatingContactWidget } from './FloatingContactWidget';
import { useAuth } from '../contexts/AuthContext';

export function RootLayout() {
  const { user } = useAuth();

  return (
    <>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen">
        <AuthRedirect />
        {user ? <HeaderAuth /> : <Header />}
        <main className="flex-grow">
          <Outlet />
        </main>
        <Footer />
        <BookingModal />
        <AccountCreationModal />
        <BookingPaymentModal />
        <DebugPanel />
        <FloatingContactWidget />
      </div>
    </>
  );
}