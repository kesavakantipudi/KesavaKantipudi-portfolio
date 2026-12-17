import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';

const photos = [
  { id: 'blazer', caption: 'Professional portrait', alt: 'Kesava wearing a navy blazer in a hallway', focus: '0%', thumb: '12%' },
  { id: 'stage', caption: 'On stage', alt: 'Kesava presenting with a microphone in front of a slide', thumb: '48%' },
  { id: 'laptop', caption: 'At the workstation', alt: 'Kesava working on a laptop between monitors', thumb: '40%' },
  { id: 'technical-hub', caption: 'Technical Hub', alt: 'Kesava in his Technical Hub uniform', focus: '0%', thumb: '12%', width: 1080 },
  { id: 'casual', caption: 'Off duty', alt: 'Kesava in an orange shirt', focus: '0%', thumb: '14%' },
];

const number = index => String(index + 1).padStart(2, '0');

export default function PhotoGallery() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(true);
  const [inView, setInView] = useState(false);
  const [visited, setVisited] = useState([0]);
  const gallery = useRef(null);
  const touch = useRef(null);

  // Reuse each thumbnail until the user requests that slide. Keep previous
  // images at full resolution so they stay sharp through the crossfade.
  function show(next) {
    const target = (next + photos.length) % photos.length;
    setVisited(previous => previous.includes(target) ? previous : [...previous, target]);
    setIndex(target);
  }

  useEffect(() => {
    const update = () => setVisible(!document.hidden);
    update();
    const observer = new IntersectionObserver(([entry]) => setInView(entry.intersectionRatio >= 0.45), { threshold: 0.45 });
    observer.observe(gallery.current);
    document.addEventListener('visibilitychange', update);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', update);
    };
  }, []);

  useEffect(() => {
    if (!playing || !inView || !visible) return;
    const timer = setTimeout(() => show(index + 1), 6000);
    return () => clearTimeout(timer);
  }, [playing, inView, visible, index]);

  function select(next) {
    setPlaying(false);
    show(next);
  }

  function onKey(event) {
    const keys = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: photos.length - 1 };
    if (!Object.hasOwn(keys, event.key) || event.altKey || event.ctrlKey || event.metaKey) return;
    event.preventDefault();
    select(keys[event.key]);
    if (event.target.closest('.photo-strip')) {
      const buttons = gallery.current.querySelectorAll('.photo-strip button');
      buttons[(keys[event.key] + photos.length) % photos.length].focus();
    }
  }

  function onTouchEnd(event) {
    if (!touch.current) return;
    const dx = event.changedTouches[0].clientX - touch.current.clientX;
    const dy = event.changedTouches[0].clientY - touch.current.clientY;
    touch.current = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.4) select(index - Math.sign(dx));
  }

  return (
    <section ref={gallery} className="gallery" aria-label="Personal journey" aria-roledescription="carousel"
      onKeyDown={onKey}>
      <div className="gallery-header">
        <span className="tech-label">Personal journey</span>
        <span className="photo-count" aria-hidden="true">{number(index)} <span>/ {number(photos.length - 1)}</span></span>
        <button className="icon-button play-button" aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}
          onClick={() => setPlaying(!playing)}>
          <Icon name={playing ? 'pause' : 'play'} size={16} />
        </button>
      </div>
      <div className="photo-stage" onPointerEnter={() => setPlaying(false)} onFocus={() => setPlaying(false)}
        onTouchStart={event => {
          setPlaying(false);
          touch.current = event.touches.length === 1 ? event.touches[0] : null;
        }}
        onTouchCancel={() => { touch.current = null; }} onTouchEnd={onTouchEnd}>
        <div className="photo-layers">
          {photos.map(({ id, alt, width = 1200, focus = '50%' }, i) => (
            <img key={id} alt={alt} aria-hidden={index !== i} draggable="false"
              src={`/portraits/${id}-224.webp`}
              srcSet={visited.includes(i)
                ? `/portraits/${id}-640.webp 640w, ${i === 0 ? '/portraits/blazer-800.webp 800w, ' : ''}/portraits/${id}-${width}.webp ${width}w`
                : undefined}
              sizes="(max-width: 800px) min(88vw, 576px), min(41vw, 580px)"
              fetchpriority={i === 0 ? 'high' : 'auto'}
              style={{ objectPosition: '50% ' + focus }} />
          ))}
        </div>
        <div className="photo-controls">
          <p aria-live={playing ? 'off' : 'polite'} aria-atomic="true">
            <span className="sr-only">{index + 1} of {photos.length}. </span>
            {photos[index].caption}
          </p>
          <button className="icon-button" aria-label="Previous photograph" onClick={() => select(index - 1)}>
            <Icon name="previous" />
          </button>
          <button className="icon-button" aria-label="Next photograph" onClick={() => select(index + 1)}>
            <Icon name="next" />
          </button>
        </div>
      </div>
      <div className="photo-strip" onPointerEnter={() => setPlaying(false)} onFocus={() => setPlaying(false)}>
        {photos.map(({ id, caption, thumb }, i) => (
          <button key={id} aria-label={`${number(i)} — Show photograph: ${caption}`}
            aria-pressed={index === i} onClick={() => select(i)}>
            <img src={`/portraits/${id}-224.webp`} alt="" style={{ objectPosition: '50% ' + thumb }} />
            <span>{number(i)}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
