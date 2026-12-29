import {useEffect} from 'react';
import {BrowserRouter, Route, Routes, useLocation} from 'react-router-dom';
import {registerSW} from 'virtual:pwa-register';
import {SafariProvider, useSafari} from './context/SafariContext';
import {ErrorBoundary} from './components/ErrorBoundary';
import {Layout} from './components/Layout';
import {WelcomeScreen} from './pages/WelcomeScreen';
import {HomePage} from './pages/HomePage';
import {ZonesPage} from './pages/ZonesPage';
import {ZoneDetailPage} from './pages/ZoneDetailPage';
import {WildlifePage} from './pages/WildlifePage';
import {SpeciesProfilePage} from './pages/SpeciesProfilePage';
import {ConservationPage} from './pages/ConservationPage';
import {QuizPage} from './pages/QuizPage';
import {PassportPage} from './pages/PassportPage';
import {AboutPage} from './pages/AboutPage';

function ScrollToTop() {
  const {pathname} = useLocation();
  useEffect(() => {
    window.scrollTo({top: 0, behavior: 'auto'});
  }, [pathname]);
  return null;
}

function AppShell() {
  const {hasOnboarded} = useSafari();

  if (!hasOnboarded) {
    return <WelcomeScreen />;
  }

  return (
    <Layout>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/zones" element={<ZonesPage />} />
        <Route path="/zones/:zoneId" element={<ZoneDetailPage />} />
        <Route path="/wildlife" element={<WildlifePage />} />
        <Route path="/wildlife/:speciesId" element={<SpeciesProfilePage />} />
        <Route path="/conservation" element={<ConservationPage />} />
        <Route path="/quiz" element={<QuizPage />} />
        <Route path="/passport" element={<PassportPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </Layout>
  );
}

export default function App() {
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      registerSW({
        immediate: true,
        onOfflineReady() {
          // Offline precache complete
        },
      });
    }
  }, []);

  return (
    <ErrorBoundary>
      <BrowserRouter>
        <SafariProvider>
          <AppShell />
        </SafariProvider>
      </BrowserRouter>
    </ErrorBoundary>
  );
}
