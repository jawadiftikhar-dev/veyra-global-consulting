import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export function Breadcrumbs({ items = [], light = false }) {
  return (
    <nav className={`breadcrumbs ${light ? 'breadcrumbs-light' : ''}`} aria-label="Breadcrumb">
      <ol>
        <li>
          <Link to="/" aria-label="Home">
            <Home size={13} aria-hidden="true" />
            <span>Home</span>
          </Link>
        </li>
        {items.map((item, index) => (
          <li key={`${item.label}-${index}`}>
            <ChevronRight size={12} aria-hidden="true" />
            {item.path && index < items.length - 1 ? (
              <Link to={item.path}>{item.label}</Link>
            ) : (
              <span aria-current="page">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
