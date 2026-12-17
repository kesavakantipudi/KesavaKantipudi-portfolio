import Navigation from './components/Navigation';
import Hero from './components/Hero';
import { About, Skills, Projects } from './components/PortfolioSections';
import Contact from './components/Contact';
import { socialLinks } from './portfolio';
import Icon from './components/Icon';
import IntroVideo from './components/IntroVideo';

export default function App({ resumeUrl }) {
  return (
    <>
      <div className="portfolio">
        <Navigation resumeUrl={resumeUrl} />
        <main>
          <Hero resumeUrl={resumeUrl} socialLinks={socialLinks} />
          <About />
          <Skills />
          <Projects />
          <Contact />
        </main>
        <footer className="page-width site-footer">
          <p>© {new Date().getFullYear()} Kesava Kantipudi</p>
          <a href="#home">Back to top <Icon name="arrow-up" size={14} /></a>
        </footer>
      </div>
      <IntroVideo />
    </>
  );
}
