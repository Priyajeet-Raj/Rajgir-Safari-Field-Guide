import React from 'react';
import {ArrowRight, WifiOff} from 'lucide-react';
import {useSafari} from '../context/SafariContext';
import {UI_COPY, t} from '../i18n/translations';

export const WelcomeScreen: React.FC = () => {
  const {lang, setLang, completeOnboarding} = useSafari();

  return (
    <div className="relative min-h-screen w-full flex flex-col justify-between bg-[#102B25] text-[#F6F4EC] overflow-hidden">
      {/* Full-bleed atmospheric Rajgir hills hero image */}
      <img
        src="/src/assets/images/hero_rajgir_forest_1798543497483.jpg"
        alt={
          lang === 'en'
            ? 'Golden dawn mist rising across the forested hills of Rajgir, Bihar'
            : 'बिहार में राजगीर की हरी-भरी पहाड़ियों पर सुबह का सुनहरा कोहरा'
        }
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#102B25] via-[#102B25]/70 to-[#102B25]/35"
        aria-hidden="true"
      />

      {/* Minimal top row with language selector */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 pt-8 pb-4 flex items-center justify-between gap-4">
        <span className="text-xs sm:text-sm tracking-wide text-[#E7DFCE]/90 font-medium">
          {t(UI_COPY.welcome.eyebrow, lang)}
        </span>

        <div
          className="inline-flex items-center p-1 rounded-lg bg-[#102B25]/65 border border-[#F6F4EC]/20 backdrop-blur-sm"
          role="group"
          aria-label={t(UI_COPY.welcome.chooseLanguage, lang)}
        >
          <button
            type="button"
            onClick={() => setLang('en')}
            className={`min-h-[36px] px-3.5 rounded-md text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
              lang === 'en'
                ? 'bg-[#F6F4EC] text-[#102B25]'
                : 'text-[#F6F4EC]/85 hover:text-[#F6F4EC]'
            }`}
          >
            English
          </button>
          <button
            type="button"
            onClick={() => setLang('hi')}
            className={`min-h-[36px] px-3.5 rounded-md text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
              lang === 'hi'
                ? 'bg-[#F6F4EC] text-[#102B25]'
                : 'text-[#F6F4EC]/85 hover:text-[#F6F4EC]'
            }`}
          >
            हिन्दी
          </button>
        </div>
      </div>

      {/* Main focal anchor */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 py-12 sm:py-16">
        <div className="max-w-2xl">
          <h1
            className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.12] text-[#F6F4EC]"
            style={{textWrap: 'balance'}}
          >
            {t(UI_COPY.welcome.title, lang)}
          </h1>

          <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#E7DFCE]/95 max-w-xl">
            {t(UI_COPY.welcome.description, lang)}
          </p>

          <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4">
            <button
              type="button"
              onClick={() => completeOnboarding(lang)}
              className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-7 py-3.5 rounded-xl bg-[#C6A66B] text-[#102B25] text-base font-semibold hover:bg-[#d3b67f] transition-colors cursor-pointer"
            >
              <span>{t(UI_COPY.common.exploreSafari, lang)}</span>
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-8 pt-6 border-t border-[#F6F4EC]/20 flex items-start gap-3 max-w-xl">
            <WifiOff className="w-4 h-4 text-[#C6A66B] mt-0.5 shrink-0" aria-hidden="true" />
            <p className="text-xs sm:text-sm leading-relaxed text-[#E7DFCE]/85">
              {t(UI_COPY.welcome.offlineNote, lang)}
            </p>
          </div>
        </div>
      </div>

      {/* Independent educational disclaimer */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 pb-8">
        <p className="text-xs text-[#E7DFCE]/85 max-w-2xl leading-relaxed">
          {t(UI_COPY.welcome.disclaimer, lang)}
        </p>
      </div>
    </div>
  );
};
