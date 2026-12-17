import { memo } from 'react';

const repeat = (count, draw) => Array.from({ length: count }, (_, i) => draw(i));

function Gradients() {
  return (
    <g transform="translate(178 80) scale(.86) rotate(-14)">
      {repeat(22, i => (
        <ellipse key={i} cx={2 * i} cy={i / 2} rx={12 + i * 7} ry={5 + i * 3.1}
          opacity={1 - i * 0.035} transform={`rotate(${i - 12})`} />
      ))}
      <path d="M-87 23 0 0 84-48m-12 0h12l-5 11" stroke="#efffe6" strokeWidth="1.6" />
      <circle cx="-87" cy="23" r="3" fill="#efffe6" />
      <circle r="5" fill="currentColor" />
    </g>
  );
}

function Audio() {
  return repeat(89, i => {
    const x = 24 + i * 4;
    const envelope = Math.sin(i * Math.PI / 88) ** 2;
    const height = 2 + envelope * (12 + 49 * Math.abs(Math.sin(i * .18) * Math.cos(i * .61)));
    return <path key={i} d={`M${x} ${80 - height}v${height * 2}`} strokeWidth="2.1" opacity={.35 + envelope * .65} />;
  });
}

function Connections() {
  const layers = [[48, 80, 112], [27, 62, 98, 133], [44, 80, 116], [80]];
  return layers.map((points, i) => (
    <g key={i} transform={`translate(${85 + i * 80} 0)`}>
      {points.map(y => (
        <g key={y}>
          {layers[i + 1]?.map(end => (
            <path key={end} d={`M0 ${y} 80 ${end}`} opacity={y === 80 && end === 80 ? 1 : .38} />
          ))}
          <circle cy={y} r={i === 3 ? 9 : 5} fill={y === 80 ? 'currentColor' : '#112532'} />
        </g>
      ))}
    </g>
  ));
}

function Layers() {
  return repeat(4, i => (
    <g key={i} transform={`translate(200 ${111 - i * 21})`} opacity={.4 + .2 * i}>
      <path d="M-96 0 0-35 96 0 0 35Z" fill="#102932" />
      {repeat(6, j => <path key={j} d={`M${-65 + j * 11} ${j * -4}l64 23`} opacity=".75" />)}
      <circle cx="96" r="3" fill="#dcffbd" />
      <circle cx="-96" r="3" fill="#dcffbd" />
    </g>
  ));
}

function Signals() {
  return repeat(21, i => (
    <path key={i} opacity={.32 + .03 * i}
      d={`M-5 ${105 - i * 2} C90 ${-55 + i * 6} 110 ${225 - i * 7} 200 80 S300 ${25 + i * 9} 405 ${74 - i * 2}`} />
  ));
}

function Latent() {
  return (
    <g transform="translate(200 80) scale(.88) rotate(-15)">
      {repeat(50, i => {
        const angle = i * Math.PI / 25;
        return <ellipse key={i} cx={Math.cos(angle) * 87} cy={Math.sin(angle * 2) * 29}
          rx="20" ry="32" opacity={.58 + .38 * Math.sin(angle)} transform={`rotate(${Math.sin(angle) * 18})`} />;
      })}
    </g>
  );
}

function Satellite() {
  return (
    <g transform="translate(200 79)">
      {[-85, 85].map((x, i) => (
        <g key={x} transform={`translate(${x} 0)`}>
          <rect x="-52" y="-47" width="104" height="94" rx="7" fill="#102932" />
          <path d="M-26 -47v94M0 -47v94M26 -47v94M-52 -16h104M-52 16h104" opacity=".23" />
          <path d={i === 0 ? 'M-51 23 -18 3 3 11 23-16 51-26' : 'M-51 23 -18 3 3 11 16-27 51-37'} strokeWidth="2" />
          {i === 1 && <rect x="0" y="-42" width="47" height="58" rx="3" strokeDasharray="4 5" opacity=".7" />}
        </g>
      ))}
      <path d="M-18 0h36m-7-7 7 7-7 7" strokeWidth="1.5" />
    </g>
  );
}

const illustrations = { satellite: Satellite, gradients: Gradients, audio: Audio, connections: Connections, layers: Layers, signals: Signals, latent: Latent };

export default memo(function ProjectArt({ type, number }) {
  const Illustration = illustrations[type];
  return (
    <div className="project-art" aria-hidden="true">
      <span>0{number}</span>
      <svg viewBox="0 0 400 160" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <Illustration />
      </svg>
    </div>
  );
});
