import { useId, useState } from 'react';
import { Minus, Plus } from 'lucide-react';

export function Accordion({ items, defaultOpen = 0, allowMultiple = false }) {
  const baseId = useId();
  const [open, setOpen] = useState(() => (defaultOpen === null ? [] : [defaultOpen]));

  const toggle = (index) => {
    setOpen((current) => {
      if (current.includes(index)) return allowMultiple ? current.filter((item) => item !== index) : [];
      return allowMultiple ? [...current, index] : [index];
    });
  };

  return (
    <div className="accordion">
      {items.map((item, index) => {
        const isOpen = open.includes(index);
        const panelId = `${baseId}-panel-${index}`;
        const buttonId = `${baseId}-button-${index}`;
        return (
          <div className={`accordion-item ${isOpen ? 'is-open' : ''}`} key={item.question || index}>
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(index)}
              >
                <span>{item.question}</span>
                <span className="accordion-icon" aria-hidden="true">
                  {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                </span>
              </button>
            </h3>
            <div id={panelId} role="region" aria-labelledby={buttonId} className="accordion-panel" hidden={!isOpen}>
              <div className="accordion-panel-inner">
                <p>{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
