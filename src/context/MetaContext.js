import { createContext } from 'react';

/**
 * Build-time metadata collector. It is only supplied during SSR so the
 * prerenderer can write route-specific titles, descriptions and JSON-LD.
 */
export const MetaContext = createContext(null);
