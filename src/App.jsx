import { useCallback, useState } from 'react';
import LoadingScreen, { INTRO_KEY } from './components/LoadingScreen.jsx';
import SiteHeader from './components/SiteHeader.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Gallery from './components/Gallery.jsx';
import FeaturedMenu from './components/FeaturedMenu.jsx';
import FullMenu from './components/FullMenu.jsx';
import VisitUs from './components/VisitUs.jsx';
import SiteFooter from './components/SiteFooter.jsx';
import AmbientSound from './components/AmbientSound.jsx';
import CustomCursor from './components/CustomCursor.jsx';

const hasSeenIntro = () => {
  try {
    return sessionStorage.getItem(INTRO_KEY) === '1';
  } catch {
    return false;
  }
};

export default function App() {
  const [ready, setReady] = useState(hasSeenIntro);

  const finishIntro = useCallback(() => {
    try {
      sessionStorage.setItem(INTRO_KEY, '1');
    } catch {
      // The intro still completes when storage is unavailable.
    }
    setReady(true);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <>
      {!ready && <LoadingScreen onDone={finishIntro} />}

      <div
        className={`site-shell${ready ? ' is-ready' : ''}`}
        aria-hidden={!ready}
        style={{ pointerEvents: ready ? undefined : 'none' }}
      >
        <SiteHeader />
        <main>
          <Hero />
          <About />
          <Gallery />
          <FeaturedMenu />
          <FullMenu />
          <VisitUs />
        </main>
        <SiteFooter />
        <AmbientSound />
        <CustomCursor />
      </div>
    </>
  );
}
