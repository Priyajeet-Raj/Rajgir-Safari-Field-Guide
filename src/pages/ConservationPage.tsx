import React from 'react';
import {CheckCircle2, ChevronDown, ChevronUp} from 'lucide-react';
import {useSafari} from '../context/SafariContext';
import {UI_COPY, t} from '../i18n/translations';
import {CONSERVATION_CHAPTERS, VISITOR_PLEDGES} from '../data/conservation';

export const ConservationPage: React.FC = () => {
  const {lang, progress, toggleConservationRead, toggleVisitorPledge} = useSafari();
  const [openChapterId, setOpenChapterId] = React.useState<string>('biodiversity');

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12">
      <header className="max-w-2xl">
        <p className="text-xs sm:text-sm font-medium tracking-wide text-[#173D32]">
          {t(UI_COPY.conservationPage.eyebrow, lang)}
        </p>
        <h1 className="mt-2 font-editorial text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#102B25]">
          {t(UI_COPY.conservationPage.title, lang)}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#252B27]/80">
          {t(UI_COPY.conservationPage.subtitle, lang)}
        </p>
        <p className="mt-4 text-xs sm:text-sm text-[#173D32] font-medium tabular-nums">
          {progress.readConservationIds.length} / {CONSERVATION_CHAPTERS.length}{' '}
          {lang === 'en' ? 'chapters completed' : 'अध्याय पढ़े गए'}
        </p>
      </header>

      {/* Editorial Chapter Accordion */}
      <div className="divide-y divide-[#E7DFCE] border-y border-[#E7DFCE]">
        {CONSERVATION_CHAPTERS.map((chapter) => {
          const isOpen = openChapterId === chapter.id;
          const isRead = progress.readConservationIds.includes(chapter.id);

          return (
            <section key={chapter.id} className="py-2">
              <button
                type="button"
                onClick={() => setOpenChapterId(isOpen ? '' : chapter.id)}
                aria-expanded={isOpen}
                className="w-full py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
              >
                <div className="flex items-baseline gap-4 min-w-0">
                  <span className="font-editorial text-lg text-[#7A5B25] font-semibold tabular-nums shrink-0">
                    {chapter.number}
                  </span>
                  <div className="min-w-0">
                    <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#102B25]">
                      {t(chapter.title, lang)}
                    </h2>
                    <p className="mt-1 text-sm text-[#252B27]/75 leading-relaxed">
                      {t(chapter.summary, lang)}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  {isRead && (
                    <CheckCircle2 className="w-5 h-5 text-[#173D32]" aria-label={t(UI_COPY.conservationPage.readComplete, lang)} />
                  )}
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-[#102B25]" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-[#252B27]/60" aria-hidden="true" />
                  )}
                </div>
              </button>

              {isOpen && (
                <div className="pl-0 sm:pl-10 pb-6 pt-2 space-y-5 animate-safari-in">
                  <div className="space-y-3 max-w-prose">
                    {chapter.body.map((para, i) => (
                      <p key={i} className="text-sm sm:text-base leading-relaxed text-[#252B27]/88">
                        {t(para, lang)}
                      </p>
                    ))}
                  </div>

                  <div className="rounded-xl bg-[#EFEBE0] border border-[#E0D6C0] p-5 max-w-prose">
                    <h3 className="font-editorial text-lg font-semibold text-[#102B25]">
                      {t(chapter.exampleTitle, lang)}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#252B27]/85">
                      {t(chapter.exampleText, lang)}
                    </p>
                  </div>

                  <p className="font-editorial italic text-base sm:text-lg text-[#173D32] max-w-prose">
                    “{t(chapter.keyTakeaway, lang)}”
                  </p>

                  <button
                    type="button"
                    onClick={() => toggleConservationRead(chapter.id)}
                    aria-pressed={isRead}
                    className={`inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                      isRead
                        ? 'bg-[#173D32] text-[#F6F4EC]'
                        : 'border border-[#102B25]/25 text-[#102B25] hover:bg-[#E7DFCE]/70'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {isRead
                        ? t(UI_COPY.conservationPage.readComplete, lang)
                        : t(UI_COPY.conservationPage.markRead, lang)}
                    </span>
                  </button>
                </div>
              )}
            </section>
          );
        })}
      </div>

      {/* Interactive Visitor Pledge Checklist */}
      <section className="rounded-2xl bg-[#102B25] text-[#F6F4EC] p-6 sm:p-9 space-y-5">
        <div>
          <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#F6F4EC]">
            {t(UI_COPY.conservationPage.pledgeTitle, lang)}
          </h2>
          <p className="mt-2 text-sm text-[#E7DFCE]/85">
            {lang === 'en'
              ? 'Saved privately on this device. Tap the commitments you want to carry home.'
              : 'यह केवल आपके डिवाइस पर सुरक्षित रहेगा। जिन संकल्पों को आप अपनाना चाहते हैं उन्हें चुनें।'}
          </p>
        </div>

        <ul className="space-y-3">
          {VISITOR_PLEDGES.map((pledge) => {
            const checked = progress.visitorPledges.includes(pledge.id);
            return (
              <li key={pledge.id}>
                <button
                  type="button"
                  onClick={() => toggleVisitorPledge(pledge.id)}
                  aria-pressed={checked}
                  className={`w-full min-h-[52px] px-4 py-3 rounded-xl border text-left flex items-start gap-3 transition-colors cursor-pointer ${
                    checked
                      ? 'bg-[#173D32] border-[#C6A66B] text-[#F6F4EC]'
                      : 'bg-[#102B25]/50 border-[#F6F4EC]/20 text-[#E7DFCE] hover:border-[#C6A66B]/60'
                  }`}
                >
                  <CheckCircle2
                    className={`w-5 h-5 mt-0.5 shrink-0 ${
                      checked ? 'text-[#C6A66B]' : 'text-[#F6F4EC]/35'
                    }`}
                    aria-hidden="true"
                  />
                  <span className="text-sm sm:text-base leading-relaxed">
                    {t(pledge, lang)}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
};
