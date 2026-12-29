import React from 'react';
import {Link} from 'react-router-dom';
import {ArrowRight, BookmarkCheck, Compass, HelpCircle, CheckCircle2, Info, Wifi, WifiOff} from 'lucide-react';
import {useSafari} from '../context/SafariContext';
import {useOnlineStatus} from '../hooks/useOnlineStatus';
import {UI_COPY, t} from '../i18n/translations';
import {SPECIES_DATA} from '../data/species';
import {SAFARI_ZONES, getZoneById} from '../data/zones';
import {DAILY_FACTS} from '../data/conservation';
import {SpeciesMedia} from '../components/SpeciesMedia';
import {PWAInstallButton} from '../components/PWAInstallButton';

export const HomePage: React.FC = () => {
  const {lang, progress} = useSafari();
  const isOnline = useOnlineStatus();

  const featuredSpecies = SPECIES_DATA.filter((s) => s.featured);
  const activeZone = progress.currentVisitingZoneId
    ? getZoneById(progress.currentVisitingZoneId)
    : undefined;

  // Deterministic Fact of the Day
  const dayOfYear = Math.floor(
    (Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000
  );
  const factOfDay = DAILY_FACTS[dayOfYear % DAILY_FACTS.length];

  return (
    <div className="w-full">
      {/* Editorial Hero Section */}
      <section className="relative bg-[#102B25] text-[#F6F4EC] overflow-hidden">
        <img
          src="/src/assets/images/hero_rajgir_forest_1798543497483.jpg"
          alt={
            lang === 'en'
              ? 'Morning mist over the wooded hills of Rajgir, Bihar'
              : 'बिहार के राजगीर की वनीय पहाड़ियों पर सुबह का कोहरा'
          }
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#102B25]/92 via-[#102B25]/72 to-[#102B25]/35"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium tracking-wide text-[#C6A66B]">
              {t(UI_COPY.welcome.eyebrow, lang)}
            </p>
            <h1
              className="mt-3 font-editorial text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.12] text-[#F6F4EC]"
              style={{textWrap: 'balance'}}
            >
              {t(UI_COPY.home.heroTitle, lang)}
            </h1>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#E7DFCE]/95 max-w-xl">
              {t(UI_COPY.home.heroLead, lang)}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                to="/zones"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-xl bg-[#C6A66B] text-[#102B25] text-sm sm:text-base font-semibold hover:bg-[#d3b67f] transition-colors whitespace-nowrap"
              >
                <Compass className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
                <span>{t(UI_COPY.common.exploreZones, lang)}</span>
              </Link>
              <Link
                to="/wildlife"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-xl border border-[#F6F4EC]/35 text-[#F6F4EC] text-sm sm:text-base font-medium hover:bg-[#F6F4EC]/10 transition-colors whitespace-nowrap"
              >
                <span>{t(UI_COPY.common.discoverWildlife, lang)}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Utility Strip: Active Zone / Offline Readiness / Install */}
      <section className="border-b border-[#E7DFCE] bg-[#EFEBE0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs sm:text-sm text-[#252B27]/85">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#102B25]">
              {isOnline ? (
                <Wifi className="w-4 h-4 text-[#173D32]" aria-hidden="true" />
              ) : (
                <WifiOff className="w-4 h-4 text-[#9A3412]" aria-hidden="true" />
              )}
              {isOnline ? t(UI_COPY.common.onlineStatus, lang) : t(UI_COPY.common.offlineMode, lang)}
            </span>

            {activeZone && (
              <>
                <span aria-hidden="true" className="text-[#819783]">·</span>
                <Link
                  to={`/zones/${activeZone.id}`}
                  className="font-medium text-[#173D32] underline decoration-[#C6A66B] underline-offset-4 hover:text-[#102B25]"
                >
                  {t(UI_COPY.common.currentlyHere, lang)}:{' '}
                  {lang === 'en' ? activeZone.displayNameEn : activeZone.displayNameHi}
                </Link>
              </>
            )}
          </div>

          <PWAInstallButton variant="subtle" />
        </div>
      </section>

      {/* Main Content Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16 sm:space-y-20">
        {/* Featured Wildlife */}
        <section>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#E7DFCE]">
            <div>
              <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#102B25]">
                {t(UI_COPY.home.featuredSpeciesTitle, lang)}
              </h2>
              <p className="mt-1.5 text-sm sm:text-base text-[#252B27]/75">
                {t(UI_COPY.home.featuredSpeciesSub, lang)}
              </p>
            </div>
            <Link
              to="/wildlife"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#173D32] hover:text-[#102B25] hover:underline whitespace-nowrap shrink-0"
            >
              <span>{t(UI_COPY.home.viewAllSpecies, lang)}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {featuredSpecies.map((species, idx) => {
              const isDiscovered = progress.discoveredSpeciesIds.includes(species.id);
              return (
                <Link
                  key={species.id}
                  to={`/wildlife/${species.id}`}
                  className={`group flex flex-col rounded-2xl overflow-hidden bg-[#FBF9F4] border border-[#E7DFCE] transition-all duration-200 hover:border-[#C6A66B] ${
                    idx === 0 ? 'sm:col-span-2 lg:col-span-2' : ''
                  }`}
                >
                  <SpeciesMedia
                    src={species.image}
                    alt={t(species.imageAlt, lang)}
                    title={lang === 'en' ? species.commonNameEn : species.commonNameHi}
                    scientificName={species.scientificName}
                    illustrationKey={species.illustrationKey}
                    aspectClass={idx === 0 ? 'aspect-[16/10] sm:aspect-[16/8]' : 'aspect-[4/3]'}
                    priority={idx < 2}
                  />
                  <div className="p-5 sm:p-6 flex-1 flex flex-col">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#252B27]/65">
                      <span className="font-medium text-[#173D32]">
                        {t(UI_COPY.iucnLabels[species.iucnStatus], lang)}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="italic">{species.scientificName}</span>
                      {isDiscovered && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1 text-[#173D32] font-medium">
                            <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                            {t(UI_COPY.common.discovered, lang)}
                          </span>
                        </>
                      )}
                    </div>
                    <h3 className="mt-2 font-editorial text-xl sm:text-2xl font-semibold text-[#102B25] group-hover:text-[#173D32] transition-colors">
                      {lang === 'en' ? species.commonNameEn : species.commonNameHi}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#252B27]/80 line-clamp-2">
                      {t(species.shortIntro, lang)}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Conservation Fact of the Day — Calm Editorial Callout */}
        <section className="rounded-2xl bg-[#102B25] text-[#F6F4EC] p-7 sm:p-10 lg:p-12">
          <div className="max-w-3xl">
            <p className="text-xs sm:text-sm font-medium tracking-wide text-[#C6A66B]">
              {t(UI_COPY.home.factOfDayLabel, lang)}
            </p>
            <blockquote className="mt-4 font-editorial text-xl sm:text-2xl lg:text-3xl leading-snug text-[#F6F4EC]">
              “{t(factOfDay.fact, lang)}”
            </blockquote>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-[#F6F4EC]/15">
              <span className="text-xs text-[#E7DFCE]/80">
                {lang === 'en' ? 'Reference' : 'संदर्भ'}: {factOfDay.source}
              </span>
              <Link
                to="/conservation"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#C6A66B] hover:text-[#F6F4EC] transition-colors"
              >
                <span>
                  {lang === 'en' ? 'Explore Conservation Centre' : 'संरक्षण केंद्र पढ़ें'}
                </span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* Quiz & Passport Editorial Split */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-7 items-stretch">
          <div className="flex flex-col justify-between rounded-2xl bg-[#FBF9F4] border border-[#E7DFCE] p-7 sm:p-9">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#173D32]">
                {t(UI_COPY.home.quizCardEyebrow, lang)}
              </p>
              <h2 className="mt-2 font-editorial text-2xl sm:text-3xl font-semibold text-[#102B25]">
                {t(UI_COPY.home.quizCardTitle, lang)}
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#252B27]/80">
                {t(UI_COPY.home.quizCardDesc, lang)}
              </p>
            </div>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
              <Link
                to="/quiz"
                className="inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 rounded-xl bg-[#102B25] text-[#F6F4EC] text-sm font-medium hover:bg-[#173D32] transition-colors"
              >
                <HelpCircle className="w-4 h-4" aria-hidden="true" />
                <span>{t(UI_COPY.home.startQuiz, lang)}</span>
              </Link>
              {progress.completedQuizBestScore !== null && progress.completedQuizTotal !== null && (
                <span className="text-xs sm:text-sm text-[#252B27]/70 tabular-nums">
                  {t(UI_COPY.quizPage.bestScore, lang)}:{' '}
                  <strong className="text-[#102B25]">
                    {progress.completedQuizBestScore}/{progress.completedQuizTotal}
                  </strong>
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl bg-[#EFEBE0] border border-[#E0D6C0] p-7 sm:p-9">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#173D32]">
                {t(UI_COPY.home.passportCardEyebrow, lang)}
              </p>
              <h2 className="mt-2 font-editorial text-2xl sm:text-3xl font-semibold text-[#102B25]">
                {t(UI_COPY.home.passportCardTitle, lang)}
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#252B27]/80">
                {t(UI_COPY.home.passportCardDesc, lang)}
              </p>
              <div className="mt-6 grid grid-cols-2 gap-4 pt-5 border-t border-[#D8CEB6]">
                <div>
                  <p className="text-xs text-[#252B27]/70">
                    {t(UI_COPY.passportPage.zonesProgress, lang)}
                  </p>
                  <p className="mt-1 font-editorial text-2xl font-semibold text-[#102B25] tabular-nums">
                    {progress.exploredZoneIds.length} / {SAFARI_ZONES.length}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#252B27]/70">
                    {t(UI_COPY.passportPage.speciesProgress, lang)}
                  </p>
                  <p className="mt-1 font-editorial text-2xl font-semibold text-[#102B25] tabular-nums">
                    {progress.discoveredSpeciesIds.length} / {SPECIES_DATA.length}
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-8">
              <Link
                to="/passport"
                className="inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 rounded-xl border border-[#102B25] text-[#102B25] text-sm font-medium hover:bg-[#102B25] hover:text-[#F6F4EC] transition-colors"
              >
                <BookmarkCheck className="w-4 h-4" aria-hidden="true" />
                <span>{t(UI_COPY.home.openPassport, lang)}</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Transparent Distinction Note */}
        <section className="pt-6 border-t border-[#E7DFCE] flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="flex items-start gap-3 max-w-3xl">
            <Info className="w-5 h-5 text-[#173D32] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-xs sm:text-sm leading-relaxed text-[#252B27]/75">
              {t(UI_COPY.home.natureSafariClarifier, lang)}
            </p>
          </div>
          <Link
            to="/about"
            className="text-xs sm:text-sm font-medium text-[#173D32] hover:underline whitespace-nowrap shrink-0"
          >
            {lang === 'en' ? 'Sources & Verification Ledger' : 'स्रोत एवं सत्यापन विवरण'}
          </Link>
        </section>
      </div>
    </div>
  );
};
