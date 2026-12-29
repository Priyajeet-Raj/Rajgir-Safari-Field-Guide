import React, {useMemo, useState} from 'react';
import {Link} from 'react-router-dom';
import {CheckCircle2, Search, X} from 'lucide-react';
import {useSafari} from '../context/SafariContext';
import {UI_COPY, t} from '../i18n/translations';
import {SPECIES_DATA} from '../data/species';
import {IUCNStatusCode, TaxonomicCategory} from '../types/safari';
import {SpeciesMedia} from '../components/SpeciesMedia';

export const WildlifePage: React.FC = () => {
  const {lang, progress} = useSafari();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'all' | TaxonomicCategory>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | IUCNStatusCode>('all');

  const filteredSpecies = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SPECIES_DATA.filter((s) => {
      if (category !== 'all' && s.category !== category) return false;
      if (statusFilter !== 'all' && s.iucnStatus !== statusFilter) return false;
      if (!q) return true;
      return (
        s.commonNameEn.toLowerCase().includes(q) ||
        s.commonNameHi.toLowerCase().includes(q) ||
        s.scientificName.toLowerCase().includes(q) ||
        s.family.toLowerCase().includes(q)
      );
    });
  }, [query, category, statusFilter]);

  const categories: Array<'all' | TaxonomicCategory> = ['all', 'mammal', 'bird', 'reptile'];
  const statuses: Array<{code: 'all' | IUCNStatusCode; label: string}> = [
    {code: 'all', label: t(UI_COPY.wildlifePage.allStatuses, lang)},
    {code: 'EN', label: t(UI_COPY.iucnLabels.EN, lang)},
    {code: 'VU', label: t(UI_COPY.iucnLabels.VU, lang)},
    {code: 'LC', label: t(UI_COPY.iucnLabels.LC, lang)},
  ];

  const hasActiveFilters = query.trim() !== '' || category !== 'all' || statusFilter !== 'all';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
      <header className="max-w-2xl">
        <p className="text-xs sm:text-sm font-medium tracking-wide text-[#173D32]">
          {t(UI_COPY.wildlifePage.eyebrow, lang)}
        </p>
        <h1 className="mt-2 font-editorial text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#102B25]">
          {t(UI_COPY.wildlifePage.title, lang)}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#252B27]/80">
          {t(UI_COPY.wildlifePage.subtitle, lang)}
        </p>
      </header>

      {/* Search & Interactive Filters */}
      <div className="space-y-4 pb-6 border-b border-[#E7DFCE]">
        <div className="relative max-w-xl">
          <Search
            className="w-4 h-4 text-[#252B27]/50 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t(UI_COPY.wildlifePage.searchPlaceholder, lang)}
            aria-label={t(UI_COPY.wildlifePage.searchPlaceholder, lang)}
            className="w-full min-h-[48px] pl-10 pr-10 py-2.5 rounded-xl bg-[#FBF9F4] border border-[#D8CEB6] text-sm sm:text-base text-[#252B27] placeholder:text-[#252B27]/65 focus:border-[#102B25] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label={lang === 'en' ? 'Clear search' : 'खोज हटाएँ'}
              className="absolute right-1.5 top-1/2 -translate-y-1/2 min-h-[40px] min-w-[40px] flex items-center justify-center text-[#252B27]/60 hover:text-[#102B25] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Segmented Taxonomic Group Buttons */}
          <div
            className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#EAE3D2] overflow-x-auto no-scrollbar max-w-full"
            role="group"
            aria-label={lang === 'en' ? 'Filter by animal group' : 'वर्ग के अनुसार फ़िल्टर करें'}
          >
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`min-h-[40px] px-4 py-1.5 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  category === cat
                    ? 'bg-[#102B25] text-[#F6F4EC]'
                    : 'text-[#252B27]/80 hover:text-[#102B25]'
                }`}
              >
                {t(UI_COPY.taxonomicLabels[cat], lang)}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <label htmlFor="status-filter" className="sr-only">
              {t(UI_COPY.wildlifePage.statusFilterLabel, lang)}
            </label>
            <select
              id="status-filter"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as 'all' | IUCNStatusCode)}
              className="min-h-[42px] px-3.5 py-2 rounded-lg bg-[#FBF9F4] border border-[#D8CEB6] text-xs sm:text-sm text-[#252B27] focus:border-[#102B25] focus:outline-none cursor-pointer"
            >
              {statuses.map((st) => (
                <option key={st.code} value={st.code}>
                  {st.label}
                </option>
              ))}
            </select>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setCategory('all');
                  setStatusFilter('all');
                }}
                className="min-h-[42px] px-3 text-xs sm:text-sm font-medium text-[#173D32] hover:underline whitespace-nowrap cursor-pointer"
              >
                {t(UI_COPY.wildlifePage.clearFilters, lang)}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Results Count */}
      <p className="text-xs sm:text-sm text-[#252B27]/70 tabular-nums">
        {lang === 'en'
          ? `Showing ${filteredSpecies.length} of ${SPECIES_DATA.length} documented species`
          : `${SPECIES_DATA.length} में से ${filteredSpecies.length} दर्ज प्रजातियाँ`}
      </p>

      {/* Honest Reptile Empty Notice */}
      {category === 'reptile' ? (
        <div className="rounded-2xl bg-[#EFEBE0] border border-[#E0D6C0] p-7 sm:p-10 max-w-2xl">
          <h2 className="font-editorial text-2xl text-[#102B25]">
            {lang === 'en' ? 'Verification Pending' : 'सत्यापन लंबित'}
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#252B27]/85">
            {t(UI_COPY.wildlifePage.reptileNotice, lang)}
          </p>
          <button
            type="button"
            onClick={() => setCategory('all')}
            className="mt-6 inline-flex items-center min-h-[44px] px-5 py-2.5 rounded-lg bg-[#102B25] text-[#F6F4EC] text-sm font-medium hover:bg-[#173D32] transition-colors cursor-pointer"
          >
            {t(UI_COPY.taxonomicLabels.all, lang)}
          </button>
        </div>
      ) : filteredSpecies.length === 0 ? (
        <div className="rounded-2xl bg-[#EFEBE0] border border-[#E0D6C0] p-8 text-center">
          <p className="text-base text-[#252B27]/85">
            {t(UI_COPY.wildlifePage.noResults, lang)}
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setCategory('all');
              setStatusFilter('all');
            }}
            className="mt-5 inline-flex items-center min-h-[44px] px-5 py-2.5 rounded-lg bg-[#102B25] text-[#F6F4EC] text-sm font-medium cursor-pointer"
          >
            {t(UI_COPY.wildlifePage.clearFilters, lang)}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredSpecies.map((species) => {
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
                <div className="p-5 sm:p-6 flex-1 flex flex-col">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#252B27]/65">
                    <span className="font-medium text-[#173D32]">
                      {t(UI_COPY.iucnLabels[species.iucnStatus], lang)}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{t(UI_COPY.taxonomicLabels[species.category], lang)}</span>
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

                  <h2 className="mt-2 font-editorial text-xl sm:text-2xl font-semibold text-[#102B25] group-hover:text-[#173D32] transition-colors">
                    {lang === 'en' ? species.commonNameEn : species.commonNameHi}
                  </h2>
                  <p className="text-xs italic text-[#252B27]/65 mt-0.5">
                    {species.scientificName}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#252B27]/80 line-clamp-2 flex-1">
                    {t(species.shortIntro, lang)}
                  </p>

                  <div className="mt-4 pt-3 border-t border-[#E7DFCE] flex items-center justify-between text-xs text-[#252B27]/65">
                    <span>
                      {species.verificationStatus === 'verified_official'
                        ? t(UI_COPY.common.verifiedOfficial, lang)
                        : t(UI_COPY.common.verifiedSecondary, lang)}
                    </span>
                    <span className="font-medium text-[#173D32] group-hover:underline">
                      {t(UI_COPY.common.learnMore, lang)}
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
};
