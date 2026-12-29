import React from 'react';
import {Link} from 'react-router-dom';
import {ArrowRight, CheckCircle2, Compass, Info, X} from 'lucide-react';
import {useSafari} from '../context/SafariContext';
import {UI_COPY, t} from '../i18n/translations';
import {SAFARI_ZONES, getZoneById} from '../data/zones';
import {SpeciesMedia} from '../components/SpeciesMedia';

export const ZonesPage: React.FC = () => {
  const {lang, progress, setVisitingZone} = useSafari();

  const vehicleZones = SAFARI_ZONES.filter((z) => z.zoneType === 'vehicle_safari');
  const walkThroughZones = SAFARI_ZONES.filter((z) => z.zoneType === 'walk_through');
  const activeZone = progress.currentVisitingZoneId
    ? getZoneById(progress.currentVisitingZoneId)
    : undefined;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12">
      {/* Header */}
      <header className="max-w-2xl">
        <p className="text-xs sm:text-sm font-medium tracking-wide text-[#173D32]">
          {t(UI_COPY.zonesPage.eyebrow, lang)}
        </p>
        <h1 className="mt-2 font-editorial text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#102B25]">
          {t(UI_COPY.zonesPage.title, lang)}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#252B27]/80">
          {t(UI_COPY.zonesPage.subtitle, lang)}
        </p>
      </header>

      {/* Active Zone Banner */}
      {activeZone && (
        <div className="rounded-2xl bg-[#102B25] text-[#F6F4EC] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Compass className="w-5 h-5 text-[#C6A66B] mt-0.5 shrink-0" aria-hidden="true" />
            <div>
              <p className="text-xs font-medium text-[#C6A66B]">
                {t(UI_COPY.common.currentlyHere, lang)}
              </p>
              <p className="font-editorial text-xl text-[#F6F4EC] mt-0.5">
                {lang === 'en' ? activeZone.displayNameEn : activeZone.displayNameHi}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              to={`/zones/${activeZone.id}`}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-lg bg-[#C6A66B] text-[#102B25] text-sm font-semibold hover:bg-[#d3b67f] transition-colors"
            >
              <span>{lang === 'en' ? 'Open zone guide' : 'ज़ोन गाइड खोलें'}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={() => setVisitingZone(null)}
              aria-label={t(UI_COPY.common.clearVisiting, lang)}
              className="inline-flex items-center gap-1 min-h-[44px] px-3 py-2 rounded-lg border border-[#F6F4EC]/25 text-xs sm:text-sm text-[#E7DFCE] hover:bg-[#F6F4EC]/10 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
              <span>{lang === 'en' ? 'Clear' : 'हटाएँ'}</span>
            </button>
          </div>
        </div>
      )}

      {/* Disclaimer about manual route order */}
      <div className="flex items-start gap-2.5 text-xs sm:text-sm text-[#252B27]/75 max-w-3xl pb-6 border-b border-[#E7DFCE]">
        <Info className="w-4 h-4 text-[#173D32] shrink-0 mt-0.5" aria-hidden="true" />
        <p>{t(UI_COPY.zonesPage.orderDisclaimer, lang)}</p>
      </div>

      {/* 5 Drive-Through Vehicle Safari Zones */}
      <section>
        <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#102B25] mb-6">
          {t(UI_COPY.zonesPage.vehicleSection, lang)}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {vehicleZones.map((zone) => {
            const isVisiting = progress.currentVisitingZoneId === zone.id;
            const isExplored = progress.exploredZoneIds.includes(zone.id);
            return (
              <article
                key={zone.id}
                className={`flex flex-col rounded-2xl overflow-hidden bg-[#FBF9F4] transition-colors ${
                  isVisiting
                    ? 'border-2 border-[#C6A66B] bg-[#FBF9F0]'
                    : 'border border-[#E7DFCE]'
                }`}
              >
                <Link to={`/zones/${zone.id}`} className="block">
                  <SpeciesMedia
                    src={zone.image}
                    alt={t(zone.imageAlt, lang)}
                    title={lang === 'en' ? zone.displayNameEn : zone.displayNameHi}
                    illustrationKey={zone.illustrationKey}
                    aspectClass="aspect-[4/3]"
                  />
                </Link>
                <div className="p-5 sm:p-6 flex-1 flex flex-col">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#252B27]/65">
                    <span className="tabular-nums font-medium text-[#173D32]">
                      {String(zone.orderIndex).padStart(2, '0')}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {zone.speciesIds.length}{' '}
                      {lang === 'en'
                        ? 'species'
                        : zone.speciesIds.length === 1
                        ? 'प्रजाति'
                        : 'प्रजातियाँ'}
                    </span>
                    {isExplored && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 text-[#173D32] font-medium">
                          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                          {t(UI_COPY.common.explored, lang)}
                        </span>
                      </>
                    )}
                  </div>

                  <Link to={`/zones/${zone.id}`} className="group mt-2">
                    <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-[#102B25] group-hover:text-[#173D32] transition-colors">
                      {lang === 'en' ? zone.displayNameEn : zone.displayNameHi}
                    </h3>
                  </Link>
                  <p className="mt-1.5 text-sm text-[#252B27]/80 leading-relaxed flex-1">
                    {lang === 'en' ? zone.subtitleEn : zone.subtitleHi}
                  </p>

                  <div className="mt-5 pt-4 border-t border-[#E7DFCE] flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setVisitingZone(isVisiting ? null : zone.id)}
                      aria-pressed={isVisiting}
                      className={`flex-1 inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                        isVisiting
                          ? 'bg-[#102B25] text-[#F6F4EC]'
                          : 'bg-[#E7DFCE]/80 text-[#102B25] hover:bg-[#C6A66B]/40'
                      }`}
                    >
                      <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>
                        {isVisiting
                          ? t(UI_COPY.common.currentlyHere, lang)
                          : t(UI_COPY.common.visitingNow, lang)}
                      </span>
                    </button>
                    <Link
                      to={`/zones/${zone.id}`}
                      aria-label={
                        lang === 'en'
                          ? `Open details for ${zone.displayNameEn}`
                          : `${zone.displayNameHi} का विवरण देखें`
                      }
                      className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-lg border border-[#102B25]/20 text-[#102B25] hover:bg-[#E7DFCE]/60 transition-colors"
                    >
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Walk-Through Exotic Aviary */}
      <section className="pt-8 border-t border-[#E7DFCE]">
        <h2 className="font-editorial text-2xl font-semibold text-[#102B25] mb-6">
          {t(UI_COPY.zonesPage.walkThroughSection, lang)}
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {walkThroughZones.map((zone) => {
            const isVisiting = progress.currentVisitingZoneId === zone.id;
            const isExplored = progress.exploredZoneIds.includes(zone.id);
            return (
              <article
                key={zone.id}
                className={`flex flex-col sm:flex-row rounded-2xl overflow-hidden bg-[#FBF9F4] ${
                  isVisiting
                    ? 'border-2 border-[#C6A66B]'
                    : 'border border-[#E7DFCE]'
                }`}
              >
                <div className="sm:w-56 shrink-0">
                  <SpeciesMedia
                    alt={t(zone.imageAlt, lang)}
                    title={lang === 'en' ? zone.displayNameEn : zone.displayNameHi}
                    illustrationKey={zone.illustrationKey}
                    aspectClass="aspect-[4/3] sm:aspect-auto sm:h-full"
                  />
                </div>
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2 text-xs text-[#252B27]/65">
                      <span>
                        {lang === 'en' ? 'Walk-Through Zone' : 'पैदल भ्रमण क्षेत्र'}
                      </span>
                      {isExplored && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#173D32] font-medium">
                            {t(UI_COPY.common.explored, lang)}
                          </span>
                        </>
                      )}
                    </div>
                    <h3 className="mt-1.5 font-editorial text-xl font-semibold text-[#102B25]">
                      {lang === 'en' ? zone.displayNameEn : zone.displayNameHi}
                    </h3>
                    <p className="mt-2 text-sm text-[#252B27]/80 leading-relaxed">
                      {lang === 'en' ? zone.subtitleEn : zone.subtitleHi}
                    </p>
                  </div>
                  <div className="mt-5 flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setVisitingZone(isVisiting ? null : zone.id)}
                      aria-pressed={isVisiting}
                      className={`inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                        isVisiting
                          ? 'bg-[#102B25] text-[#F6F4EC]'
                          : 'bg-[#E7DFCE]/80 text-[#102B25] hover:bg-[#C6A66B]/40'
                      }`}
                    >
                      <Compass className="w-4 h-4" aria-hidden="true" />
                      <span>
                        {isVisiting
                          ? t(UI_COPY.common.currentlyHere, lang)
                          : t(UI_COPY.common.visitingNow, lang)}
                      </span>
                    </button>
                    <Link
                      to={`/zones/${zone.id}`}
                      className="inline-flex items-center gap-1 min-h-[44px] px-3 py-2 text-sm font-medium text-[#173D32] hover:underline"
                    >
                      <span>{lang === 'en' ? 'View guide' : 'गाइड देखें'}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};
