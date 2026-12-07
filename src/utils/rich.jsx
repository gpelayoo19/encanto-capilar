import { Fragment } from 'react';

// Convierte ['texto', { em: 'cursiva' }] en JSX con <em>.
export const Rich = ({ parts }) =>
  parts.map((p, i) => (typeof p === 'string' ? <Fragment key={i}>{p}</Fragment> : <em key={i}>{p.em}</em>));

// Cada elemento del arreglo en su propia línea (<span> en bloque), para títulos de varias líneas.
export const RichLines = ({ lines }) =>
  lines.map((line, i) => <span key={i} className="block"><Rich parts={[line]} /></span>);
