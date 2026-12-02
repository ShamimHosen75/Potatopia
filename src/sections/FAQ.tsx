import { useState } from 'react';
import { Plus } from 'lucide-react';
import { FAQS } from '../data/faqs.ts';

export const FAQ = () => {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="section faq" data-nav-tone="light" data-nav="story" aria-labelledby="faq-title">
      <div>
        <p className="eyebrow">06 — Little questions</p>
        <h2 id="faq-title">Q&amp;A</h2>
        <p className="note" style={{ maxWidth: 280, marginTop: 16 }}>
          Something else on your mind? Ask us on WhatsApp when you place your order.
        </p>
      </div>
      <div className="faq-list">
        {FAQS.map((f, i) => {
          const isOpen = open === i;
          return (
            <div className="faq-item" key={f.q} data-open={isOpen}>
              <h3 style={{ margin: 0 }}>
                <button
                  aria-expanded={isOpen}
                  aria-controls={`faq-${i}`}
                  id={`faq-q-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                >
                  {f.q}
                  <span className="ico" aria-hidden>
                    <Plus size={14} />
                  </span>
                </button>
              </h3>
              <div className="faq-panel" id={`faq-${i}`} role="region" aria-labelledby={`faq-q-${i}`}>
                <div>
                  <p>{f.a}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
