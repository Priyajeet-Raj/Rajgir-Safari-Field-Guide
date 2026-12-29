import React, {useMemo, useState} from 'react';
import {CheckCircle2, RotateCcw, XCircle, ArrowRight} from 'lucide-react';
import {useSafari} from '../context/SafariContext';
import {UI_COPY, t} from '../i18n/translations';
import {QUIZ_QUESTIONS} from '../data/quiz';
import {Link} from 'react-router-dom';

type TopicFilter = 'all' | 'species' | 'habitat' | 'conservation';

export const QuizPage: React.FC = () => {
  const {lang, progress, recordQuizScore} = useSafari();
  const [topic, setTopic] = useState<TopicFilter>('all');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const questions = useMemo(() => {
    if (topic === 'all') return QUIZ_QUESTIONS;
    return QUIZ_QUESTIONS.filter((q) => q.topic === topic);
  }, [topic]);

  const currentQ = questions[currentIndex];

  const handleTopicChange = (nextTopic: TopicFilter) => {
    setTopic(nextTopic);
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setFinished(false);
  };

  const handleSelectOption = (idx: number) => {
    if (selectedOption !== null || !currentQ) return;
    setSelectedOption(idx);
    if (idx === currentQ.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setFinished(true);
      recordQuizScore(score, questions.length);
    }
  };

  const handleReplay = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setFinished(false);
  };

  const topics: Array<{key: TopicFilter; label: string}> = [
    {key: 'all', label: t(UI_COPY.quizPage.allTopics, lang)},
    {key: 'species', label: t(UI_COPY.quizPage.speciesTopic, lang)},
    {key: 'habitat', label: t(UI_COPY.quizPage.habitatTopic, lang)},
    {key: 'conservation', label: t(UI_COPY.quizPage.conservationTopic, lang)},
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
      <header>
        <p className="text-xs sm:text-sm font-medium tracking-wide text-[#173D32]">
          {t(UI_COPY.quizPage.eyebrow, lang)}
        </p>
        <h1 className="mt-2 font-editorial text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#102B25]">
          {t(UI_COPY.quizPage.title, lang)}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#252B27]/80">
          {t(UI_COPY.quizPage.subtitle, lang)}
        </p>
      </header>

      {/* Topic Selector */}
      <div
        className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#EAE3D2] overflow-x-auto no-scrollbar max-w-full"
        role="group"
        aria-label={lang === 'en' ? 'Quiz topic filter' : 'प्रश्नोत्तरी विषय चुनें'}
      >
        {topics.map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => handleTopicChange(item.key)}
            className={`min-h-[40px] px-4 py-1.5 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              topic === item.key
                ? 'bg-[#102B25] text-[#F6F4EC]'
                : 'text-[#252B27]/80 hover:text-[#102B25]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {finished ? (
        <section className="rounded-2xl bg-[#102B25] text-[#F6F4EC] p-7 sm:p-10 text-center space-y-6 animate-safari-in">
          <p className="text-xs sm:text-sm font-medium text-[#C6A66B]">
            {t(UI_COPY.quizPage.finishedTitle, lang)}
          </p>
          <p className="font-editorial text-5xl sm:text-6xl font-semibold tabular-nums">
            {score} / {questions.length}
          </p>
          <p className="text-sm sm:text-base text-[#E7DFCE]/90 max-w-md mx-auto leading-relaxed">
            {score === questions.length
              ? lang === 'en'
                ? 'Outstanding wildlife knowledge! Your score has been logged in your Digital Safari Passport.'
                : 'अद्भुत वन्यजीव ज्ञान! आपका स्कोर आपके डिजिटल सफ़ारी पासपोर्ट में सहेजा गया है।'
              : score >= Math.ceil(questions.length * 0.65)
              ? lang === 'en'
                ? 'Great work exploring the Rajgir ecosystem. Play again anytime to sharpen your field eye.'
                : 'राजगीर के पारिस्थितिकी तंत्र को समझने में बेहतरीन प्रयास! कभी भी फिर से खेलें।'
              : lang === 'en'
              ? 'Every safari is a chance to learn more. Browse the species profiles and try again!'
              : 'हर सफ़ारी कुछ नया सीखने का अवसर है। प्रजाति विवरण पढ़ें और फिर से प्रयास करें!'}
          </p>

          {progress.completedQuizBestScore !== null && progress.completedQuizTotal !== null && (
            <p className="text-xs text-[#E7DFCE]/75 tabular-nums">
              {t(UI_COPY.quizPage.bestScore, lang)}: {progress.completedQuizBestScore}/
              {progress.completedQuizTotal}
            </p>
          )}

          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleReplay}
              className="inline-flex items-center gap-2 min-h-[48px] px-6 py-2.5 rounded-xl bg-[#C6A66B] text-[#102B25] text-sm font-semibold hover:bg-[#d3b67f] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>{t(UI_COPY.quizPage.replay, lang)}</span>
            </button>
            <Link
              to="/passport"
              className="inline-flex items-center gap-2 min-h-[48px] px-6 py-2.5 rounded-xl border border-[#F6F4EC]/30 text-[#F6F4EC] text-sm font-medium hover:bg-[#F6F4EC]/10 transition-colors"
            >
              <span>{t(UI_COPY.home.openPassport, lang)}</span>
            </Link>
          </div>
        </section>
      ) : currentQ ? (
        <section className="rounded-2xl bg-[#FBF9F4] border border-[#E7DFCE] p-6 sm:p-8 space-y-6">
          {/* Progress header */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs sm:text-sm text-[#252B27]/70 tabular-nums">
              <span>
                {t(UI_COPY.quizPage.questionOf, lang)} {currentIndex + 1} / {questions.length}
              </span>
              <span className="font-medium text-[#102B25]">
                {t(UI_COPY.quizPage.score, lang)}: {score}
              </span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-[#E7DFCE] overflow-hidden">
              <div
                className="h-full bg-[#173D32] transition-all duration-300"
                style={{width: `${((currentIndex + 1) / questions.length) * 100}%`}}
              />
            </div>
          </div>

          <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#102B25] leading-snug">
            {t(currentQ.question, lang)}
          </h2>

          {/* Options */}
          <div className="space-y-3">
            {currentQ.options.map((opt, idx) => {
              const isChosen = selectedOption === idx;
              const isRight = idx === currentQ.correctIndex;
              const answered = selectedOption !== null;

              let btnClasses =
                'bg-[#F6F4EC] border-[#D8CEB6] text-[#252B27] hover:border-[#102B25]';
              if (answered) {
                if (isRight) {
                  btnClasses = 'bg-[#173D32]/12 border-[#173D32] text-[#102B25] font-medium';
                } else if (isChosen && !isRight) {
                  btnClasses = 'bg-[#9A3412]/10 border-[#9A3412] text-[#7C2D12]';
                } else {
                  btnClasses = 'bg-[#F6F4EC]/50 border-[#E7DFCE] text-[#252B27]/55';
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelectOption(idx)}
                  disabled={answered}
                  className={`w-full min-h-[54px] px-4 py-3.5 rounded-xl border text-left text-sm sm:text-base flex items-center justify-between gap-3 transition-colors ${
                    answered ? 'cursor-default' : 'cursor-pointer'
                  } ${btnClasses}`}
                >
                  <span>{t(opt, lang)}</span>
                  {answered && isRight && (
                    <CheckCircle2 className="w-5 h-5 text-[#173D32] shrink-0" aria-hidden="true" />
                  )}
                  {answered && isChosen && !isRight && (
                    <XCircle className="w-5 h-5 text-[#9A3412] shrink-0" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Immediate Feedback & Explanation */}
          {selectedOption !== null && (
            <div
              role="status"
              aria-live="polite"
              className="rounded-xl bg-[#EFEBE0] border border-[#E0D6C0] p-5 space-y-2 animate-safari-in"
            >
              <p
                className={`text-sm font-semibold ${
                  selectedOption === currentQ.correctIndex
                    ? 'text-[#173D32]'
                    : 'text-[#9A3412]'
                }`}
              >
                {selectedOption === currentQ.correctIndex
                  ? t(UI_COPY.quizPage.correctFeedback, lang)
                  : t(UI_COPY.quizPage.incorrectFeedback, lang)}
              </p>
              <p className="text-sm leading-relaxed text-[#252B27]/85">
                {t(currentQ.explanation, lang)}
              </p>
              <p className="text-xs text-[#252B27]/60">
                {lang === 'en' ? 'Reference' : 'संदर्भ'}: {currentQ.sourceLabel}
              </p>
              <div className="pt-3">
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 rounded-xl bg-[#102B25] text-[#F6F4EC] text-sm font-semibold hover:bg-[#173D32] transition-colors cursor-pointer"
                >
                  <span>
                    {currentIndex + 1 < questions.length
                      ? t(UI_COPY.quizPage.nextQuestion, lang)
                      : t(UI_COPY.quizPage.viewResults, lang)}
                  </span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </section>
      ) : null}
    </div>
  );
};
