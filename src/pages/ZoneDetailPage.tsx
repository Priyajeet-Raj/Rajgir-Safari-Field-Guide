import React from 'react';
import {Link, useParams} from 'react-router-dom';
import {ArrowLeft, ArrowRight, CheckCircle2, Compass, ExternalLink} from 'lucide-react';
import {useSafari} from '../context/SafariContext';
import {UI_COPY, t} from '../i18n/translations';
import {SAFARI_ZONES, getZoneById} from '../data/zones';
import {getSpeciesByZone} from '../data/species';
import {SpeciesMedia} from '../components/SpeciesMedia';

export const ZoneDetailPage: React.FC = () => {
  const {zoneId} = useParams<{zoneId: string}>();
  const {lang, progress, setVisitingZone, toggleZoneExplored} = useSafari();

  const zone = zoneId ? getZoneById(zoneId) : undefined;

  if (!zone) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <h1 className="font-editorial text-3xl text-[#102B25]">
          {lang === 'en' ? 'Zone not found' : 'ज़ोन नहीं मिला'}
        </h1>
        <Link
          to="/zones"
          className="mt-6 inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#102B25] text-[#F6F4EC] text-sm font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          {t(UI_COPY.common.backToZones, lang)}
        </Link>
      </div>
    );
  }

  const associatedSpecies = getSpeciesByZone(zone.id);
  const currentIdx = SAFARI_ZONES.findIndex((z) => z.id === zone.id);
  const prevZone = currentIdx > 0 ? SAFARI_ZONES[currentIdx - 1] : null;
  const nextZone = currentIdx < SAFARI_ZONES.length - 1 ? SAFARI_ZONES[currentIdx + 1] : null;

  const isVisiting = progress.currentVisitingZoneId === zone.id;
  const isExplored = progress.exploredZoneIds.includes(zone.id);

  return (
    <article className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
      {/* Back Navigation */}
      <Link
        to="/zones"
        className="inline-flex items-center gap-2 min-h-[40px] text-sm font-medium text-[#173D32] hover:text-[#102B25] hover:underline"
      >
        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        <span>{t(UI_COPY.common.backToZones, lang)}</span>
      </Link>

      {/* Hero Frame */}
      <div className="space-y-6">
        <div className="rounded-2xl overflow-hidden border border-[#E7DFCE]">
          <SpeciesMedia
            src={zone.image}
            alt={t(zone.imageAlt, lang)}
            title={lang === 'en' ? zone.displayNameEn : zone.displayNameHi}
            illustrationKey={zone.illustrationKey}
            aspectClass="aspect-[16/9]"
            priority
          />
        </div>

        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-[#252B27]/70">
            <span className="font-medium text-[#173D32]">
              {zone.zoneType === 'vehicle_safari'
                ? lang === 'en'
                  ? 'Drive-Through Safari Zone'
                  : 'वाहन सफ़ारी ज़ोन'
                : lang === 'en'
                ? 'Walk-Through Bird Zone'
                : 'पैदल पक्षी क्षेत्र'}
            </span>
            <span aria-hidden="true">·</span>
            <span>{t(UI_COPY.common.verifiedOfficial, lang)}</span>
          </div>

          <h1 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#102B25]">
            {lang === 'en' ? zone.displayNameEn : zone.displayNameHi}
          </h1>

          <p className="text-base sm:text-lg leading-relaxed text-[#252B27]/85 max-w-3xl">
            {lang === 'en' ? zone.descriptionEn : zone.descriptionHi}
          </p>

          {/* Action buttons */}
          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setVisitingZone(isVisiting ? null : zone.id)}
              aria-pressed={isVisiting}
              className={`inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                isVisiting
                  ? 'bg-[#C6A66B] text-[#102B25]'
                  : 'bg-[#102B25] text-[#F6F4EC] hover:bg-[#173D32]'
              }`}
            >
              <Compass className="w-4 h-4" aria-hidden="true" />
              <span>
                {isVisiting
                  ? t(UI_COPY.common.currentlyHere, lang)
                  : t(UI_COPY.common.visitingNow, lang)}
              </span>
            </button>

            <button
              type="button"
              onClick={() => toggleZoneExplored(zone.id)}
              aria-pressed={isExplored}
              className={`inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-2.5 rounded-xl border text-sm font-medium transition-colors cursor-pointer ${
                isExplored
                  ? 'border-[#173D32] bg-[#173D32]/10 text-[#102B25]'
                  : 'border-[#102B25]/25 text-[#102B25] hover:bg-[#E7DFCE]/60'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              <span>
                {isExplored
                  ? t(UI_COPY.common.explored, lang)
                  : t(UI_COPY.common.markExplored, lang)}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Habitat & Observation Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-[#E7DFCE]">
        <section>
          <h2 className="font-editorial text-2xl font-semibold text-[#102B25]">
            {t(UI_COPY.zonesPage.habitatHighlights, lang)}
          </h2>
          <ul className="mt-4 space-y-3 text-sm sm:text-base leading-relaxed text-[#252B27]/85">
            {zone.habitatHighlights.map((item, i) => (
              <li key={i} className="pb-3 border-b border-[#E7DFCE]/80 last:border-b-0">
                {t(item, lang)}
              </li>
            ))}
          </ul>
          {zone.areaNote && (
            <p className="mt-4 text-xs sm:text-sm text-[#252B27]/70">
              <strong className="text-[#102B25]">
                {t(UI_COPY.zonesPage.areaLabel, lang)}:
              </strong>{' '}
              {t(zone.areaNote, lang)}
            </p>
          )}
        </section>

        <section>
          <h2 className="font-editorial text-2xl font-semibold text-[#102B25]">
            {t(UI_COPY.zonesPage.observationTips, lang)}
          </h2>
          <ul className="mt-4 space-y-3 text-sm sm:text-base leading-relaxed text-[#252B27]/85">
            {zone.observationTips.map((tip, i) => (
              <li key={i} className="pb-3 border-b border-[#E7DFCE]/80 last:border-b-0">
                {t(tip, lang)}
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Associated Species */}
      <section className="pt-8 border-t border-[#E7DFCE]">
        <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#102B25] mb-6">
          {t(UI_COPY.zonesPage.associatedSpecies, lang)}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {associatedSpecies.map((species) => {
            const isDiscovered = progress.discoveredSpeciesIds.includes(species.id);
            return (
              <Link
                key={species.id}
                to={`/wildlife/${species.id}`}
                className="group flex flex-col rounded-2xl overflow-hidden bg-[#FBF9F4] border border-[#E7DFCE] hover:border-[#C6A66B] transition-colors"
              >
                <SpeciesMedia
                  src={species.image}
                  alt={t(species.imageAlt, lang)}
                  title={lang === 'en' ? species.commonNameEn : species.commonNameHi}
                  scientificName={species.scientificName}
                  illustrationKey={species.illustrationKey}
                  aspectClass="aspect-[4/3]"
                />
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex flex-wrap items-center gap-x-2 text-xs text-[#252B27]/65">
                    <span className="font-medium text-[#173D32]">
                      {t(UI_COPY.iucnLabels[species.iucnStatus], lang)}
                    </span>
                    {isDiscovered && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#173D32] font-medium">
                          {t(UI_COPY.common.discovered, lang)}
                        </span>
                      </>
                    )}
                  </div>
                  <h3 className="mt-1.5 font-editorial text-xl font-semibold text-[#102B25] group-hover:text-[#173D32]">
                    {lang === 'en' ? species.commonNameEn : species.commonNameHi}
                  </h3>
                  <p className="text-xs italic text-[#252B27]/65 mt-0.5">
                    {species.scientificName}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Source Reference */}
      <section className="rounded-xl bg-[#EFEBE0] border border-[#E0D6C0] p-5 text-xs sm:text-sm text-[#252B27]/80">
        <p className="font-semibold text-[#102B25]">{zone.source.title}</p>
        <p className="mt-1">{zone.source.organization}</p>
        {zone.source.url && (
          <a
            href={zone.source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-1 text-[#173D32] font-medium hover:underline"
          >
            <span>{zone.source.url}</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        )}
      </section>

      {/* Prev / Next Zone Links */}
      <nav
        aria-label={lang === 'en' ? 'Adjacent zones' : 'अन्य ज़ोन'}
        className="pt-6 border-t border-[#E7DFCE] flex items-center justify-between gap-4"
      >
        {prevZone ? (
          <Link
            to={`/zones/${prevZone.id}`}
            className="inline-flex items-center gap-2 min-h-[44px] text-sm font-medium text-[#102B25] hover:underline"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="truncate max-w-[160px] sm:max-w-xs">
              {lang === 'en' ? prevZone.displayNameEn : prevZone.displayNameHi}
            </span>
          </Link>
        ) : (
          <span />
        )}
        {nextZone ? (
          <Link
            to={`/zones/${nextZone.id}`}
            className="inline-flex items-center gap-2 min-h-[44px] text-sm font-medium text-[#102B25] hover:underline text-right"
          >
            <span className="truncate max-w-[160px] sm:max-w-xs">
              {lang === 'en' ? nextZone.displayNameEn : nextZone.displayNameHi}
            </span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </article>
  );
};
