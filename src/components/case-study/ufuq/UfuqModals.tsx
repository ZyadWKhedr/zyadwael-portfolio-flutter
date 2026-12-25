import React, { useEffect } from 'react';
import { Shield, X } from 'lucide-react';

interface UfuqPrivacyModalProps {
  open: boolean;
  isRtl: boolean;
  onClose: () => void;
}

export const UfuqPrivacyModal: React.FC<UfuqPrivacyModalProps> = ({ open, isRtl, onClose }) => {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg bg-white rounded-2xl p-6 sm:p-8 shadow-2xl text-start space-y-4 max-h-[85vh] overflow-y-auto border border-[#E9E5D9]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-3 border-b border-[#E9E5D9]">
          <div className="flex items-center gap-2 text-base font-bold text-[#164A3A]">
            <Shield className="w-5 h-5 text-[#B5A36A]" />
            <span>{isRtl ? 'سياسة الخصوصية لتطبيق أُفُق' : 'Ufuq Privacy Policy'}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-md text-[#77796F] hover:text-[#292D27]"
            aria-label="Close privacy policy"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <ul className="space-y-3 text-xs sm:text-sm text-[#5E6158] leading-relaxed list-disc list-inside">
          <li>
            <strong className="text-[#164A3A]">
              {isRtl ? 'بدون حسابات أو جمع بيانات:' : 'No Accounts or Personal Data:'}
            </strong>{' '}
            {isRtl
              ? 'التطبيق لا يطلب تسجيل دخول ولا يجمع أي معلومات شخصية.'
              : 'Ufuq does not require sign-in or collect any personally identifiable data.'}
          </li>
          <li>
            <strong className="text-[#164A3A]">
              {isRtl ? 'موقعك الجغرافي محلي فقط:' : 'On-Device Location Processing:'}
            </strong>{' '}
            {isRtl
              ? 'تُستخدم الإحداثيات داخل الجهاز فقط لحساب المواقيت واتجاه القبلة ولا تُرسل لأي خادم.'
              : 'Location coordinates remain strictly on-device for prayer times and Qibla bearing.'}
          </li>
          <li>
            <strong className="text-[#164A3A]">
              {isRtl ? 'بدون شبكات إعلانية:' : 'Zero Ad Networks:'}
            </strong>{' '}
            {isRtl
              ? 'التطبيق خالٍ تماماً من الإعلانات أو مكتبات التتبع الإعلانية.'
              : 'No commercial advertising SDKs or behavioral telemetry exist inside the app.'}
          </li>
        </ul>

        <div className="pt-3 border-t border-[#E9E5D9] text-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-[#164A3A] text-white font-semibold text-xs hover:bg-[#11382C] transition-colors"
          >
            {isRtl ? 'إغلاق' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
};
