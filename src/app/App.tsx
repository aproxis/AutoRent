import { RouterProvider } from 'react-router';
import { LanguageProvider } from './contexts/LanguageContext';
import { AuthProvider } from './contexts/AuthContext';
import { CarsProvider } from './contexts/CarsContext';
import { FavoritesProvider } from './contexts/FavoritesContext';
import { BookingProvider } from './contexts/BookingContext';
import { AccountBalanceProvider } from './contexts/AccountBalanceContext';
import { router } from './routes';
import './utils/clearStorage'; // Make clearAppStorage() available globally in dev

function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <CarsProvider>
          <FavoritesProvider>
            <AccountBalanceProvider>
              <BookingProvider>
                <RouterProvider router={router} />
              </BookingProvider>
            </AccountBalanceProvider>
          </FavoritesProvider>
        </CarsProvider>
      </AuthProvider>
    </LanguageProvider>
  );
}

export default App;