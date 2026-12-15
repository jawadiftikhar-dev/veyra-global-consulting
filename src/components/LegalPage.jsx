import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Printer } from 'lucide-react';
import { Breadcrumbs } from './Breadcrumbs';
import { usePageMeta } from '../hooks/usePageMeta';

export function LegalPage({ title, description, updated, intro, sections, children }) {
  usePageMeta({ title, description });
  const [active, setActive] = useState(sections[0]?.id);

  useEffect(() => {
    const observers = sections.map((section) => {
      const element = document.getElementById(section.id);
      if (!element) return null;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(section.id);
        },
        { rootMargin: '-20% 0px -65% 0px' },
      );
      observer.observe(element);
      return observer;
    });
    return () => observers.forEach((observer) => observer?.disconnect());
  }, [sections]);

  return (
    <div className="legal-page">
      <section className="legal-hero">
        <div className="container">
          <Breadcrumbs items={[{ label: title }]} />
          <div className="legal-hero-inner">
            <div>
              <p className="eyebrow">Legal & trust</p>
              <h1>{title}</h1>
            </div>
            <div>
              <p>{intro}</p>
              <span>Last updated {updated}</span>
            </div>
          </div>
        </div>
      </section>
      <div className="container legal-layout">
        <aside className="legal-toc">
          <p>On this page</p>
          <ol>
            {sections.map((section, index) => (
              <li key={section.id}>
                <a href={`#${section.id}`} className={active === section.id ? 'is-active' : ''}>
                  <span>{String(index + 1).padStart(2, '0')}</span>{section.title}
                </a>
              </li>
            ))}
          </ol>
          <button type="button" className="text-link" onClick={() => window.print()}>
            Print this page <Printer size={14} />
          </button>
        </aside>
        <article className="legal-content">
          {sections.map((section) => (
            <section id={section.id} key={section.id}>
              <h2>{section.title}</h2>
              {section.content.map((block, index) => {
                if (typeof block === 'string') return <p key={index}>{block}</p>;
                if (block.table) {
                  return (
                    <div className="legal-table-wrap" key={index}>
                      <table>
                        <thead>
                          <tr>{block.table.headers.map((header) => <th key={header} scope="col">{header}</th>)}</tr>
                        </thead>
                        <tbody>
                          {block.table.rows.map((row) => (
                            <tr key={row[0]}>
                              {row.map((cell, cellIndex) => cellIndex === 0 ? <th key={cell} scope="row">{cell}</th> : <td key={cell}>{cell}</td>)}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  );
                }
                if (block.note) return <p className="legal-note" key={index}>{block.note}</p>;
                return (
                  <ul key={index}>
                    {block.items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                );
              })}
            </section>
          ))}
          {children}
          <div className="legal-contact">
            <p>Questions about this policy?</p>
            <a href="mailto:privacy@jawadiftikhar.com" className="text-link">privacy@jawadiftikhar.com <ArrowUpRight size={15} /></a>
            <Link to="/contact" className="text-link">Contact Globalyn <ArrowUpRight size={15} /></Link>
          </div>
        </article>
      </div>
    </div>
  );
}
