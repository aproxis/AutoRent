import { createBrowserRouter } from 'react-router';
import { HomePage } from './pages/HomePage';
import { CarsPage } from './pages/CarsPage';
import { CarDetailPage } from './pages/CarDetailPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { UserDashboard } from './pages/UserDashboard';
import { AdminDashboard } from './pages/AdminDashboard';
import { TermsPage } from './pages/TermsPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { FavoritesPage } from './pages/FavoritesPage';
import { SettingsPage } from './pages/SettingsPage';
import VerificationPage from './pages/VerificationPage';
import { RootLayout } from './components/RootLayout';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    children: [
      { index: true, Component: HomePage },
      { path: 'cars', Component: CarsPage },
      { path: 'cars/:slug', Component: CarDetailPage }, // Changed from 'car/:id' to 'cars/:slug'
      { path: 'about', Component: AboutPage },
      { path: 'contact', Component: ContactPage },
      { path: 'terms', Component: TermsPage },
      { path: 'privacy', Component: PrivacyPage },
      { path: 'favorites', Component: FavoritesPage },
      { path: 'login', Component: LoginPage },
      { path: 'register', Component: RegisterPage },
      { path: 'dashboard', Component: UserDashboard },
      { path: 'profile', Component: SettingsPage },
      { path: 'admin', Component: AdminDashboard },
      { path: 'verification', Component: VerificationPage },
    ],
  },
]);