import { content } from '../config/content.js';
import { Rich } from '../utils/rich.jsx';
import { HeartIcon } from './Icon.jsx';
import WhatsAppButton from './WhatsAppButton.jsx';

export default function FinalCta() {
  const c = content.finalCta;
  return (
    <section className="final">
      <div className="container center">
        <p className="script">{c.script}</p>
        <h2 className="display"><Rich parts={c.title} /></h2>
        <p className="lead">{c.text}</p>
        <WhatsAppButton>{c.button}</WhatsAppButton>
        <p className="final__note"><HeartIcon size={16} /> {c.note}</p>
      </div>
    </section>
  );
}
