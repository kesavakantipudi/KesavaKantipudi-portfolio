import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';

const videoUrl = 'https://youtu.be/JEAEEe984xU';
const source = import.meta.env.VITE_INTRO_VIDEO_SRC || '/intro.mp4';
const poster = '/portraits/intro.webp';
const positionKey = 'portfolio-video-position';
const bottomRight = { x: 1, y: 1 };
const clamp = value => Math.max(0, Math.min(1, value));

// Pick the closest gap between cards' text without changing the saved position.
function clearTop(preferred, { height, left, right }, top, bottom, blocks) {
  let best;
  function consider(end) {
    if (end - top < height) return;
    const candidate = Math.max(top, Math.min(preferred, end - height));
    if (best === undefined || Math.abs(candidate - preferred) < Math.abs(best - preferred)) {
      best = candidate;
    }
  }
  for (const block of blocks) {
    const rect = block.getBoundingClientRect();
    if (rect.top >= bottom || rect.right < left || rect.left > right) continue;
    consider(rect.top - 8);
    top = Math.max(top, rect.bottom + 8);
  }
  consider(bottom);
  return best;
}

function usePlacement(closed) {
  const [position, setPosition] = useState(bottomRight);
  const drag = useRef(null);
  const dock = useRef(null);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(positionKey));
      if (Number.isFinite(saved?.y)) {
        // Keep the old left/right preference when upgrading to free placement.
        const x = Number.isFinite(saved.x) ? saved.x : Number(!saved.left);
        setPosition({ x: clamp(x), y: clamp(saved.y) });
      }
    } catch { /* The default works without storage. */ }
  }, []);

  useEffect(() => {
    if (closed || drag.current?.moved) return;
    const popup = dock.current;
    const projects = document.getElementById('projects');
    const header = document.querySelector('.site-header');
    const copy = projects.querySelectorAll('.work-intro, .project-copy');
    const descriptions = projects.querySelectorAll('.work-intro p, .project-copy p');
    function adjust() {
      const area = popup.parentElement.getBoundingClientRect();
      const box = popup.getBoundingClientRect();
      const preferred = area.top + (area.height - box.height) * position.y;
      const section = projects.getBoundingClientRect();
      if (preferred + box.height < section.top || preferred > section.bottom) {
        popup.style.removeProperty('--text-offset');
        return;
      }
      const top = header.getBoundingClientRect().bottom + 8;
      // In landscape there may only be room to clear the descriptions.
      const find = blocks => clearTop(preferred, box, top, area.bottom, blocks);
      const y = find(copy) ?? find(descriptions) ?? preferred;
      popup.style.setProperty('--text-offset', (y - preferred) + 'px');
    }
    const observer = new ResizeObserver(() => {
      if (getComputedStyle(popup).getPropertyValue('--avoid-project-text')) {
        window.addEventListener('scroll', adjust, { passive: true });
        adjust();
      } else {
        window.removeEventListener('scroll', adjust);
        popup.style.removeProperty('--text-offset');
      }
    });
    observer.observe(popup);
    observer.observe(popup.parentElement);
    observer.observe(projects);
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', adjust);
    };
  }, [closed, position]);

  function place(next) {
    setPosition(next);
    try { localStorage.setItem(positionKey, JSON.stringify(next)); } catch { /* Session only. */ }
  }

  function move(event) {
    const start = drag.current;
    if (!start || start.id !== event.pointerId) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (!start.moved && Math.hypot(dx, dy) < 5) return;
    start.moved = true;
    dock.current.style.removeProperty('--text-offset');
    const next = {
      x: clamp(start.position.x + dx / start.width),
      y: clamp(start.startY + dy / start.height),
    };
    setPosition(next);
    return next;
  }

  const handle = {
    onPointerDown(event) {
      if (event.button !== 0 || !event.isPrimary) return;
      event.currentTarget.setPointerCapture(event.pointerId);
      const popup = dock.current;
      const area = popup.parentElement;
      const height = Math.max(1, area.clientHeight - popup.offsetHeight);
      drag.current = {
        position, x: event.clientX, y: event.clientY, id: event.pointerId,
        startY: (popup.getBoundingClientRect().top - area.getBoundingClientRect().top) / height,
        width: Math.max(1, area.clientWidth - popup.offsetWidth),
        height,
      };
    },
    onPointerMove: move,
    onPointerUp(event) {
      if (drag.current?.id !== event.pointerId) return;
      const next = move(event);
      if (next) place(next);
      else place({ ...position, x: position.x < .5 ? 1 : 0 });
      drag.current = null;
    },
    onPointerCancel() {
      if (drag.current) setPosition(drag.current.position);
      drag.current = null;
    },
    onClick(event) {
      if (event.detail === 0) place({ ...position, x: position.x < .5 ? 1 : 0 });
    },
    onKeyDown(event) {
      const keys = {
        ArrowLeft: { ...position, x: 0 }, ArrowRight: { ...position, x: 1 },
        ArrowUp: { ...position, y: 0 }, ArrowDown: { ...position, y: 1 },
        Home: bottomRight,
      };
      if (Object.hasOwn(keys, event.key)) {
        event.preventDefault();
        place(keys[event.key]);
      }
    },
  };
  return { dock, position, handle };
}

