import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { User, Shield, LogOut, ChevronDown } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { useNavigate } from 'react-router';

export function DebugPanel() {
  const [isOpen, setIsOpen] = useState(false);
  const { user, login, logout } = useAuth();
  const { language } = useLanguage();
  const navigate = useNavigate();

  // Mock users pentru testare
  const mockClient = {
    id: '1',
    email: 'client@test.com',
    name: 'Ion Popescu',
    phone: '+373 69 123 456',
    role: 'user' as const,
  };

  const mockAdmin = {
    id: '2',
    email: 'admin@rentautopark.md',
    name: 'Administrator',
    phone: '+373 69 999 999',
    role: 'admin' as const,
  };

  const handleLoginAsClient = () => {
    login(mockClient);
    setIsOpen(false);
  };

  const handleLoginAsAdmin = () => {
    login(mockAdmin);
    setIsOpen(false);
  };

  const handleLogout = () => {
    logout();
    setIsOpen(false);
    navigate('/');
  };

  return (
    <div className="fixed bottom-4 right-4 z-[9999]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="mb-2 bg-white rounded-xl shadow-2xl border-2 border-gray-200 p-4 w-[280px]"
          >
            <div className="mb-3">
              <h3 className="text-sm font-bold text-gray-900 mb-1">🔧 Debug Panel</h3>
              <p className="text-xs text-gray-500">Quick login for testing</p>
            </div>

            {user ? (
              <div className="space-y-3">
                {/* Current User Info */}
                <div className="bg-gray-50 rounded-lg p-3 border border-gray-200">
                  <div className="flex items-center gap-2 mb-2">
                    {user.role === 'admin' ? (
                      <Shield className="w-4 h-4 text-[#FE5001]" />
                    ) : (
                      <User className="w-4 h-4 text-blue-500" />
                    )}
                    <span className="text-xs font-bold text-gray-900">
                      {user.role === 'admin' ? 'ADMIN' : 'CLIENT'}
                    </span>
                  </div>
                  <p className="text-xs text-gray-700 font-medium">{user.name}</p>
                  <p className="text-xs text-gray-500">{user.email}</p>
                </div>

                {/* Logout Button */}
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-lg text-sm font-semibold transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </div>
            ) : (
              <div className="space-y-2">
                {/* Login as Client */}
                <button
                  onClick={handleLoginAsClient}
                  className="w-full flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors"
                >
                  <User className="w-4 h-4" />
                  Login as Client
                </button>

                {/* Login as Admin */}
                <button
                  onClick={handleLoginAsAdmin}
                  className="w-full flex items-center justify-center gap-2 bg-[#FE5001] hover:bg-[#E54801] text-white px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors"
                >
                  <Shield className="w-4 h-4" />
                  Login as Admin
                </button>
              </div>
            )}

            {/* User Details */}
            <div className="mt-3 pt-3 border-t border-gray-200">
              <div className="text-xs text-gray-500 space-y-1">
                <p><strong>Client:</strong> client@test.com</p>
                <p><strong>Admin:</strong> admin@rentautopark.md</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="bg-gradient-to-r from-[#FE5001] to-[#E54801] text-white rounded-full w-14 h-14 flex items-center justify-center shadow-xl hover:shadow-2xl transition-shadow border-2 border-white"
      >
        {isOpen ? (
          <ChevronDown className="w-6 h-6" />
        ) : (
          <div className="flex flex-col items-center">
            <User className="w-5 h-5" />
            <span className="text-[8px] font-bold mt-0.5">DEBUG</span>
          </div>
        )}
      </motion.button>
    </div>
  );
}