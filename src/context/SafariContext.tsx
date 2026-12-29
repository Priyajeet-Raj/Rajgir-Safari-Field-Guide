import React, {createContext, useCallback, useContext, useEffect, useState} from 'react';
import {Language, PassportProgress} from '../types/safari';
import {
  DEFAULT_PROGRESS,
  getHasOnboarded,
  getSavedLanguage,
  loadPassportProgress,
  savePassportProgress,
  setHasOnboarded,
  setSavedLanguage,
} from '../utils/storage';

interface SafariContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  hasOnboarded: boolean;
  completeOnboarding: (selectedLang?: Language) => void;
  reopenOnboarding: () => void;
  progress: PassportProgress;
  progressReady: boolean;
  toggleZoneExplored: (zoneId: string) => void;
  setVisitingZone: (zoneId: string | null) => void;
  toggleSpeciesDiscovered: (speciesId: string) => void;
  toggleConservationRead: (chapterId: string) => void;
  toggleVisitorPledge: (pledgeId: string) => void;
  recordQuizScore: (score: number, total: number) => void;
  resetAllProgress: () => void;
}

const SafariContext = createContext<SafariContextValue | null>(null);

export const SafariProvider: React.FC<{children: React.ReactNode}> = ({children}) => {
  const [lang, setLangState] = useState<Language>(() => getSavedLanguage());
  const [hasOnboarded, setHasOnboardedState] = useState<boolean>(() => getHasOnboarded());
  const [progress, setProgress] = useState<PassportProgress>(DEFAULT_PROGRESS);
  const [progressReady, setProgressReady] = useState(false);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title =
      lang === 'hi'
        ? 'राजगीर सफ़ारी फील्ड गाइड — वन्यजीव मार्गदर्शिका'
        : 'Rajgir Safari Field Guide — Digital Wildlife Companion';
    setSavedLanguage(lang);
  }, [lang]);

  useEffect(() => {
    let active = true;
    loadPassportProgress().then((loaded) => {
      if (active) {
        setProgress(loaded);
        setProgressReady(true);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const persist = useCallback((updater: (prev: PassportProgress) => PassportProgress) => {
    setProgress((prev) => {
      const next = updater(prev);
      void savePassportProgress(next);
      return next;
    });
  }, []);

  const setLang = useCallback((newLang: Language) => {
    setLangState(newLang);
  }, []);

  const toggleLang = useCallback(() => {
    setLangState((prev) => (prev === 'en' ? 'hi' : 'en'));
  }, []);

  const completeOnboarding = useCallback((selectedLang?: Language) => {
    if (selectedLang) setLangState(selectedLang);
    setHasOnboarded(true);
    setHasOnboardedState(true);
  }, []);

  const reopenOnboarding = useCallback(() => {
    setHasOnboarded(false);
    setHasOnboardedState(false);
  }, []);

  const toggleZoneExplored = useCallback(
    (zoneId: string) => {
      persist((prev) => {
        const exists = prev.exploredZoneIds.includes(zoneId);
        return {
          ...prev,
          exploredZoneIds: exists
            ? prev.exploredZoneIds.filter((id) => id !== zoneId)
            : [...prev.exploredZoneIds, zoneId],
        };
      });
    },
    [persist]
  );

  const setVisitingZone = useCallback(
    (zoneId: string | null) => {
      persist((prev) => {
        const explored =
          zoneId && !prev.exploredZoneIds.includes(zoneId)
            ? [...prev.exploredZoneIds, zoneId]
            : prev.exploredZoneIds;
        return {
          ...prev,
          currentVisitingZoneId: zoneId,
          exploredZoneIds: explored,
        };
      });
    },
    [persist]
  );

  const toggleSpeciesDiscovered = useCallback(
    (speciesId: string) => {
      persist((prev) => {
        const exists = prev.discoveredSpeciesIds.includes(speciesId);
        return {
          ...prev,
          discoveredSpeciesIds: exists
            ? prev.discoveredSpeciesIds.filter((id) => id !== speciesId)
            : [...prev.discoveredSpeciesIds, speciesId],
        };
      });
    },
    [persist]
  );

  const toggleConservationRead = useCallback(
    (chapterId: string) => {
      persist((prev) => {
        const exists = prev.readConservationIds.includes(chapterId);
        return {
          ...prev,
          readConservationIds: exists
            ? prev.readConservationIds.filter((id) => id !== chapterId)
            : [...prev.readConservationIds, chapterId],
        };
      });
    },
    [persist]
  );

  const toggleVisitorPledge = useCallback(
    (pledgeId: string) => {
      persist((prev) => {
        const exists = prev.visitorPledges.includes(pledgeId);
        return {
          ...prev,
          visitorPledges: exists
            ? prev.visitorPledges.filter((id) => id !== pledgeId)
            : [...prev.visitorPledges, pledgeId],
        };
      });
    },
    [persist]
  );

  const recordQuizScore = useCallback(
    (score: number, total: number) => {
      persist((prev) => {
        const prevTotal = prev.completedQuizTotal ?? 0;
        const prevRatio =
          prev.completedQuizBestScore !== null && prevTotal > 0
            ? prev.completedQuizBestScore / prevTotal
            : -1;
        const newRatio = total > 0 ? score / total : 0;
        // Prefer larger quizzes so a short topic sub-quiz never erases a full-quiz record
        const shouldReplace =
          total > prevTotal || (total === prevTotal && newRatio >= prevRatio);
        return {
          ...prev,
          completedQuizBestScore: shouldReplace ? score : prev.completedQuizBestScore,
          completedQuizTotal: shouldReplace ? total : prev.completedQuizTotal,
          quizAttempts: prev.quizAttempts + 1,
        };
      });
    },
    [persist]
  );

  const resetAllProgress = useCallback(() => {
    const fresh: PassportProgress = {
      ...DEFAULT_PROGRESS,
      lastUpdated: new Date().toISOString(),
    };
    setProgress(fresh);
    void savePassportProgress(fresh);
  }, []);

  return (
    <SafariContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        hasOnboarded,
        completeOnboarding,
        reopenOnboarding,
        progress,
        progressReady,
        toggleZoneExplored,
        setVisitingZone,
        toggleSpeciesDiscovered,
        toggleConservationRead,
        toggleVisitorPledge,
        recordQuizScore,
        resetAllProgress,
      }}
    >
      {children}
    </SafariContext.Provider>
  );
};

export function useSafari() {
  const ctx = useContext(SafariContext);
  if (!ctx) throw new Error('useSafari must be used within SafariProvider');
  return ctx;
}
