export const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://globalyn.jawadiftikhar.com').replace(/\/$/, '');
export const SITE_NAME = 'Globalyn';
export const REPOSITORY_URL = 'https://github.com/jawadcraft/globalyn-global-consulting-template';
export const BASE_PATH = import.meta.env.BASE_URL.replace(/\/$/, '');
export const DEFAULT_DESCRIPTION =
  'Globalyn is an independent global consultancy shaping strategy, digital products and intelligent operations for ambitious organisations.';

/** Resolve a public asset against the deployment base (supporting sub-path hosting). */
export const assetUrl = (value) => `${import.meta.env.BASE_URL}${value.replace(/^\//, '')}`;
