import { useEffect, useState } from 'react';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { AboutSection } from './components/sections/AboutSection';
import { AppDownloadSection } from './components/sections/AppDownloadSection';
import { ContactSection } from './components/sections/ContactSection';
import { DeviceSection } from './components/sections/DeviceSection';
import { FaqSection } from './components/sections/FaqSection';
import { FeaturesSection } from './components/sections/FeaturesSection';
import { HeroSection } from './components/sections/HeroSection';
import { PilotSection } from './components/sections/PilotSection';
import { ErrorBoundary } from './components/ui/ErrorBoundary';
import { SnoresisLoading } from './components/ui/SnoresisLoading';
import { LegalProvider } from './context/LegalProvider';
import { ToastProvider } from './context/ToastProvider';
import { useHashScroll } from './lib/useHashScroll';

// index.html'deki statik yükleyiciyi devralır; yazı tipleri hazır olunca yumuşakça kaybolur
const BootScreen = () => {
  const [phase, setPhase] = useState<'shown' | 'leaving' | 'gone'>('shown');
  useEffect(() => {
    let timer = 0;
    let cancelled = false;
    document.fonts.ready.then(() => {
      if (cancelled) return;
      setPhase('leaving');
      timer = window.setTimeout(() => setPhase('gone'), 300);
    });
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, []);
  if (phase === 'gone') return null;
  return <SnoresisLoading variant="screen" leaving={phase === 'leaving'} />;
};

const App = () => {
  // Uygulamadan gelen /#iletisim gibi derin bağlantılar doğrudan bölümü açar.
  useHashScroll();
  return (
    <ErrorBoundary>
      <ToastProvider>
        <LegalProvider>
          <Navbar />
          <main>
            <HeroSection />
            <AboutSection />
            <DeviceSection />
            <FeaturesSection />
            <AppDownloadSection />
            <PilotSection />
            <FaqSection />
            <ContactSection />
          </main>
          <Footer />
        </LegalProvider>
        <BootScreen />
      </ToastProvider>
    </ErrorBoundary>
  );
};

export default App;
