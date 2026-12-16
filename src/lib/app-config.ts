// The single place for the app's version and release date.
// Every page reads the version from here (the footer and the About page),
// so it can never show different numbers on different pages.
// The number itself comes from "version" in package.json (passed in by
// next.config.ts at build time). To release: change package.json and RELEASE_DATE.

export const APP_VERSION: string = process.env.NEXT_PUBLIC_APP_VERSION || '0.0.0';
/** Short form for display, e.g. "v3.1" */
export const APP_VERSION_LABEL = `v${APP_VERSION.split('.').slice(0, 2).join('.')}`;
export const RELEASE_DATE = '2026-12-16';
