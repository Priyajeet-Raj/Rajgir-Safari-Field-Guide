import React from 'react';
import {WifiOff} from 'lucide-react';
import {useOnlineStatus} from '../hooks/useOnlineStatus';
import {useSafari} from '../context/SafariContext';
import {UI_COPY, t} from '../i18n/translations';

export const OfflineBanner: React.FC = () => {
  const isOnline = useOnlineStatus();
  const {lang} = useSafari();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="bg-[#102B25] text-[#F6F4EC] border-b border-[#C6A66B]/40 px-4 py-2 text-xs sm:text-sm"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 text-center">
        <WifiOff className="w-4 h-4 text-[#C6A66B] shrink-0" aria-hidden="true" />
        <span>{t(UI_COPY.common.offlineMode, lang)}</span>
      </div>
    </div>
  );
};
