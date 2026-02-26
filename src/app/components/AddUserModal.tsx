import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Mail, Phone, User as UserIcon, Lock, Shield } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import type { User } from '../contexts/AuthContext';
import { toast } from 'sonner';

interface AddUserModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (user: Omit<User, 'id'>) => void;
}

export function AddUserModal({ isOpen, onClose, onSave }: AddUserModalProps) {
  const { language } = useLanguage();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    role: 'user' as 'user' | 'admin',
    verificationStatus: 'unverified' as const,
    accountBalance: 0,
  });

  const t = {
    ro: {
      addUser: 'Adaugă Utilizator',
      basicInfo: 'Informații de Bază',
      name: 'Nume Complet',
      email: 'Email',
      phone: 'Telefon',
      password: 'Parolă',
      role: 'Rol',
      userRole: 'Client',
      adminRole: 'Administrator',
      verificationStatus: 'Status Verificare',
      unverified: 'Neverificat',
      pending: 'În așteptare',
      verified: 'Verificat',
      rejected: 'Respins',
      accountBalance: 'Sold Cont (EUR)',
      cancel: 'Anulează',
      save: 'Salvează',
      placeholder: {
        name: 'ex: Ion Popescu',
        email: 'ion.popescu@email.com',
        phone: '+373 69 123 456',
        password: 'Minim 6 caractere',
      },
      validation: {
        nameRequired: 'Numele este obligatoriu',
        emailRequired: 'Email-ul este obligatoriu',
        emailInvalid: 'Email-ul nu este valid',
        phoneRequired: 'Telefonul este obligatoriu',
        passwordRequired: 'Parola este obligatorie',
        passwordMinLength: 'Parola trebuie să aibă minim 6 caractere',
      }
    },
    ru: {
      addUser: 'Добавить Пользователя',
      basicInfo: 'Основная Информация',
      name: 'Полное Имя',
      email: 'Email',
      phone: 'Телефон',
      password: 'Пароль',
      role: 'Роль',
      userRole: 'Клиент',
      adminRole: 'Администратор',
      verificationStatus: 'Статус Верификации',
      unverified: 'Не верифицирован',
      pending: 'Ожидание',
      verified: 'Верифицирован',
      rejected: 'Отклонено',
      accountBalance: 'Баланс Счета (EUR)',
      cancel: 'Отмена',
      save: 'Сохранить',
      placeholder: {
        name: 'напр: Иван Попеску',
        email: 'ivan.popescu@email.com',
        phone: '+373 69 123 456',
        password: 'Минимум 6 символов',
      },
      validation: {
        nameRequired: 'Имя обязательно',
        emailRequired: 'Email обязателен',
        emailInvalid: 'Email некорректен',
        phoneRequired: 'Телефон обязателен',
        passwordRequired: 'Пароль обязателен',
        passwordMinLength: 'Пароль должен содержать минимум 6 символов',
      }
    },
    en: {
      addUser: 'Add User',
      basicInfo: 'Basic Information',
      name: 'Full Name',
      email: 'Email',
      phone: 'Phone',
      password: 'Password',
      role: 'Role',
      userRole: 'Client',
      adminRole: 'Administrator',
      verificationStatus: 'Verification Status',
      unverified: 'Unverified',
      pending: 'Pending',
      verified: 'Verified',
      rejected: 'Rejected',
      accountBalance: 'Account Balance (EUR)',
      cancel: 'Cancel',
      save: 'Save',
      placeholder: {
        name: 'e.g: John Doe',
        email: 'john.doe@email.com',
        phone: '+373 69 123 456',
        password: 'Minimum 6 characters',
      },
      validation: {
        nameRequired: 'Name is required',
        emailRequired: 'Email is required',
        emailInvalid: 'Email is invalid',
        phoneRequired: 'Phone is required',
        passwordRequired: 'Password is required',
        passwordMinLength: 'Password must be at least 6 characters',
      }
    },
  };

  const trans = t[language];

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSave = () => {
    // Validare
    if (!formData.name.trim()) {
      toast.error(trans.validation.nameRequired);
      return;
    }
    if (!formData.email.trim()) {
      toast.error(trans.validation.emailRequired);
      return;
    }
    if (!validateEmail(formData.email)) {
      toast.error(trans.validation.emailInvalid);
      return;
    }
    if (!formData.phone.trim()) {
      toast.error(trans.validation.phoneRequired);
      return;
    }
    if (!formData.password.trim()) {
      toast.error(trans.validation.passwordRequired);
      return;
    }
    if (formData.password.length < 6) {
      toast.error(trans.validation.passwordMinLength);
      return;
    }

    // Creează utilizatorul
    const newUser: Omit<User, 'id'> = {
      name: formData.name.trim(),
      email: formData.email.trim().toLowerCase(),
      phone: formData.phone.trim(),
      role: formData.role,
      verificationStatus: formData.verificationStatus,
      accountBalance: formData.accountBalance,
    };

    onSave(newUser);
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      password: '',
      role: 'user',
      verificationStatus: 'unverified',
      accountBalance: 0,
    });
    
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="relative bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-6 sticky top-0 bg-white border-b z-10">
              <h2 className="text-2xl font-bold text-gray-900">{trans.addUser}</h2>
              <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Basic Info */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">{trans.basicInfo}</h3>
                <div className="space-y-4">
                  {/* Nume Complet */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {trans.name} *
                    </label>
                    <div className="relative">
                      <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder={trans.placeholder.name}
                        className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001]"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {trans.email} *
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder={trans.placeholder.email}
                        className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001]"
                      />
                    </div>
                  </div>

                  {/* Telefon */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {trans.phone} *
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder={trans.placeholder.phone}
                        className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001]"
                      />
                    </div>
                  </div>

                  {/* Parolă */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {trans.password} *
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="password"
                        value={formData.password}
                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        placeholder={trans.placeholder.password}
                        className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001]"
                      />
                    </div>
                  </div>

                  {/* Grid pentru Rol și Status */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Rol */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {trans.role}
                      </label>
                      <div className="relative">
                        <Shield className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 z-10" />
                        <select
                          value={formData.role}
                          onChange={(e) => setFormData({ ...formData, role: e.target.value as 'user' | 'admin' })}
                          className="w-full pl-10 pr-10 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001] appearance-none bg-white"
                          style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='%23666' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E\")", backgroundRepeat: 'no-repeat', backgroundPosition: 'right 12px center', backgroundSize: '20px' }}
                        >
                          <option value="user">{trans.userRole}</option>
                          <option value="admin">{trans.adminRole}</option>
                        </select>
                      </div>
                    </div>

                    {/* Sold Cont */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {trans.accountBalance}
                      </label>
                      <input
                        type="number"
                        value={formData.accountBalance}
                        onChange={(e) => setFormData({ ...formData, accountBalance: parseFloat(e.target.value) || 0 })}
                        placeholder="0"
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001]"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-3 pt-6 border-t">
                <button
                  onClick={onClose}
                  className="flex-1 px-6 py-3 border-2 border-gray-300 rounded-xl hover:bg-gray-50 transition-colors font-medium"
                >
                  {trans.cancel}
                </button>
                <button
                  onClick={handleSave}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-[#FE5001] to-[#E54801] text-white rounded-xl hover:shadow-lg transition-shadow font-medium"
                >
                  {trans.save}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
