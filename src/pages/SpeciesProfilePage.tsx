import React from 'react';
import {Link, useParams} from 'react-router-dom';
import {ArrowLeft, CheckCircle2, Compass, ExternalLink, Info} from 'lucide-react';
import {useSafari} from '../context/SafariContext';
import {UI_COPY, t} from '../i18n/translations';
import {getSpeciesById} from '../data/species';
import {getZoneById} from '../data/zones';
import {SpeciesMedia} from '../components/SpeciesMedia';

export const SpeciesProfilePage: React.FC = () => {
  const {speciesId} = useParams<{speciesId: string}>();
  const {lang, progress, toggleSpeciesDiscovered} = useSafari();

  const species = speciesId ? getSpeciesById(speciesId) : undefined;

  if (!species) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <h1 className="font-editorial text-3xl text-[#102B25]">
          {lang === 'en' ? 'Species not found' : 'प्रजाति नहीं मिली'}
        </h1>
        <Link
          to="/wildlife"
          className="mt-6 inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#102B25] text-[#F6F4EC] text-sm font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          {t(UI_COPY.common.backToWildlife, lang)}
        </Link>
      </div>
    );
  }

  const isDiscovered = progress.discoveredSpeciesIds.includes(species.id);
  const zones = species.zoneAssociation
    .map((id) => getZoneById(id))
    .filter((z): z is NonNullable<typeof z> => Boolean(z));

  const narrativeSections = [
    {label: UI_COPY.speciesProfile.naturalRange, text: species.range},
    {label: UI_COPY.speciesProfile.naturalHabitat, text: species.habitat},
    {label: UI_COPY.speciesProfile.diet, text: species.diet},
    {label: UI_COPY.speciesProfile.physical, text: species.physicalCharacteristics},
    {label: UI_COPY.speciesProfile.behaviour, text: species.behaviour},
    {label: UI_COPY.speciesProfile.reproduction, text: species.reproduction},
    {label: UI_COPY.speciesProfile.ecologicalRole, text: species.ecologicalRole},
    {label: UI_COPY.speciesProfile.threats, text: species.threats},
    {label: UI_COPY.speciesProfile.conservation, text: species.conservation},
  ];

  return (
    <article className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
      {/* Breadcrumb back link */}
      <Link
        to="/wildlife"
        className="inline-flex items-center gap-2 min-h-[40px] text-sm font-medium text-[#173D32] hover:text-[#102B25] hover:underline"
      >
        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        <span>{t(UI_COPY.common.backToWildlife, lang)}</span>
      </Link>

      {/* Editorial Hero */}
      <header className="space-y-6">
        <div className="rounded-2xl overflow-hidden border border-[#E7DFCE]">
          <SpeciesMedia
            src={species.image}
            alt={t(species.imageAlt, lang)}
            title={lang === 'en' ? species.commonNameEn : species.commonNameHi}
            scientificName={species.scientificName}
            illustrationKey={species.illustrationKey}
            aspectClass="aspect-[16/10]"
            priority
          />
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#E7DFCE]">
          <div className="space-y-2">
            <p className="text-xs sm:text-sm font-medium text-[#173D32]">
              {t(UI_COPY.taxonomicLabels[species.category], lang)}{' '}
              <span aria-hidden="true">·</span> {species.family}{' '}
              <span aria-hidden="true">·</span>{' '}
              {species.verificationStatus === 'verified_official'
                ? t(UI_COPY.common.verifiedOfficial, lang)
                : t(UI_COPY.common.verifiedSecondary, lang)}
            </p>
            <h1 className="font-editorial text-3xl sm:text-5xl font-semibold text-[#102B25]">
              {lang === 'en' ? species.commonNameEn : species.commonNameHi}
            </h1>
            <p className="text-sm sm:text-base text-[#252B27]/75">
              <span>{lang === 'en' ? species.commonNameHi : species.commonNameEn}</span>
              <span aria-hidden="true" className="mx-2">·</span>
              <span className="italic">{species.scientificName}</span>
            </p>
          </div>

          <button
            type="button"
            onClick={() => toggleSpeciesDiscovered(species.id)}
            aria-pressed={isDiscovered}
            className={`inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              isDiscovered
                ? 'bg-[#173D32] text-[#F6F4EC]'
                : 'bg-[#C6A66B] text-[#102B25] hover:bg-[#d3b67f]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
            <span>
              {isDiscovered
                ? t(UI_COPY.common.discovered, lang)
                : t(UI_COPY.common.markDiscovered, lang)}
            </span>
          </button>
        </div>
      </header>

      {/* Opening Intro + Rajgir Verification Context */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-6">
          <p className="editorial-dropcap text-base sm:text-lg leading-relaxed text-[#252B27]/90">
            {t(species.shortIntro, lang)}
          </p>

          {/* Rajgir-specific vs general biology distinction */}
          <div className="rounded-2xl bg-[#EFEBE0] border border-[#E0D6C0] p-5 sm:p-6 space-y-2.5">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#102B25]">
              <Info className="w-4 h-4 text-[#173D32] shrink-0" aria-hidden="true" />
              <span>{t(UI_COPY.speciesProfile.rajgirContextTitle, lang)}</span>
            </div>
            <p className="text-sm leading-relaxed text-[#252B27]/85">
              {t(species.rajgirNote, lang)}
            </p>
            <p className="text-xs leading-relaxed text-[#252B27]/70 pt-2 border-t border-[#D8CEB6]">
              {t(UI_COPY.speciesProfile.distinctionNotice, lang)}
            </p>
            {zones.length > 0 && (
              <div className="pt-2 flex flex-wrap items-center gap-3 text-xs sm:text-sm">
                <span className="text-[#252B27]/70">
                  {t(UI_COPY.speciesProfile.seenInZones, lang)}:
                </span>
                {zones.map((z) => (
                  <Link
                    key={z.id}
                    to={`/zones/${z.id}`}
                    className="inline-flex items-center gap-1 font-medium text-[#173D32] underline decoration-[#C6A66B] underline-offset-4 hover:text-[#102B25]"
                  >
                    <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{lang === 'en' ? z.displayNameEn : z.displayNameHi}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Main 19-point Editorial Sections */}
          <div className="divide-y divide-[#E7DFCE]">
            {narrativeSections.map((sec) => (
              <section key={sec.label.en} className="py-6">
                <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#102B25]">
                  {t(sec.label, lang)}
                </h2>
                <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#252B27]/85 max-w-prose">
                  {t(sec.text, lang)}
                </p>
              </section>
            ))}

            {/* Lifespan wild vs captivity */}
            <section className="py-6">
              <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#102B25]">
                {t(UI_COPY.speciesProfile.lifespan, lang)}
              </h2>
              <dl className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-xl bg-[#FBF9F4] border border-[#E7DFCE] p-4">
                  <dt className="text-xs font-medium text-[#252B27]/65">
                    {t(UI_COPY.speciesProfile.lifespanWild, lang)}
                  </dt>
                  <dd className="mt-1 text-sm sm:text-base font-medium text-[#102B25]">
                    {t(species.lifespanWild, lang)}
                  </dd>
                </div>
                <div className="rounded-xl bg-[#FBF9F4] border border-[#E7DFCE] p-4">
                  <dt className="text-xs font-medium text-[#252B27]/65">
                    {t(UI_COPY.speciesProfile.lifespanCaptivity, lang)}
                  </dt>
                  <dd className="mt-1 text-sm sm:text-base font-medium text-[#102B25]">
                    {t(species.lifespanCaptivity, lang)}
                  </dd>
                </div>
              </dl>
            </section>
          </div>
        </div>

        {/* Right Margin Column: Taxonomy, Legal Status & Facts */}
        <aside className="lg:col-span-5 space-y-6">
          {/* Conservation & Legal Status Ledger */}
          <section className="rounded-2xl bg-[#FBF9F4] border border-[#E7DFCE] p-6">
            <h2 className="font-editorial text-xl font-semibold text-[#102B25] pb-3 border-b border-[#E7DFCE]">
              {t(UI_COPY.speciesProfile.statusSection, lang)}
            </h2>
            <dl className="divide-y divide-[#E7DFCE] text-sm">
              <div className="py-3.5">
                <dt className="text-xs font-medium text-[#252B27]/65">
                  {t(UI_COPY.speciesProfile.iucn, lang)}
                </dt>
                <dd className="mt-1 font-semibold text-[#102B25]">
                  {t(UI_COPY.iucnLabels[species.iucnStatus], lang)}
                </dd>
                <dd className="mt-0.5 text-xs text-[#252B27]/70">
                  {species.iucnAssessmentDate}
                </dd>
              </div>
              <div className="py-3.5">
                <dt className="text-xs font-medium text-[#252B27]/65">
                  {t(UI_COPY.speciesProfile.indianLaw, lang)}
                </dt>
                <dd className="mt-1 text-[#252B27]/90 leading-relaxed">
                  {t(species.indianLegalStatus, lang)}
                </dd>
              </div>
              <div className="py-3.5">
                <dt className="text-xs font-medium text-[#252B27]/65">
                  {t(UI_COPY.speciesProfile.cites, lang)}
                </dt>
                <dd className="mt-1 text-[#252B27]/90 leading-relaxed">
                  {t(species.citesAppendix, lang)}
                </dd>
              </div>
            </dl>
          </section>

          {/* Taxonomy Accession Table */}
          <section className="rounded-2xl bg-[#FBF9F4] border border-[#E7DFCE] p-6">
            <h2 className="font-editorial text-xl font-semibold text-[#102B25] pb-3 border-b border-[#E7DFCE]">
              {t(UI_COPY.speciesProfile.taxonomy, lang)}
            </h2>
            <dl className="divide-y divide-[#E7DFCE] text-sm">
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#252B27]/65">{t(UI_COPY.speciesProfile.class, lang)}</dt>
                <dd className="font-medium text-[#102B25] text-right">
                  {t(species.taxonomicClassification.className, lang)}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#252B27]/65">{t(UI_COPY.speciesProfile.order, lang)}</dt>
                <dd className="font-medium text-[#102B25] text-right">
                  {t(species.taxonomicClassification.order, lang)}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#252B27]/65">{t(UI_COPY.speciesProfile.family, lang)}</dt>
                <dd className="font-medium text-[#102B25] text-right">
                  {t(species.taxonomicClassification.family, lang)}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#252B27]/65">{t(UI_COPY.speciesProfile.genus, lang)}</dt>
                <dd className="font-medium text-[#102B25] text-right italic">
                  {t(species.taxonomicClassification.subfamilyOrGenus, lang)}
                </dd>
              </div>
            </dl>
          </section>

          {/* Fascinating Facts */}
          <section className="rounded-2xl bg-[#102B25] text-[#F6F4EC] p-6">
            <h2 className="font-editorial text-xl font-semibold text-[#C6A66B] pb-3 border-b border-[#F6F4EC]/15">
              {t(UI_COPY.speciesProfile.facts, lang)}
            </h2>
            <ul className="mt-4 space-y-4 text-sm leading-relaxed text-[#E7DFCE]/95">
              {species.interestingFacts.map((fact, idx) => (
                <li key={idx} className="pb-4 border-b border-[#F6F4EC]/10 last:border-b-0 last:pb-0">
                  {t(fact, lang)}
                </li>
              ))}
            </ul>
          </section>

          {/* Sources & References */}
          <section className="rounded-2xl bg-[#EFEBE0] border border-[#E0D6C0] p-6">
            <h2 className="font-editorial text-xl font-semibold text-[#102B25] pb-3 border-b border-[#D8CEB6]">
              {t(UI_COPY.speciesProfile.sources, lang)}
            </h2>
            <ul className="mt-4 space-y-4 text-xs sm:text-sm text-[#252B27]/85">
              {species.sources.map((src, idx) => (
                <li key={idx} className="pb-3 border-b border-[#D8CEB6]/70 last:border-b-0 last:pb-0">
                  <p className="font-semibold text-[#102B25]">{src.title}</p>
                  <p className="text-[#252B27]/75 mt-0.5">{src.organization}</p>
                  {src.date && (
                    <p className="text-xs text-[#252B27]/60 mt-0.5">{src.date}</p>
                  )}
                  {src.note && (
                    <p className="text-xs text-[#252B27]/75 mt-1 italic">{t(src.note, lang)}</p>
                  )}
                  {src.url && (
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-[#173D32] hover:underline"
                    >
                      <span>{src.url}</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>
    </article>
  );
};
