import { content } from '../config/content.js';
import { RichLines } from '../utils/rich.jsx';
import Eyebrow from './Eyebrow.jsx';
import Icon from './Icon.jsx';
import WhatsAppButton from './WhatsAppButton.jsx';

export default function About() {
  const a = content.about;
  return (
    <section id={a.id} className="section">
      <div className="container about">
        <div className="about__media">
          <div className="about__photos">
            <img className="about__main" src={a.images.main.src} alt={a.images.main.alt} width="600" height="700" loading="lazy" />
            <img className="about__sec" src={a.images.secondary.src} alt={a.images.secondary.alt} width="260" height="320" loading="lazy" />
          </div>
          <p className="script about__script">{a.script}</p>
        </div>
        <div>
          <Eyebrow>{a.eyebrow}</Eyebrow>
          <h2 className="display"><RichLines lines={a.title} /></h2>
          {a.paragraphs.map((p) => <p key={p} className="lead">{p}</p>)}
          <ul className="checks">{a.checks.map((c) => <li key={c}><Icon name="Check" size={16} /> {c}</li>)}</ul>
          <WhatsAppButton variant="link">{a.cta}</WhatsAppButton>
        </div>
      </div>
    </section>
  );
}
