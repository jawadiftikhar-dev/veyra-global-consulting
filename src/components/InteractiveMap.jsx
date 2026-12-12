import { useState } from 'react';
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { offices } from '../data/content';

export function InteractiveMap() {
  const [selectedId, setSelectedId] = useState(offices[0].id);
  const selected = offices.find((office) => office.id === selectedId) || offices[0];
  const headquarters = offices[0];

  return (
    <div className="office-map-shell">
      <div className="office-map-visual">
        <div className="map-topline">
          <span>Pakistan footprint</span>
          <span>4 cities · one team</span>
        </div>
        <div className="map-canvas">
          <svg className="map-lines" viewBox="0 0 100 70" preserveAspectRatio="none" aria-hidden="true">
            <path d={`M${headquarters.coordinates.x} ${headquarters.coordinates.y} C 43 36, 44 54, ${offices[1].coordinates.x} ${offices[1].coordinates.y}`} />
            <path d={`M${headquarters.coordinates.x} ${headquarters.coordinates.y} C 51 22, 47 17, ${offices[3].coordinates.x} ${offices[3].coordinates.y}`} />
            <path d={`M${headquarters.coordinates.x} ${headquarters.coordinates.y} C 61 33, 66 38, ${offices[2].coordinates.x} ${offices[2].coordinates.y}`} />
          </svg>
          <span className="map-continent map-continent-one" aria-hidden="true" />
          <span className="map-continent map-continent-two" aria-hidden="true" />
          <span className="map-continent map-continent-three" aria-hidden="true" />
          <span className="map-continent map-continent-four" aria-hidden="true" />
          {offices.map((office) => (
            <button
              type="button"
              key={office.id}
              className={`map-pin ${office.id === selectedId ? 'is-active' : ''}`}
              style={{ left: `${office.coordinates.x}%`, top: `${office.coordinates.y}%` }}
              onClick={() => setSelectedId(office.id)}
              aria-label={`Show ${office.city} office`}
              aria-pressed={office.id === selectedId}
            >
              <span className="map-pin-dot" />
              <span className="map-pin-label">{office.city}</span>
            </button>
          ))}
          <span className="map-coordinate">33.6844° N · 73.0479° E</span>
        </div>
        <div className="map-legend">
          <span><i /> Headquarters</span>
          <span><i /> Regional office</span>
          <span className="map-note">Select a location to explore</span>
        </div>
      </div>
      <div className="office-map-panel" aria-live="polite">
        <p className="eyebrow">{selected.label}</p>
        <h3>{selected.city}</h3>
        <p className="office-country">{selected.country}</p>
        <ul>
          <li><MapPin size={16} aria-hidden="true" /> <span>{selected.address}</span></li>
          <li><Phone size={16} aria-hidden="true" /> <a href={`tel:${selected.phone.replace(/[^+\d]/g, '')}`}>{selected.phone}</a></li>
          <li><Mail size={16} aria-hidden="true" /> <a href={`mailto:${selected.email}`}>{selected.email}</a></li>
          <li><Clock size={16} aria-hidden="true" /> <span>Local time zone · {selected.timezone}</span></li>
        </ul>
        <a
          className="text-link"
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(selected.address)}`}
          target="_blank"
          rel="noreferrer noopener"
        >
          Get directions <ArrowUpRight size={15} />
        </a>
        <div className="office-tabs" role="tablist" aria-label="Office locations">
          {offices.map((office) => (
            <button
              type="button"
              key={office.id}
              role="tab"
              aria-selected={office.id === selectedId}
              className={office.id === selectedId ? 'is-active' : ''}
              onClick={() => setSelectedId(office.id)}
            >
              {office.city}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
