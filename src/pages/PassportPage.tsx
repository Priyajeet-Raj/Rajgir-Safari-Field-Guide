import React, {useState} from 'react';
import {Link} from 'react-router-dom';
import {Award, CheckCircle2, RotateCcw} from 'lucide-react';
import {useSafari} from '../context/SafariContext';
import {UI_COPY, t} from '../i18n/translations';
import {SAFARI_ZONES} from '../data/zones';
import {SPECIES_DATA} from '../data/species';
import {CONSERVATION_CHAPTERS} from '../data/conservation';

interface BadgeItem {
  id: string;
  title: {en: string; hi: string};
  desc: {en: string; hi: string};
  earned: boolean;
}

export const PassportPage: React.FC = () => {
  const {
    lang,
    progress,
    toggleZoneExplored,
    toggleSpeciesDiscovered,
    resetAllProgress,
  } = useSafari();
  const [confirmingReset, setConfirmingReset] = useState(false);

  const bigCats = ['asiatic-lion', 'bengal-tiger', 'indian-leopard'];
  const earnedBigCats = bigCats.every((id) =>
    progress.discoveredSpeciesIds.includes(id)
  );
  const herbivoreCount = SPECIES_DATA.filter(
    (s) =>
      s.zoneAssociation.includes('herbivore-safari') &&
      progress.discoveredSpeciesIds.includes(s.id)
  ).length;
  const quizMaster =
    progress.completedQuizBestScore !== null &&
    progress.completedQuizTotal !== null &&
    progress.completedQuizTotal >= 6 &&
    progress.completedQuizBestScore / progress.completedQuizTotal >= 0.75;

  const badges: BadgeItem[] = [
    {
      id: 'first-step',
      title: {en: 'First Step', hi: 'पहला कदम'},
      desc: {
        en: 'Explore 1 safari zone or discover 1 species.',
        hi: 'कम से कम 1 ज़ोन या 1 प्रजाति चिह्नित करें।',
      },
      earned:
        progress.exploredZoneIds.length >= 1 ||
        progress.discoveredSpeciesIds.length >= 1,
    },
    {
      id: 'big-cat-observer',
      title: {en: 'Big Cat Observer', hi: 'बड़ी बिल्ली विशेषज्ञ'},
      desc: {
        en: 'Discover the Asiatic lion, Bengal tiger, and Indian leopard.',
        hi: 'एशियाई सिंह, बंगाल टाइगर और भारतीय तेंदुए को चिह्नित करें।',
      },
      earned: earnedBigCats,
    },
    {
      id: 'grassland-naturalist',
      title: {en: 'Grassland Naturalist', hi: 'घास-मैदान प्रकृतिविद'},
      desc: {
        en: 'Discover 3 or more species from the Herbivore Safari Zone.',
        hi: 'शाकाहारी ज़ोन की 3 या अधिक प्रजातियों की खोज करें।',
      },
      earned: herbivoreCount >= 3,
    },
    {
      id: 'quiz-champion',
      title: {en: 'Field Quiz Scholar', hi: 'प्रश्नोत्तरी विजेता'},
      desc: {
        en: 'Score 75% or higher on a quiz with 6+ questions.',
        hi: '6 या अधिक प्रश्नों की प्रश्नोत्तरी में 75% या अधिक अंक प्राप्त करें।',
      },
      earned: quizMaster,
    },
    {
      id: 'conservation-guardian',
      title: {en: 'Conservation Guardian', hi: 'संरक्षण प्रहरी'},
      desc: {
        en: 'Read 3 chapters or make 2 personal visitor pledges.',
        hi: '3 अध्याय पढ़ें या 2 व्यक्तिगत संरक्षण संकल्प लें।',
      },
      earned:
        progress.readConservationIds.length >= 3 ||
        progress.visitorPledges.length >= 2,
    },
    {
      id: 'full-explorer',
      title: {en: 'Full Safari Explorer', hi: 'पूर्ण सफ़ारी यात्री'},
      desc: {
        en: 'Explore all 5 vehicle safari zones.',
        hi: 'पाँचों वाहन सफ़ारी ज़ोन देखें।',
      },
      earned: SAFARI_ZONES.filter((z) => z.zoneType === 'vehicle_safari').every(
        (z) => progress.exploredZoneIds.includes(z.id)
      ),
    },
  ];

  const zonePct = Math.round(
    (progress.exploredZoneIds.length / SAFARI_ZONES.length) * 100
  );
  const speciesPct = Math.round(
    (progress.discoveredSpeciesIds.length / SPECIES_DATA.length) * 100
  );
  const chapterPct = Math.round(
    (progress.readConservationIds.length / CONSERVATION_CHAPTERS.length) * 100
  );

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12">
      <header className="max-w-2xl">
        <p className="text-xs sm:text-sm font-medium tracking-wide text-[#173D32]">
          {t(UI_COPY.passportPage.eyebrow, lang)}
        </p>
        <h1 className="mt-2 font-editorial text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#102B25]">
          {t(UI_COPY.passportPage.title, lang)}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#252B27]/80">
          {t(UI_COPY.passportPage.subtitle, lang)}
        </p>
      </header>

      {/* Summary Progress Cards */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        <div className="rounded-2xl bg-[#FBF9F4] border border-[#E7DFCE] p-5">
          <p className="text-xs text-[#252B27]/70">
            {t(UI_COPY.passportPage.zonesProgress, lang)}
          </p>
          <p className="mt-1.5 font-editorial text-2xl sm:text-3xl font-semibold text-[#102B25] tabular-nums">
            {progress.exploredZoneIds.length} / {SAFARI_ZONES.length}
          </p>
          <div className="mt-3 h-1.5 rounded-full bg-[#E7DFCE] overflow-hidden">
            <div
              className="h-full bg-[#173D32] transition-all duration-300"
              style={{width: `${zonePct}%`}}
            />
          </div>
        </div>

        <div className="rounded-2xl bg-[#FBF9F4] border border-[#E7DFCE] p-5">
          <p className="text-xs text-[#252B27]/70">
            {t(UI_COPY.passportPage.speciesProgress, lang)}
          </p>
          <p className="mt-1.5 font-editorial text-2xl sm:text-3xl font-semibold text-[#102B25] tabular-nums">
            {progress.discoveredSpeciesIds.length} / {SPECIES_DATA.length}
          </p>
          <div className="mt-3 h-1.5 rounded-full bg-[#E7DFCE] overflow-hidden">
            <div
              className="h-full bg-[#C6A66B] transition-all duration-300"
              style={{width: `${speciesPct}%`}}
            />
          </div>
        </div>

        <div className="rounded-2xl bg-[#FBF9F4] border border-[#E7DFCE] p-5">
          <p className="text-xs text-[#252B27]/70">
            {t(UI_COPY.passportPage.chaptersProgress, lang)}
          </p>
          <p className="mt-1.5 font-editorial text-2xl sm:text-3xl font-semibold text-[#102B25] tabular-nums">
            {progress.readConservationIds.length} / {CONSERVATION_CHAPTERS.length}
          </p>
          <div className="mt-3 h-1.5 rounded-full bg-[#E7DFCE] overflow-hidden">
            <div
              className="h-full bg-[#819783] transition-all duration-300"
              style={{width: `${chapterPct}%`}}
            />
          </div>
        </div>

        <div className="rounded-2xl bg-[#102B25] text-[#F6F4EC] p-5">
          <p className="text-xs text-[#E7DFCE]/80">
            {t(UI_COPY.passportPage.quizBest, lang)}
          </p>
          <p className="mt-1.5 font-editorial text-2xl sm:text-3xl font-semibold text-[#C6A66B] tabular-nums">
            {progress.completedQuizBestScore !== null && progress.completedQuizTotal !== null
              ? `${progress.completedQuizBestScore} / ${progress.completedQuizTotal}`
              : '—'}
          </p>
          <Link
            to="/quiz"
            className="mt-3 inline-block text-xs text-[#E7DFCE] hover:underline"
          >
            {t(UI_COPY.home.startQuiz, lang)}
          </Link>
        </div>
      </section>

      {/* Earned Field Badges */}
      <section className="space-y-5">
        <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#102B25]">
          {t(UI_COPY.passportPage.badgesTitle, lang)}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {badges.map((badge) => (
            <div
              key={badge.id}
              className={`rounded-2xl p-5 border transition-colors ${
                badge.earned
                  ? 'bg-[#102B25] text-[#F6F4EC] border-[#C6A66B]'
                  : 'bg-[#EFEBE0]/70 text-[#252B27]/75 border-[#E0D6C0]'
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <Award
                  className={`w-6 h-6 shrink-0 ${
                    badge.earned ? 'text-[#C6A66B]' : 'text-[#526254]'
                  }`}
                  aria-hidden="true"
                />
                <span className="text-xs font-medium">
                  {badge.earned
                    ? t(UI_COPY.passportPage.earned, lang)
                    : t(UI_COPY.passportPage.locked, lang)}
                </span>
              </div>
              <h3 className="mt-3 font-editorial text-lg font-semibold">
                {t(badge.title, lang)}
              </h3>
              <p
                className={`mt-1 text-xs leading-relaxed ${
                  badge.earned ? 'text-[#E7DFCE]/85' : 'text-[#252B27]/70'
                }`}
              >
                {t(badge.desc, lang)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Checklists */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pt-6 border-t border-[#E7DFCE]">
        <section>
          <h2 className="font-editorial text-2xl font-semibold text-[#102B25] mb-4">
            {t(UI_COPY.passportPage.checklistZones, lang)}
          </h2>
          <ul className="divide-y divide-[#E7DFCE]">
            {SAFARI_ZONES.map((zone) => {
              const checked = progress.exploredZoneIds.includes(zone.id);
              return (
                <li key={zone.id}>
                  <button
                    type="button"
                    onClick={() => toggleZoneExplored(zone.id)}
                    aria-pressed={checked}
                    className="w-full min-h-[52px] py-3 flex items-center justify-between gap-3 text-left cursor-pointer hover:bg-[#EFEBE0]/50 px-2 rounded-lg transition-colors"
                  >
                    <span className="text-sm sm:text-base font-medium text-[#102B25]">
                      {lang === 'en' ? zone.displayNameEn : zone.displayNameHi}
                    </span>
                    <CheckCircle2
                      className={`w-5 h-5 shrink-0 ${
                        checked ? 'text-[#173D32]' : 'text-[#D0C6B0]'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        </section>

        <section>
          <h2 className="font-editorial text-2xl font-semibold text-[#102B25] mb-4">
            {t(UI_COPY.passportPage.checklistSpecies, lang)}
          </h2>
          <ul className="divide-y divide-[#E7DFCE]">
            {SPECIES_DATA.map((species) => {
              const checked = progress.discoveredSpeciesIds.includes(species.id);
              return (
                <li key={species.id}>
                  <button
                    type="button"
                    onClick={() => toggleSpeciesDiscovered(species.id)}
                    aria-pressed={checked}
                    className="w-full min-h-[52px] py-3 flex items-center justify-between gap-3 text-left cursor-pointer hover:bg-[#EFEBE0]/50 px-2 rounded-lg transition-colors"
                  >
                    <div className="min-w-0">
                      <p className="text-sm sm:text-base font-medium text-[#102B25] truncate">
                        {lang === 'en' ? species.commonNameEn : species.commonNameHi}
                      </p>
                      <p className="text-xs italic text-[#252B27]/60 truncate">
                        {species.scientificName}
                      </p>
                    </div>
                    <CheckCircle2
                      className={`w-5 h-5 shrink-0 ${
                        checked ? 'text-[#173D32]' : 'text-[#D0C6B0]'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      </div>

      {/* Inline Reset Confirmation */}
      <section className="pt-8 border-t border-[#E7DFCE]">
        {!confirmingReset ? (
          <button
            type="button"
            onClick={() => setConfirmingReset(true)}
            className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-lg border border-[#9A3412]/35 text-sm font-medium text-[#9A3412] hover:bg-[#9A3412]/5 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>{t(UI_COPY.passportPage.resetProgress, lang)}</span>
          </button>
        ) : (
          <div className="rounded-xl bg-[#FBF9F4] border border-[#9A3412]/40 p-5 max-w-lg space-y-4">
            <p className="text-sm leading-relaxed text-[#252B27]">
              {t(UI_COPY.passportPage.resetConfirmText, lang)}
            </p>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  resetAllProgress();
                  setConfirmingReset(false);
                }}
                className="min-h-[44px] px-4 py-2 rounded-lg bg-[#9A3412] text-white text-sm font-medium cursor-pointer"
              >
                {t(UI_COPY.common.confirm, lang)}
              </button>
              <button
                type="button"
                onClick={() => setConfirmingReset(false)}
                className="min-h-[44px] px-4 py-2 rounded-lg border border-[#D8CEB6] text-sm text-[#252B27] cursor-pointer"
              >
                {t(UI_COPY.common.cancel, lang)}
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
