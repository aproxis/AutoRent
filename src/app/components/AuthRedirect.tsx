import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { useAuth } from '../contexts/AuthContext';

export function AuthRedirect() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Paginile care trebuie să fie accesibile doar pentru vizitatori (nu pentru utilizatori logați)
    const restrictedPages = ['/', '/about', '/contact', '/login', '/register'];
    
    // Verifică dacă utilizatorul este logat și se află pe o pagină restricționată
    if (user) {
      const isOnRestrictedPage = restrictedPages.some(page => 
        location.pathname === page || location.pathname.startsWith(page + '/')
      );

      if (isOnRestrictedPage) {
        // Redirectează la dashboard-ul corespunzător
        if (user.role === 'admin') {
          navigate('/admin', { replace: true });
        } else {
          navigate('/dashboard', { replace: true });
        }
      }
    }
  }, [user, location.pathname, navigate]);

  return null;
}