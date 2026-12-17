const paths = {
  move: 'M12 2v20M2 12h20M9 5l3-3 3 3M9 19l3 3 3-3M5 9l-3 3 3 3M19 9l3 3-3 3',
  volume: 'M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8M19 5q7 7 0 14',
  muted: 'M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6',
  minimize: 'M5 12h14',
  code: 'M7 6l-6 6 6 6m10-12 6 6-6 6M14 3l-4 18',
  chart: 'M3 3v18h18M8 16v-5m5 5V5m5 11V8',
  network: 'M5 9a3 3 0 1 1 0 6 3 3 0 1 1 0-6ZM18 2a3 3 0 1 1 0 6 3 3 0 1 1 0-6ZM18 16a3 3 0 1 1 0 6 3 3 0 1 1 0-6ZM8 10.5l7-4M8 13.5l7 4M18 8v8',
  window: 'M2 4h20v16H2zM2 9h20m-13 0v11M5 6.5h.1M8 6.5h.1',
  pin: 'M20 10q0 5-8 12-8-7-8-12a8 8 0 0 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
  send: 'M3 10 21 3l-7 18-3-8-8-3Zm8 3L21 3',
  external: 'M5 19 19 5M5 5h14v14',
  download: 'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
  sun: 'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
  moon: 'M21 13a9 9 0 0 1-10-10 9 9 0 1 0 10 10Z',
  menu: 'M3 7h18M3 17h18',
  close: 'M5 5l14 14M19 5 5 19',
  previous: 'M20 12H4m7-7-7 7 7 7',
  next: 'M4 12h16m-7-7 7 7-7 7',
  play: 'M7 4v16l13-8Z',
  pause: 'M8 5v14M16 5v14',
  chip: 'M5 5h14v14H5zM9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3M19 9h3m-3 6h3',
  cloud: 'M7 18a5 5 0 0 1-.7-9.95A6 6 0 0 1 18 10a4 4 0 1 1 0 8H7Z',
  snow: 'M12 2v20M9 4l3 3 3-3M9 20l3-3 3 3M3.34 7l17.32 10M3.6 10.6l4.1-1.1-1.1-4.1m10.8 13.2-1.1-4.1 4.1-1.1M3.34 17 20.66 7M3.6 13.4l4.1 1.1-1.1 4.1M17.4 5.4l-1.1 4.1 4.1 1.1',
  cap: 'M1.5 9 12 4l10.5 5L12 14ZM6 11.5V17q6 5 12 0v-5.5M22.5 9v7',
  mail: 'M2 5h20v14H2zM2 6l10 7L22 6',
};

export default function Icon({ name, size = 20 }) {
  if (!paths[name]) {
    return (
      <svg aria-hidden="true" width={size} height={size} fill="currentColor">
        <use href={'/icons.svg#' + name} />
      </svg>
    );
  }
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  );
}
