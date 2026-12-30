import React from 'react';
import { typeDrawings } from '../data/typeDrawings';

const AXIS = 75;
const points = (shape, side) => shape.map(([x, r]) => `${x},${AXIS - side * r}`).join(' ');

function threadLine([x1, x2, r1, r2 = r1], side) {
  const steps = Math.round((x2 - x1) / 3);
  return Array.from({ length: steps + 1 }, (_, i) => {
    const r = r1 + ((r2 - r1) * i) / steps;
    return `${(x1 + (i * (x2 - x1)) / steps).toFixed(1)},${(AXIS - side * (r + (i % 2 ? 2 : -2))).toFixed(1)}`;
  }).join(' ');
}

function hexagon([cx, radius]) {
  return Array.from({ length: 6 }, (_, i) => {
    const angle = (Math.PI / 3) * i + Math.PI / 6;
    return `${(cx + radius * Math.cos(angle)).toFixed(1)},${(AXIS + radius * Math.sin(angle)).toFixed(1)}`;
  }).join(' ');
}

export default function TypeDrawing({ slug }) {
  const drawing = typeDrawings[slug];
  return (
    <svg className="type-drawing" viewBox="0 0 240 150" role="img" aria-label={drawing.alt}>
      {[1, -1].map((side) => (
        <g key={side}>
          {(drawing.wall || []).map((shape, i) => <polygon key={`w${i}`} className="td-wall" points={points(shape, side)} />)}
          {(drawing.pipe || []).map((shape, i) => <polygon key={`p${i}`} className="td-pipe" points={points(shape, side)} />)}
          {(drawing.steel || []).map((shape, i) => <polygon key={`s${i}`} className="td-steel" points={points(shape, side)} />)}
          {(drawing.stub || []).map((shape, i) => <polygon key={`b${i}`} className="td-stub" points={points(shape, side)} />)}
          {(drawing.hole || []).map(([x1, x2, r1, r2], i) => (
            <rect key={`h${i}`} className="td-hole" x={x1} width={x2 - x1} y={side > 0 ? AXIS - r2 : AXIS + r1} height={r2 - r1} />
          ))}
          {(drawing.thread || []).map((line, i) => <polyline key={`t${i}`} className="td-thread" points={threadLine(line, side)} />)}
          {(drawing.weld || []).map((shape, i) => <polygon key={`d${i}`} className="td-weld" points={points(shape, side)} />)}
        </g>
      ))}
      {drawing.hex && (
        <>
          <polygon className="td-steel" points={hexagon(drawing.hex)} />
          <circle className="td-hole" cx={drawing.hex[0]} cy={AXIS} r={drawing.hex[2]} />
        </>
      )}
      {drawing.solid && <line className="td-join" x1={drawing.solid[0] + 0.7} x2={drawing.solid[1] - 0.7} y1={AXIS} y2={AXIS} />}
      {(drawing.dims || []).map(([x1, x2, y, letter]) => (
        <g key={letter} className="td-dim">
          <path d={`M${x1} ${y - 5}v10M${x2} ${y - 5}v10M${x1} ${y}H${x2}M${x1 + 5} ${y - 2.5}L${x1} ${y}l5 2.5M${x2 - 5} ${y - 2.5}L${x2} ${y}l-5 2.5`} />
          <rect x={(x1 + x2) / 2 - 7} y={y - 7} width="14" height="14" />
          <text x={(x1 + x2) / 2} y={y + 4}>{letter}</text>
        </g>
      ))}
      {(drawing.labels || []).map(([x, y, text]) => <text key={text} className="td-label" x={x} y={y}>{text}</text>)}
      <line className="td-axis" x1="4" x2={drawing.hex ? 142 : 236} y1={AXIS} y2={AXIS} />
    </svg>
  );
}
