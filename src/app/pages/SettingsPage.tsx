import { useState } from 'react';
import { motion } from 'motion/react';
import { User, Mail, Phone, Lock, Save, Eye, EyeOff, Bell, Globe, Shield, AlertTriangle, Camera, Upload } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '../components/ui/button';

export function SettingsPage() {
  const { t, language } = useLanguage();
  const { user, updateUser } = useAuth();
  const [activeTab, setActiveTab] = useState<'account' | 'security' | 'preferences'>('account');
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [profilePhotoPreview, setProfilePhotoPreview] = useState<string>(user?.profilePhoto || '');

  const handleProfilePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert('File size must be less than 5MB');
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        const photoUrl = reader.result as string;
        setProfilePhotoPreview(photoUrl);
        updateUser({ profilePhoto: photoUrl });
      };
      reader.readAsDataURL(file);
    }
  };

  const translations = {
    ro: {
      title: 'Setări',
      subtitle: 'Gestionează-ți contul și preferințele',
      tabs: {
        account: 'Cont',
        security: 'Securitate',
        preferences: 'Preferințe'
      },
      account: {
        title: 'Informații Cont',
        name: 'Nume Complet',
        email: 'Email',
        phone: 'Telefon',
        namePlaceholder: 'Numele tău',
        emailPlaceholder: 'email@exemplu.com',
        phonePlaceholder: '+373 69 123 456'
      },
      security: {
        title: 'Securitate',
        currentPassword: 'Parola Curentă',
        newPassword: 'Parolă Nouă',
        confirmPassword: 'Confirmă Parola',
        currentPasswordPlaceholder: 'Introdu parola curentă',
        newPasswordPlaceholder: 'Introdu parola nouă',
        confirmPasswordPlaceholder: 'Confirmă parola nouă',
        passwordRequirements: 'Parola trebuie să conțină minimum 8 caractere, o literă mare, o cifră și un caracter special.',
        forgotPassword: 'Ai uitat parola?',
        dangerZone: 'Zonă Periculoasă',
        deleteAccount: 'Șterge Contul',
        deleteAccountDesc: 'Odată șters, contul tău nu poate fi recuperat. Toate datele tale vor fi șterse permanent.',
        deleteAccountButton: 'Șterge Contul Permanent'
      },
      preferences: {
        title: 'Preferințe',
        notifications: 'Notificări',
        emailNotifications: 'Notificări Email',
        emailNotificationsDesc: 'Primește actualizări despre rezervări prin email',
        smsNotifications: 'Notificări SMS',
        smsNotificationsDesc: 'Primește confirmări și mementouri prin SMS',
        promotions: 'Oferte Promoționale',
        promotionsDesc: 'Primește oferte speciale și reduceri'
      },
      save: 'Salvează Modificările',
      saved: 'Modificările au fost salvate!',
      cancel: 'Anulează'
    },
    ru: {
      title: 'Настройки',
      subtitle: 'Управляйте своей учетной записью и настройками',
      tabs: {
        account: 'Учетная запись',
        security: 'Безопасность',
        preferences: 'Предпочтения'
      },
      account: {
        title: 'Информация об учетной записи',
        name: 'Полное имя',
        email: 'Email',
        phone: 'Телефон',
        namePlaceholder: 'Ваше имя',
        emailPlaceholder: 'email@primer.com',
        phonePlaceholder: '+373 69 123 456'
      },
      security: {
        title: 'Безопасность',
        currentPassword: 'Текущий пароль',
        newPassword: 'Новый пароль',
        confirmPassword: 'Подтвердите пароль',
        currentPasswordPlaceholder: 'Введите текущий пароль',
        newPasswordPlaceholder: 'Введите новый пароль',
        confirmPasswordPlaceholder: 'Подтвердите новый пароль',
        passwordRequirements: 'Пароль должен содержать минимум 8 символов, заглавную букву, цифру и специальный символ.',
        forgotPassword: 'Забыли пароль?',
        dangerZone: 'Опасная зона',
        deleteAccount: 'Удалить аккаунт',
        deleteAccountDesc: 'После удаления аккаунт не может быть восстановлен. Все ваши данные будут удалены навсегда.',
        deleteAccountButton: 'Полностью удалить аккаунт'
      },
      preferences: {
        title: 'Предпочтения',
        notifications: 'Уведомления',
        emailNotifications: 'Email уведомления',
        emailNotificationsDesc: 'Получайте обновления о бронированиях по email',
        smsNotifications: 'SMS уведомления',
        smsNotificationsDesc: 'Получайте подтверждения и напоминания по SMS',
        promotions: 'Рекламные предложения',
        promotionsDesc: 'Получайте специальные предложения и скидки'
      },
      save: 'Сохранить изменения',
      saved: 'Изменения сохранены!',
      cancel: 'Отмена'
    },
    en: {
      title: 'Settings',
      subtitle: 'Manage your account and preferences',
      tabs: {
        account: 'Account',
        security: 'Security',
        preferences: 'Preferences'
      },
      account: {
        title: 'Account Information',
        name: 'Full Name',
        email: 'Email',
        phone: 'Phone',
        namePlaceholder: 'Your name',
        emailPlaceholder: 'email@example.com',
        phonePlaceholder: '+373 69 123 456'
      },
      security: {
        title: 'Security',
        currentPassword: 'Current Password',
        newPassword: 'New Password',
        confirmPassword: 'Confirm Password',
        currentPasswordPlaceholder: 'Enter current password',
        newPasswordPlaceholder: 'Enter new password',
        confirmPasswordPlaceholder: 'Confirm new password',
        passwordRequirements: 'Password must contain at least 8 characters, one uppercase letter, one number, and one special character.',
        forgotPassword: 'Forgot password?',
        dangerZone: 'Danger Zone',
        deleteAccount: 'Delete Account',
        deleteAccountDesc: 'Once deleted, your account cannot be recovered. All your data will be permanently deleted.',
        deleteAccountButton: 'Permanently Delete Account'
      },
      preferences: {
        title: 'Preferences',
        notifications: 'Notifications',
        emailNotifications: 'Email Notifications',
        emailNotificationsDesc: 'Receive booking updates via email',
        smsNotifications: 'SMS Notifications',
        smsNotificationsDesc: 'Receive confirmations and reminders via SMS',
        promotions: 'Promotional Offers',
        promotionsDesc: 'Receive special offers and discounts'
      },
      save: 'Save Changes',
      saved: 'Changes saved successfully!',
      cancel: 'Cancel'
    }
  };

  const trans = translations[language];

  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '+373 ',
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
    emailNotifications: true,
    smsNotifications: true,
    promotions: false
  });

  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleSave = () => {
    // Aici ar fi logica pentru salvarea datelor
    console.log('Saving settings:', formData);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const tabs = [
    { id: 'account' as const, label: trans.tabs.account, icon: User },
    { id: 'security' as const, label: trans.tabs.security, icon: Shield },
    { id: 'preferences' as const, label: trans.tabs.preferences, icon: Globe }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-foreground mb-2">{trans.title}</h1>
          <p className="text-gray-600">{trans.subtitle}</p>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl shadow-lg overflow-hidden"
        >
          <div className="border-b border-gray-200">
            <div className="flex">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex-1 flex items-center justify-center gap-2 px-6 py-4 font-medium transition-colors ${
                      activeTab === tab.id
                        ? 'text-[#FE5001] border-b-2 border-[#FE5001] bg-[#FE5001]/5'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="p-8">
            {/* Account Tab */}
            {activeTab === 'account' && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-6"
              >
                <h2 className="text-2xl font-bold text-foreground mb-6">{trans.account.title}</h2>

                {/* Profile Photo Upload */}
                <div className="flex flex-col md:flex-row items-center gap-6 p-6 bg-gradient-to-r from-orange-50 to-orange-100/50 rounded-xl border border-orange-200">
                  <div className="relative group">
                    <div className="w-32 h-32 rounded-full overflow-hidden bg-gray-200 flex items-center justify-center border-4 border-white shadow-lg">
                      {profilePhotoPreview ? (
                        <img src={profilePhotoPreview} alt="Profile" className="w-full h-full object-cover" />
                      ) : (
                        <User className="w-16 h-16 text-gray-400" />
                      )}
                    </div>
                    <label
                      htmlFor="profilePhotoInput"
                      className="absolute bottom-0 right-0 w-10 h-10 bg-[#FE5001] rounded-full flex items-center justify-center cursor-pointer hover:bg-[#E54801] transition-colors shadow-lg group-hover:scale-110 transform"
                    >
                      <Camera className="w-5 h-5 text-white" />
                      <input
                        type="file"
                        id="profilePhotoInput"
                        className="hidden"
                        accept="image/*"
                        onChange={handleProfilePhotoChange}
                      />
                    </label>
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {language === 'ro' ? 'Poză de Profil' : language === 'ru' ? 'Фото Профиля' : 'Profile Photo'}
                    </h3>
                    <p className="text-sm text-gray-600 mb-3">
                      {language === 'ro'
                        ? 'Încarcă o poză de profil pentru a personaliza contul tău'
                        : language === 'ru'
                        ? 'Загрузите фото профиля, чтобы персонализировать свой аккаунт'
                        : 'Upload a profile photo to personalize your account'}
                    </p>
                    <label
                      htmlFor="profilePhotoInput"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-white border-2 border-[#FE5001] text-[#FE5001] rounded-lg font-medium hover:bg-[#FE5001] hover:text-white transition-colors cursor-pointer"
                    >
                      <Upload className="w-4 h-4" />
                      {language === 'ro' ? 'Încarcă Poză' : language === 'ru' ? 'Загрузить Фото' : 'Upload Photo'}
                    </label>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="relative">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <User className="w-4 h-4 inline mr-2" />
                      {trans.account.name}
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder={trans.account.namePlaceholder}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FE5001] focus:border-transparent outline-none transition-all"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <Mail className="w-4 h-4 inline mr-2" />
                        {trans.account.email}
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder={trans.account.emailPlaceholder}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FE5001] focus:border-transparent outline-none transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <Phone className="w-4 h-4 inline mr-2" />
                        {trans.account.phone}
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder={trans.account.phonePlaceholder}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FE5001] focus:border-transparent outline-none transition-all"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Security Tab */}
            {activeTab === 'security' && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-6"
              >
                <h2 className="text-2xl font-bold text-foreground mb-6">{trans.security.title}</h2>

                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="block text-sm font-medium text-gray-700">
                        <Lock className="w-4 h-4 inline mr-2" />
                        {trans.security.currentPassword}
                      </label>
                      <button
                        type="button"
                        className="text-sm text-[#FE5001] hover:text-[#E54801] font-medium transition-colors"
                        onClick={() => {
                          // Aici ar fi logica pentru resetarea parolei (de ex. trimite email)
                          alert('Email de resetare trimis!');
                        }}
                      >
                        {trans.security.forgotPassword}
                      </button>
                    </div>
                    <div className="relative">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={formData.currentPassword}
                        onChange={(e) => setFormData({ ...formData, currentPassword: e.target.value })}
                        placeholder={trans.security.currentPasswordPlaceholder}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FE5001] focus:border-transparent outline-none transition-all pr-12"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                      >
                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <Lock className="w-4 h-4 inline mr-2" />
                        {trans.security.newPassword}
                      </label>
                      <div className="relative">
                        <input
                          type={showNewPassword ? 'text' : 'password'}
                          value={formData.newPassword}
                          onChange={(e) => setFormData({ ...formData, newPassword: e.target.value })}
                          placeholder={trans.security.newPasswordPlaceholder}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FE5001] focus:border-transparent outline-none transition-all pr-12"
                        />
                        <button
                          type="button"
                          onClick={() => setShowNewPassword(!showNewPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                        >
                          {showNewPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <Lock className="w-4 h-4 inline mr-2" />
                        {trans.security.confirmPassword}
                      </label>
                      <div className="relative">
                        <input
                          type={showConfirmPassword ? 'text' : 'password'}
                          value={formData.confirmPassword}
                          onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                          placeholder={trans.security.confirmPasswordPlaceholder}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FE5001] focus:border-transparent outline-none transition-all pr-12"
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                        >
                          {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <p className="text-sm text-blue-800">{trans.security.passwordRequirements}</p>
                  </div>
                </div>

                {/* Removed Danger Zone from here */}
              </motion.div>
            )}

            {/* Preferences Tab */}
            {activeTab === 'preferences' && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-6"
              >
                <h2 className="text-2xl font-bold text-foreground mb-6">{trans.preferences.title}</h2>

                <div className="space-y-6">
                  {/* Notifications Section */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                      <Bell className="w-5 h-5 text-[#FE5001]" />
                      {trans.preferences.notifications}
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <label className="flex flex-col justify-between p-4 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors">
                        <div className="mb-3">
                          <div className="font-medium text-gray-900 mb-1">{trans.preferences.emailNotifications}</div>
                          <div className="text-sm text-gray-600">{trans.preferences.emailNotificationsDesc}</div>
                        </div>
                        <input
                          type="checkbox"
                          checked={formData.emailNotifications}
                          onChange={(e) => setFormData({ ...formData, emailNotifications: e.target.checked })}
                          className="w-5 h-5 text-[#FE5001] rounded focus:ring-[#FE5001]"
                        />
                      </label>

                      <label className="flex flex-col justify-between p-4 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors">
                        <div className="mb-3">
                          <div className="font-medium text-gray-900 mb-1">{trans.preferences.smsNotifications}</div>
                          <div className="text-sm text-gray-600">{trans.preferences.smsNotificationsDesc}</div>
                        </div>
                        <input
                          type="checkbox"
                          checked={formData.smsNotifications}
                          onChange={(e) => setFormData({ ...formData, smsNotifications: e.target.checked })}
                          className="w-5 h-5 text-[#FE5001] rounded focus:ring-[#FE5001]"
                        />
                      </label>

                      <label className="flex flex-col justify-between p-4 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors">
                        <div className="mb-3">
                          <div className="font-medium text-gray-900 mb-1">{trans.preferences.promotions}</div>
                          <div className="text-sm text-gray-600">{trans.preferences.promotionsDesc}</div>
                        </div>
                        <input
                          type="checkbox"
                          checked={formData.promotions}
                          onChange={(e) => setFormData({ ...formData, promotions: e.target.checked })}
                          className="w-5 h-5 text-[#FE5001] rounded focus:ring-[#FE5001]"
                        />
                      </label>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Save Button */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-4 mt-8 pt-6 border-t border-gray-200"
            >
              <Button
                onClick={handleSave}
                className="bg-[#FE5001] hover:bg-[#E54801] text-white px-8 py-3 flex items-center gap-2"
              >
                <Save className="w-5 h-5" />
                {trans.save}
              </Button>

              {saveSuccess && (
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0 }}
                  className="text-green-600 font-medium"
                >
                  ✓ {trans.saved}
                </motion.div>
              )}
            </motion.div>
          </div>
        </motion.div>

        {/* Danger Zone - Below Save Button, Only in Security Tab */}
        {activeTab === 'security' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-6"
          >
            <div className="border border-gray-300 rounded-lg p-6 bg-white">
              <h3 className="text-sm font-medium text-gray-700 mb-1 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-gray-500" />
                {trans.security.dangerZone}
              </h3>
              <p className="text-xs text-gray-500 mb-3">{trans.security.deleteAccountDesc}</p>
              <button
                onClick={() => {
                  const confirmDelete = window.confirm(
                    language === 'ro'
                      ? 'Sigur doriți să ștergeți permanent contul? Această acțiune nu poate fi anulată!'
                      : language === 'ru'
                      ? 'Вы уверены, что хотите навсегда удалить аккаунт? Это действие невозможно отменить!'
                      : 'Are you sure you want to permanently delete your account? This action cannot be undone!'
                  );
                  if (confirmDelete) {
                    alert('Contul a fost șters!');
                  }
                }}
                className="text-sm text-gray-600 hover:text-red-600 font-medium transition-colors underline"
              >
                {trans.security.deleteAccountButton}
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}