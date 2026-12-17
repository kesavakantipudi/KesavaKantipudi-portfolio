import { useRef } from 'react';
import Icon from './Icon';
import PhotoGallery from './PhotoGallery';

const credentials = [
  ['chip', 'B.Tech', 'AI & ML Engineering'],
  ['cloud', 'AWS', 'Certified AI Practitioner'],
  ['snow', 'SnowPro', 'Associate — Platform'],
  ['cap', 'Graduation', '2027'],
];

function Atmosphere() {
  return (
    <div className="atmosphere" aria-hidden="true">
      <svg viewBox="0 0 1440 720" preserveAspectRatio="xMidYMid slice" fill="none">
        <g stroke="currentColor" strokeWidth=".8" opacity=".45">
          <path d="M464 0 602 91 704 68 744 173 624 241 602 91 744 173 708 347 624 241 520 295 708 347 650 423 776 504 708 347M624 241 650 423M704 68 801 0" />
          <path d="M0 453 60 544 0 635M60 544 132 720M426 720 565 597 701 628 776 504 565 597 632 720M701 628 806 720M1330 0 1398 100 1440 157M1398 100 1340 224 1440 264" />
        </g>
        {[[602,91],[704,68],[744,173],[624,241],[708,347],[650,423],[60,544],[565,597],[701,628],[1398,100]].map(([x,y]) => (
          <circle key={x} cx={x} cy={y} r="2.3" fill="currentColor" />
        ))}
      </svg>
    </div>
  );
}

function Credentials() {
  return (
    <ul className="credentials" aria-label="Professional credentials">
      {credentials.map(([icon, label, value]) => (
        <li key={label}>
          <Icon name={icon} size={29} />
          <div><span className="tech-label">{label}</span> {value}</div>
        </li>
      ))}
    </ul>
  );
}

export default function Hero({ resumeUrl, socialLinks }) {
  const panel = useRef(null);
  const frame = useRef(null);
  const profiles = ['GitHub', 'LinkedIn'].map(name => socialLinks.find(link => link.label === name));

  function light(event) {
    if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      if (!panel.current) return;
      const { left, top, width, height } = panel.current.getBoundingClientRect();
      const x = (event.clientX - left) / width;
      const y = (event.clientY - top) / height;
      const style = panel.current.style;
      style.setProperty('--light-x', x * 100 + '%');
      style.setProperty('--light-y', y * 100 + '%');
      style.setProperty('--photo-x', (x - 0.5) * 10 + 'px');
      style.setProperty('--photo-y', (y - 0.5) * 8 + 'px');
    });
  }

  return (
    <section id="home" tabIndex={-1} aria-labelledby="intro-title" ref={panel}
      onPointerMove={light} onPointerLeave={() => {
        cancelAnimationFrame(frame.current);
        panel.current.removeAttribute('style');
      }}>
      <Atmosphere />
      <div className="page-width">
        <div className="intro-layout">
          <div className="intro-copy">
            <p className="tech-label intro-label">AI Engineer / Intelligent Systems Builder</p>
            <h1 id="intro-title">Kesava <br />Kantipudi<span>.</span></h1>
            <h2>AI / ML Engineer</h2>
            <p className="intro-summary">I build AI agents, retrieval systems and scalable backends that turn complex ideas into real-world software.</p>
            <div className="intro-actions">
              <a href="#projects" className="intro-button primary">
                Explore My Work <Icon name="external" size={18} />
              </a>
              <a href={resumeUrl} download="Kesava-Kantipudi-Resume.pdf" className="intro-button">
                Download Resume <Icon name="download" size={18} />
              </a>
            </div>
            <div className="intro-socials">
              {profiles.map(({ label, url, icon }) => (
                <a key={label} href={url} target="_blank" rel="noreferrer">
                  <Icon name={icon} size={18} />{label}<Icon name="external" size={13} />
                </a>
              ))}
              <a href="mailto:kantipudikesavasaiveerendra@gmail.com">
                <Icon name="mail" size={18} />Email<Icon name="external" size={13} />
              </a>
            </div>
          </div>
          <PhotoGallery />
        </div>
        <Credentials />
      </div>
    </section>
  );
}
