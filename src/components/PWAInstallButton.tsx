import React, {useEffect, useRef, useState} from 'react';
import {Download, Share, X} from 'lucide-react';
import {usePWAInstall} from '../hooks/usePWAInstall';
import {useSafari} from '../context/SafariContext';
import {UI_COPY, t} from '../i18n/translations';

interface PWAInstallButtonProps {
  variant?: 'solid' | 'subtle';
  className?: string;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  variant = 'subtle',
  className = '',
}) => {
  const {isInstallable, isInstalled, isIOS, install} = usePWAInstall();
  const {lang} = useSafari();
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const triggerBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!showIOSGuide) return;
    closeBtnRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowIOSGuide(false);
        triggerBtnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showIOSGuide]);

  const closeModal = () => {
    setShowIOSGuide(false);
    triggerBtnRef.current?.focus();
  };

  if (isInstalled) return null;

  const baseClasses =
    variant === 'solid'
      ? 'bg-[#102B25] text-[#F6F4EC] hover:bg-[#173D32]'
      : 'border border-[#102B25]/25 text-[#102B25] hover:bg-[#E7DFCE]/70';

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${baseClasses} ${className}`}
      >
        <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>{t(UI_COPY.common.installApp, lang)}</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          ref={triggerBtnRef}
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${baseClasses} ${className}`}
        >
          <Share className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{t(UI_COPY.common.installIOS, lang)}</span>
        </button>

        {showIOSGuide && (
          <div
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#102B25]/60 p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ios-install-title"
            onClick={(e) => {
              if (e.target === e.currentTarget) closeModal();
            }}
          >
            <div className="w-full max-w-sm rounded-2xl bg-[#F6F4EC] p-6 text-[#252B27] shadow-xl border border-[#E7DFCE]">
              <div className="flex items-start justify-between gap-4">
                <h3 id="ios-install-title" className="font-editorial text-xl text-[#102B25]">
                  {lang === 'en' ? 'Add to Home Screen' : 'होम स्क्रीन पर जोड़ें'}
                </h3>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={closeModal}
                  aria-label={t(UI_COPY.common.close, lang)}
                  className="min-h-[44px] min-w-[44px] -mr-2 -mt-2 flex items-center justify-center rounded-lg text-[#252B27]/75 hover:bg-[#E7DFCE] cursor-pointer"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#252B27]/85">
                {lang === 'en'
                  ? '1. Tap the Share button in Safari’s toolbar. 2. Scroll down and select "Add to Home Screen" for offline safari access.'
                  : '1. सफ़ारी टूलबार में Share बटन दबाएँ। 2. नीचे स्क्रॉल कर "Add to Home Screen" चुनें ताकि ऐप बिना इंटरनेट भी खुल सके।'}
              </p>
              <button
                type="button"
                onClick={closeModal}
                className="mt-5 w-full min-h-[44px] rounded-lg bg-[#102B25] text-[#F6F4EC] text-sm font-medium hover:bg-[#173D32] transition-colors cursor-pointer"
              >
                {t(UI_COPY.common.close, lang)}
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};
