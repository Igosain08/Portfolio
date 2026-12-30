/** Prefix a path or #anchor with the site's base, so links work from any page and on any host. */
export const url = (path = ''): string => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path}`;