export default function IntroVideo() {
  const video = useRef(null);
  const preview = useRef(null);
  const [closed, setClosed] = useState(false);
  const { dock, position, handle } = usePlacement(closed);
  const [mini, setMini] = useState(false);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    const media = video.current;
    if (closed || !media) return;
    media.muted = true;
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      // The manual play control remains available if autoplay is blocked.
      media.play().catch(() => {});
    }
    return () => media.pause();
  }, [closed]);

  function play() {
    const media = video.current;
    setMini(false);
    if (media.paused) media.play().catch(() => setPlaying(false));
    else media.pause();
  }

  function toggleMute() {
    const media = video.current;
    media.muted = !media.muted;
    setMuted(media.muted);
    if (!media.muted && media.paused) play();
  }

  function minimize() {
    video.current.pause();
    setMini(true);
    preview.current.focus({ preventScroll: true });
  }

  if (closed) return null;
  const moveTitle = 'Move video. Drag, use arrow keys, or click to switch sides';
  const muteTitle = muted ? 'Unmute introduction' : 'Mute introduction';
  const playTitle = playing ? 'Pause introduction' : 'Play introduction';
  return (
    <div className="video-layer">
      <aside ref={dock} className="video-dock" aria-label="Video introduction"
        data-mini={mini} style={{ '--dock-x': position.x, '--dock-y': position.y }}
        onKeyDown={event => { if (event.key === 'Escape' && !error) minimize(); }}>
        <button className="dock-move" {...handle} aria-label={moveTitle} title={moveTitle}>
          <Icon name="move" size={15} />
        </button>
        <button className="dock-close" aria-label="Dismiss introduction" title="Dismiss introduction"
          onClick={() => setClosed(true)}>
          <Icon name="close" size={16} />
        </button>
        {error ? (
          <a className="video-preview" href={videoUrl} target="_blank" rel="noopener" aria-label="Watch introduction on YouTube">
            <img src={poster} alt="" />
            <span><Icon name="youtube" /></span>
          </a>
        ) : (
          <button className="video-preview" aria-label={playTitle} ref={preview} onClick={play}>
            <video ref={video} src={source} poster={poster} playsInline muted={muted} preload="none"
              aria-hidden="true" onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)}
              onEnded={() => setPlaying(false)} onError={() => setError(true)} />
            {!playing && <span><Icon name="play" size={18} /></span>}
          </button>
        )}
        {!mini && !error && (
          <div className="video-tools">
            <a href={videoUrl} target="_blank" rel="noopener" aria-label="Watch My Intro Video on YouTube" title="Watch on YouTube">
              <Icon name="youtube" size={21} />
            </a>
            <button className="video-pulse" data-active={playing && !muted}
              aria-label={playTitle} title={playTitle} onClick={play}>
              <Icon name={playing ? 'pause' : 'play'} size={14} />
              {[6, 12, 18, 9, 14, 7, 11].map((height, i) => (
                <span key={height} style={{ height, animationDelay: -i * .23 + 's' }} />
              ))}
            </button>
            <button onClick={toggleMute} aria-label={muteTitle} title={muteTitle}>
              <Icon name={muted ? 'muted' : 'volume'} size={19} />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
