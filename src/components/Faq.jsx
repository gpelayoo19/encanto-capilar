import { content } from '../config/content.js';
import { Rich } from '../utils/rich.jsx';
import Eyebrow from './Eyebrow.jsx';
import Icon from './Icon.jsx';
import WhatsAppButton from './WhatsAppButton.jsx';

export default function Faq() {
  const f = content.faq;
  return (
    <section id={f.id} className="section section--tint">
      <div className="container faq">
        <div>
          <Eyebrow>{f.eyebrow}</Eyebrow>
          <h2 className="display"><Rich parts={f.title} /></h2>
          <p className="lead">{f.text}</p>
          <WhatsAppButton variant="link">{f.cta}</WhatsAppButton>
        </div>
        {/* <details> nativo: accesible, sin JS y con el texto visible para Google */}
        <div>
          {f.items.map((it) => (
            <details key={it.q} className="faq__item">
              <summary>{it.q}<Icon name="Plus" size={20} /></summary>
              <p>{it.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
