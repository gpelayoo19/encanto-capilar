import { content } from '../config/content.js';
import { Rich } from '../utils/rich.jsx';
import Eyebrow from './Eyebrow.jsx';
import Icon from './Icon.jsx';

export default function Coverage() {
  const c = content.coverage;
  return (
    <section className="section">
      <div className="container center">
        <Eyebrow center>{c.eyebrow}</Eyebrow>
        <h2 className="display display--md"><Rich parts={c.title} /></h2>
        <p className="lead">{c.text}</p>
        <ul className="chips">{c.areas.map((a) => <li key={a}><Icon name="MapPin" size={15} /> {a}</li>)}</ul>
      </div>
    </section>
  );
}
