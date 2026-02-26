import { useState, useRef } from 'react';
import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { 
  Upload, 
  CheckCircle, 
  AlertCircle, 
  Camera, 
  FileText, 
  CreditCard,
  ShieldCheck,
  X,
  Loader2
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';

export default function VerificationPage() {
  const { language } = useLanguage();
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();

  const [documents, setDocuments] = useState({
    idCardFront: null as File | null,
    idCardBack: null as File | null,
    driverLicenseFront: null as File | null,
    driverLicenseBack: null as File | null,
    facialVerification: null as File | null,
  });

  const [previews, setPreviews] = useState({
    idCardFront: '' as string,
    idCardBack: '' as string,
    driverLicenseFront: '' as string,
    driverLicenseBack: '' as string,
    facialVerification: '' as string,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showWebcam, setShowWebcam] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const translations = {
    ro: {
      title: 'Verificare Identitate',
      subtitle: 'Completează verificarea pentru a începe să închiriezi automobile',
      idCard: 'Act de Identitate',
      idCardFront: 'Față',
      idCardBack: 'Verso',
      driverLicense: 'Permis de Conducere',
      driverLicenseFront: 'Față',
      driverLicenseBack: 'Verso',
      facialVerification: 'Verificare Facială',
      upload: 'Încarcă',
      change: 'Schimbă',
      capture: 'Capturează',
      retake: 'Refă',
      submit: 'Trimite pentru Verificare',
      submitting: 'Se trimite...',
      success: 'Verificare trimisă cu succes!',
      successDesc: 'Documentele tale sunt în curs de verificare. Vei fi notificat în curând.',
      uploadDesc: 'Încarcă o poză clară a documentului',
      facialDesc: 'Capturează o fotografie selfie clară',
      fileTypes: 'JPG, PNG sau PDF (max. 5MB)',
      cameraInstructions: 'Poziționează-te în centru și privește direct în cameră',
      allRequired: 'Toate documentele sunt necesare',
      pending: 'În Verificare',
      pendingDesc: 'Documentele tale sunt în curs de verificare de către echipa noastră.',
      verified: 'Verificat',
      verifiedDesc: 'Contul tău este verificat! Poți începe să închiriezi automobile.',
      rejected: 'Respins',
      rejectedDesc: 'Verificarea a fost respinsă. Echipa noastră te va contacta în curând.',
      goToDashboard: 'Mergi la Dashboard',
    },
    ru: {
      title: 'Верификация Личности',
      subtitle: 'Завершите верификацию, чтобы начать аренду автомобилей',
      idCard: 'Удостоверение Личности',
      idCardFront: 'Лицевая',
      idCardBack: 'Обратная',
      driverLicense: 'Водительские Права',
      driverLicenseFront: 'Лицевая',
      driverLicenseBack: 'Обратная',
      facialVerification: 'Верификация Лица',
      upload: 'Загрузить',
      change: 'Изменить',
      capture: 'Снять',
      retake: 'Переснять',
      submit: 'Отправить на Верификацию',
      submitting: 'Отправка...',
      success: 'Верификация успешно отправлена!',
      successDesc: 'Ваши документы проверяются. Вы будете уведомлены в ближайшее время.',
      uploadDesc: 'Загрузите четкое фото документа',
      facialDesc: 'Сделайте четкое селфи',
      fileTypes: 'JPG, PNG или PDF (макс. 5МБ)',
      cameraInstructions: 'Расположитесь в центре и смотрите прямо в камеру',
      allRequired: 'Все документы обязательны',
      pending: 'На Проверке',
      pendingDesc: 'Ваши документы проверяются нашей командой.',
      verified: 'Верифицирован',
      verifiedDesc: 'Ваш аккаунт верифицирован! Можете начать аренду автомобилей.',
      rejected: 'Отклонено',
      rejectedDesc: 'Верификация была отклонена. Наша команда скоро свяжется с вами.',
      goToDashboard: 'Перейти в Dashboard',
    },
    en: {
      title: 'Identity Verification',
      subtitle: 'Complete verification to start renting cars',
      idCard: 'ID Card',
      idCardFront: 'Front',
      idCardBack: 'Back',
      driverLicense: 'Driver License',
      driverLicenseFront: 'Front',
      driverLicenseBack: 'Back',
      facialVerification: 'Facial Verification',
      upload: 'Upload',
      change: 'Change',
      capture: 'Capture',
      retake: 'Retake',
      submit: 'Submit for Verification',
      submitting: 'Submitting...',
      success: 'Verification submitted successfully!',
      successDesc: 'Your documents are being reviewed. You will be notified soon.',
      uploadDesc: 'Upload a clear photo of the document',
      facialDesc: 'Capture a clear selfie photo',
      fileTypes: 'JPG, PNG or PDF (max. 5MB)',
      cameraInstructions: 'Position yourself in the center and look directly at the camera',
      allRequired: 'All documents are required',
      pending: 'Under Review',
      pendingDesc: 'Your documents are being reviewed by our team.',
      verified: 'Verified',
      verifiedDesc: 'Your account is verified! You can start renting cars.',
      rejected: 'Rejected',
      rejectedDesc: 'Verification was rejected. Our team will contact you soon.',
      goToDashboard: 'Go to Dashboard',
    },
  };

  const t = translations[language];

  // Check if user is already verified or pending
  if (user?.verificationStatus === 'verified') {
    return (
      <div className="min-h-screen bg-gradient-to-b from-green-50 to-white py-12 px-4">
        <div className="container mx-auto max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-xl p-8 text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
              className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
            >
              <ShieldCheck className="w-12 h-12 text-green-600" />
            </motion.div>
            <h2 className="text-3xl font-bold text-green-900 mb-3">{t.verified}</h2>
            <p className="text-green-700 mb-8">{t.verifiedDesc}</p>
            <button
              onClick={() => navigate('/dashboard')}
              className="px-6 py-3 bg-[#FE5001] text-white rounded-lg font-medium hover:bg-[#E54801] transition-colors"
            >
              {t.goToDashboard}
            </button>
          </motion.div>
        </div>
      </div>
    );
  }

  if (user?.verificationStatus === 'pending') {
    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white py-12 px-4">
        <div className="container mx-auto max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-xl p-8 text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1, rotate: 360 }}
              transition={{ delay: 0.2, type: 'spring', duration: 0.8 }}
              className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6"
            >
              <Loader2 className="w-12 h-12 text-blue-600 animate-spin" />
            </motion.div>
            <h2 className="text-3xl font-bold text-blue-900 mb-3">{t.pending}</h2>
            <p className="text-blue-700 mb-8">{t.pendingDesc}</p>
            <button
              onClick={() => navigate('/dashboard')}
              className="px-6 py-3 bg-[#FE5001] text-white rounded-lg font-medium hover:bg-[#E54801] transition-colors"
            >
              {t.goToDashboard}
            </button>
          </motion.div>
        </div>
      </div>
    );
  }

  if (user?.verificationStatus === 'rejected') {
    return (
      <div className="min-h-screen bg-gradient-to-b from-red-50 to-white py-12 px-4">
        <div className="container mx-auto max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-xl p-8 text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
              className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6"
            >
              <AlertCircle className="w-12 h-12 text-red-600" />
            </motion.div>
            <h2 className="text-3xl font-bold text-red-900 mb-3">{t.rejected}</h2>
            <p className="text-red-700 mb-4">{t.rejectedDesc}</p>
            {user.verificationDocuments?.rejectionReason && (
              <div className="bg-red-50 rounded-lg p-4 mb-8">
                <p className="text-sm text-red-800">{user.verificationDocuments.rejectionReason}</p>
              </div>
            )}
            <button
              onClick={() => navigate('/dashboard')}
              className="px-6 py-3 bg-[#FE5001] text-white rounded-lg font-medium hover:bg-[#E54801] transition-colors"
            >
              {t.goToDashboard}
            </button>
          </motion.div>
        </div>
      </div>
    );
  }

  const handleFileChange = (field: keyof typeof documents, file: File | null) => {
    if (file && file.size > 5 * 1024 * 1024) {
      alert('File size must be less than 5MB');
      return;
    }

    setDocuments(prev => ({ ...prev, [field]: file }));

    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviews(prev => ({ ...prev, [field]: reader.result as string }));
      };
      reader.readAsDataURL(file);
    } else {
      setPreviews(prev => ({ ...prev, [field]: '' }));
    }
  };

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setShowWebcam(true);
      }
    } catch (error) {
      console.error('Error accessing camera:', error);
      
      let errorMessage = '';
      if (error instanceof Error && error.name === 'NotAllowedError') {
        errorMessage = language === 'ro' 
          ? 'Accesul la cameră a fost refuzat. Te rog acordă permisiunea pentru cameră în setările browser-ului sau încarcă o fotografie selfie manual.'
          : language === 'ru'
          ? 'Доступ к камере был отклонен. Пожалуйста, предоставьте разрешение на камеру в настройках браузера или загрузите селфи вручную.'
          : 'Camera access was denied. Please grant camera permission in your browser settings or upload a selfie photo manually.';
      } else {
        errorMessage = language === 'ro'
          ? 'Nu s-a putut accesa camera. Verifică permisiunile sau încarcă o fotografie manual.'
          : language === 'ru'
          ? 'Не удалось получить доступ к камере. Проверьте разрешения или загрузите фото вручную.'
          : 'Could not access camera. Please check permissions or upload a photo manually.';
      }
      
      alert(errorMessage);
    }
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      const context = canvas.getContext('2d');

      if (context) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        context.drawImage(video, 0, 0);

        canvas.toBlob((blob) => {
          if (blob) {
            const file = new File([blob], 'facial-verification.jpg', { type: 'image/jpeg' });
            handleFileChange('facialVerification', file);
            stopCamera();
          }
        }, 'image/jpeg', 0.9);
      }
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      videoRef.current.srcObject = null;
      setShowWebcam(false);
    }
  };

  const handleSubmit = async () => {
    // Validate all documents are uploaded
    const allUploaded = Object.values(documents).every(doc => doc !== null);
    if (!allUploaded) {
      alert(t.allRequired);
      return;
    }

    setIsSubmitting(true);

    // Simulate upload
    setTimeout(() => {
      // In a real app, upload to Supabase Storage here
      updateUser({
        verificationStatus: 'pending',
        verificationDocuments: {
          idCardFront: previews.idCardFront,
          idCardBack: previews.idCardBack,
          driverLicenseFront: previews.driverLicenseFront,
          driverLicenseBack: previews.driverLicenseBack,
          facialVerification: previews.facialVerification,
          uploadedAt: new Date().toISOString(),
        },
      });

      setIsSubmitting(false);
      // Page will automatically redirect to pending state
    }, 2000);
  };

  const renderUploadBox = (
    field: keyof typeof documents,
    icon: React.ReactNode,
    title: string,
    description: string
  ) => {
    const hasFile = documents[field] !== null;
    const preview = previews[field];

    return (
      <div className="relative group">
        {hasFile && preview ? (
          <div className="relative aspect-[3/4] bg-secondary rounded-lg overflow-hidden border-2 border-border">
            <img src={preview} alt={title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
              <label className="cursor-pointer px-3 py-1.5 bg-white text-foreground rounded-lg text-sm font-medium hover:bg-secondary transition-colors">
                {t.change}
                <input
                  type="file"
                  accept="image/*,application/pdf"
                  onChange={(e) => handleFileChange(field, e.target.files?.[0] || null)}
                  className="hidden"
                />
              </label>
              <button
                onClick={() => handleFileChange(field, null)}
                className="p-1.5 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="absolute top-2 right-2 p-1.5 bg-green-500 rounded-full">
              <CheckCircle className="w-4 h-4 text-white" />
            </div>
          </div>
        ) : (
          <label className="aspect-[3/4] bg-secondary rounded-lg border-2 border-dashed border-border hover:border-[#FE5001] transition-colors cursor-pointer flex flex-col items-center justify-center gap-2 group-hover:bg-secondary/80">
            <input
              type="file"
              accept="image/*,application/pdf"
              onChange={(e) => handleFileChange(field, e.target.files?.[0] || null)}
              className="hidden"
            />
            <div className="p-3 bg-[#FE5001]/10 rounded-full group-hover:bg-[#FE5001]/20 transition-colors">
              {icon}
            </div>
            <div className="text-center px-4">
              <div className="text-sm font-medium text-foreground mb-0.5">{title}</div>
              <div className="text-xs text-muted-foreground">{description}</div>
            </div>
          </label>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white py-6 px-4">
      <div className="container mx-auto max-w-4xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="flex items-center justify-center gap-3 mb-2">
            <div className="w-10 h-10 bg-[#FE5001]/10 rounded-full flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-[#FE5001]" />
            </div>
            <h1 className="text-3xl font-bold text-foreground">{t.title}</h1>
          </div>
          <p className="text-muted-foreground text-base">{t.subtitle}</p>
        </motion.div>

        {/* Documents Upload */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl shadow-xl p-4 md:p-6 space-y-6"
        >
          {/* Grid cu 3 coloane pentru toate secțiunile */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* ID Card */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="p-1.5 bg-blue-100 rounded-lg">
                  <CreditCard className="w-5 h-5 text-blue-600" />
                </div>
                <h3 className="text-base font-semibold text-foreground">{t.idCard}</h3>
              </div>
              <div className="grid grid-cols-2 gap-2 mb-3">
                {renderUploadBox(
                  'idCardFront',
                  <FileText className="w-5 h-5 text-[#FE5001]" />,
                  t.idCardFront,
                  t.uploadDesc
                )}
                {renderUploadBox(
                  'idCardBack',
                  <FileText className="w-5 h-5 text-[#FE5001]" />,
                  t.idCardBack,
                  t.uploadDesc
                )}
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {language === 'ro' && 'Încarcă carte de identitate (buletin) sau pașaport valabil. Asigură-te că toate detaliile sunt clare și lizibile.'}
                {language === 'ru' && 'Загрузите удостоверение личности (ID карта) или паспорт. Убедитесь, что все детали четкие и читаемые.'}
                {language === 'en' && 'Upload ID card (identity card) or passport. Make sure all details are clear and legible.'}
              </p>
            </div>

            {/* Driver License */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="p-1.5 bg-green-100 rounded-lg">
                  <CreditCard className="w-5 h-5 text-green-600" />
                </div>
                <h3 className="text-base font-semibold text-foreground">{t.driverLicense}</h3>
              </div>
              <div className="grid grid-cols-2 gap-2 mb-3">
                {renderUploadBox(
                  'driverLicenseFront',
                  <FileText className="w-5 h-5 text-[#FE5001]" />,
                  t.driverLicenseFront,
                  t.uploadDesc
                )}
                {renderUploadBox(
                  'driverLicenseBack',
                  <FileText className="w-5 h-5 text-[#FE5001]" />,
                  t.driverLicenseBack,
                  t.uploadDesc
                )}
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {language === 'ro' && 'Încarcă permisul de conducere categoria B, valabil, cu vechime minimă de 3 ani.'}
                {language === 'ru' && 'Загрузите водительские права категории B, действительные, со стажем минимум 3 года.'}
                {language === 'en' && 'Upload category B driver license, valid, with minimum 3 years experience.'}
              </p>
            </div>

            {/* Facial Verification */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="p-1.5 bg-purple-100 rounded-lg">
                  <Camera className="w-5 h-5 text-purple-600" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">{t.facialVerification}</h3>
              </div>

              {showWebcam ? (
                <div className="space-y-4">
                  <div className="relative aspect-video bg-black rounded-xl overflow-hidden">
                    <video
                      ref={videoRef}
                      autoPlay
                      playsInline
                      className="w-full h-full object-cover"
                    />
                    <canvas ref={canvasRef} className="hidden" />
                  </div>
                  <div className="text-center text-sm text-muted-foreground mb-3">
                    {t.cameraInstructions}
                  </div>
                  <div className="flex gap-3 justify-center">
                    <button
                      onClick={capturePhoto}
                      className="px-6 py-3 bg-[#FE5001] text-white rounded-lg font-medium hover:bg-[#E54801] transition-colors flex items-center gap-2"
                    >
                      <Camera className="w-5 h-5" />
                      {t.capture}
                    </button>
                    <button
                      onClick={stopCamera}
                      className="px-6 py-3 bg-secondary text-foreground rounded-lg font-medium hover:bg-secondary/80 transition-colors"
                    >
                      {t.change}
                    </button>
                  </div>
                </div>
              ) : documents.facialVerification && previews.facialVerification ? (
                <div className="relative group">
                  <div className="relative aspect-video bg-secondary rounded-xl overflow-hidden border-2 border-border">
                    <img
                      src={previews.facialVerification}
                      alt="Facial Verification"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                      <button
                        onClick={() => {
                          handleFileChange('facialVerification', null);
                          startCamera();
                        }}
                        className="px-4 py-2 bg-white text-foreground rounded-lg font-medium hover:bg-secondary transition-colors"
                      >
                        {t.retake}
                      </button>
                      <button
                        onClick={() => handleFileChange('facialVerification', null)}
                        className="p-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                    <div className="absolute top-2 right-2 p-2 bg-green-500 rounded-full">
                      <CheckCircle className="w-5 h-5 text-white" />
                    </div>
                  </div>
                </div>
              ) : (
                <button
                  onClick={startCamera}
                  className="w-full py-6 bg-secondary rounded-xl border-2 border-dashed border-border hover:border-[#FE5001] transition-colors flex flex-col items-center justify-center gap-2 hover:bg-secondary/80"
                >
                  <div className="p-3 bg-[#FE5001]/10 rounded-full hover:bg-[#FE5001]/20 transition-colors">
                    <Camera className="w-6 h-6 text-[#FE5001]" />
                  </div>
                  <div className="text-center px-4">
                    <div className="font-medium text-foreground mb-1">{t.facialVerification}</div>
                    <div className="text-sm text-muted-foreground">{t.facialDesc}</div>
                  </div>
                </button>
              )}
              
              <p className="text-xs text-muted-foreground leading-relaxed mt-3">
                {language === 'ro' && 'Capturează o fotografie selfie clară, în lumină bună, privind direct în cameră pentru verificare facială.'}
                {language === 'ru' && 'Сделайте четкое селфи при хорошем освещении, глядя прямо в камер для верификации лица.'}
                {language === 'en' && 'Capture a clear selfie photo in good lighting, looking directly at the camera for facial verification.'}
              </p>
            </div>
          </div>

          {/* Submit Button și Info pe același rând */}
          <div className="flex flex-col md:flex-row gap-4 items-center">
            {/* Info */}
            <div className="w-full md:w-auto flex-1 bg-blue-50 rounded-lg p-4 flex gap-3">
              <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-blue-800">
                <p className="font-medium mb-1">{t.allRequired}</p>
                <p className="text-blue-700">{t.fileTypes}</p>
              </div>
            </div>

            <button
              onClick={handleSubmit}
              disabled={isSubmitting || Object.values(documents).some(doc => doc === null)}
              className="w-full md:w-auto flex-1 py-4 bg-[#FE5001] text-white rounded-xl font-semibold text-lg hover:bg-[#E54801] transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center gap-3"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-6 h-6 animate-spin" />
                  {t.submitting}
                </>
              ) : (
                <>
                  <ShieldCheck className="w-6 h-6" />
                  {t.submit}
                </>
              )}
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}