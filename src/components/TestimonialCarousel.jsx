import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Pause, Play, Quote } from 'lucide-react';

export function TestimonialCarousel({ testimonials, autoPlay = true }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [autoPaused, setAutoPaused] = useState(!autoPlay);
  const [inView, setInView] = useState(false);
  const regionRef = useRef(null);
  const count = testimonials.length;

  useEffect(() => {
    const node = regionRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.15 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || autoPaused || paused || count < 2) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timer = setInterval(() => setIndex((current) => (current + 1) % count), 8000);
    return () => clearInterval(timer);
  }, [autoPaused, count, inView, paused]);

  if (!count) return null;
  const active = testimonials[index];

  const go = (direction) => {
    setAutoPaused(true);
    setIndex((current) => (current + direction + count) % count);
  };

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      go(-1);
    }
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      go(1);
    }
  };

  return (
    <div
      className="testimonial-carousel"
      ref={regionRef}
      role="region"
      aria-roledescription="carousel"
      aria-label="Client testimonials"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
      }}
      onKeyDown={handleKeyDown}
    >
      <div className="testimonial-quote-mark" aria-hidden="true">
        <Quote size={30} strokeWidth={1.4} />
      </div>
      <div className="testimonial-slide" key={active.name} aria-roledescription="slide" aria-live={paused || autoPaused ? 'polite' : 'off'}>
        <blockquote>“{active.quote}”</blockquote>
        <footer>
          <strong>{active.name}</strong>
          <span>
            {active.role}, {active.company}
          </span>
        </footer>
      </div>
      <div className="testimonial-controls">
        <div className="testimonial-dots" aria-label="Choose testimonial">
          {testimonials.map((item, dotIndex) => (
            <button
              key={item.name}
              type="button"
              aria-label={`Testimonial from ${item.name}`}
              aria-current={dotIndex === index ? 'true' : undefined}
              className={dotIndex === index ? 'is-active' : ''}
              onClick={() => {
                setAutoPaused(true);
                setIndex(dotIndex);
              }}
            />
          ))}
        </div>
        <div className="testimonial-arrows">
          <button
            type="button"
            className="round-button testimonial-pause"
            onClick={() => setAutoPaused((current) => !current)}
            aria-label={autoPaused ? 'Resume automatic testimonial rotation' : 'Pause automatic testimonial rotation'}
          >
            {autoPaused ? <Play size={15} /> : <Pause size={15} />}
          </button>
          <button type="button" className="round-button" onClick={() => go(-1)} aria-label="Previous testimonial">
            <ArrowLeft size={17} />
          </button>
          <span className="testimonial-count">
            {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
          </span>
          <button type="button" className="round-button" onClick={() => go(1)} aria-label="Next testimonial">
            <ArrowRight size={17} />
          </button>
        </div>
      </div>
    </div>
  );
}
