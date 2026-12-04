// @ts-check
// Docusaurus configuration for the B2B Platform documentation site.
// Built to satisfy the constitution's Documentation Requirements: readable by both
// developers (enough detail to extend a module) and Product Owners (enough clarity
// to understand how to use a module and the system overall).

const localesConfig = require('./locales.config.json');
const { themes: prismThemes } = require('prism-react-renderer');

// Palenight is the theme Docusaurus already applied by default, in both colour modes; it is
// kept, with the three token colours that miss WCAG 2.2 AA (4.5:1) on its own `#292d3e`
// background lifted until they pass: comments were 2.84:1, tags and deletions 4.41:1,
// booleans 4.48:1. Same hues, lighter. Appended last, so they win over the entries they
// repeat. Measured ratios are in the pull request that introduced this block.
const codeTheme = {
  ...prismThemes.palenight,
  styles: [
    ...prismThemes.palenight.styles,
    { types: ['comment'], style: { color: '#9aa2c8', fontStyle: 'italic' } },
    { types: ['tag', 'deleted'], style: { color: '#ff7a92' } },
    { types: ['boolean'], style: { color: '#ff7a92' } },
  ],
};

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Mobii Bidding Platform',
  tagline:
    'Documentation for Mobii_Bidding_Platform_by_Endora — bidding procurement on the Endora Commerce kernel',
  favicon: 'img/favicon.svg',

  // Published under the Admin host path `/doc/` (not the upstream Endora docs origin).
  // `url` + `baseUrl` must match production: https://admin.mobiib2b.com/doc/
  // Local `docusaurus start` still works; open pages under the `/doc/` prefix.
  url: 'https://admin.mobiib2b.com',
  baseUrl: '/doc/',

  // Frozen at first publication (FR-006, FR-042, research R2): the URL served, the URL
  // declared canonical and the URL listed in the sitemap are one string, and nginx's index
  // module never 301-redirects to add a slash. Changing this later is a URL move that
  // carries a redirect obligation.
  trailingSlash: true,

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  i18n: {
    defaultLocale: localesConfig.defaultLocale,
    locales: localesConfig.locales,
    localeConfigs: {
      en: { label: 'English' },
      'zh-CN': { label: '简体中文' },
      'zh-TW': { label: '繁體中文' },
    },
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: require.resolve('./sidebars.js'),
          routeBasePath: '/',
        },
        blog: false,
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
        sitemap: {
          // `/search` is a route a reader can land on, not a published
          // documentation page. The search plugin marks it `noindex` in the
          // *page HTML*, which is not the route **metadata**
          // `@docusaurus/plugin-sitemap` reads, so it appears in the sitemap
          // unless it is excluded here (measured on the Phase 4 build).
          //
          // **Pin the route root; never glob the segment.** The obvious
          // `'**/search'` also drops `/module-reference/search/` and
          // `/modules/search/` — two real published pages owned by the `search`
          // module. The matcher anchors each pattern (`^(?:\/search\/)$`), and
          // every locale is built with its own `baseUrl`, so the route path
          // carries the locale prefix and the list is derived from the locales
          // rather than written out.
          ignorePatterns: localesConfig.locales.map((locale) =>
            locale === localesConfig.defaultLocale ? '/search/' : `/${locale}/search/`,
          ),
        },
      }),
    ],
  ],

  themes: [
    [
      // Build-time search served from our own origin: no account, no query-time
      // third-party request (FR-040, FR-045, research R10).
      require.resolve('@easyops-cn/docusaurus-search-local'),
      // No JSDoc type import here: the package declares no `types` entry point, so
      // `import('@easyops-cn/docusaurus-search-local')` does not resolve under `@ts-check`.
      {
        // `hashed: true` hashes the **query string**, not the filename: the two indexes
        // Indexes land at stable paths under `baseUrl` (e.g. `/doc/search-index.json`
        // and `/doc/zh-CN/search-index.json`) with a cache-busting query string.
        hashed: true,
        // The classic preset serves docs at the site root of `baseUrl`, not under /docs.
        docsRouteBasePath: '/',
        indexDocs: true,
        indexBlog: false,
        // Docs UI languages: en / zh-CN / zh-TW (pl is not offered on this site).
        language: ['en', 'zh'],
      },
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      navbar: {
        title: 'Mobii Docs',
        // The mark is drawn on its own white tile, as on commerce.endora.software, where it
        // sits on the ink bar. The navbar is that same ink bar in both colour modes
        // (`style: 'dark'` plus `src/css/custom.css`), so one file serves both and no
        // `srcDark` variant is needed. `alt` is deliberately absent: with a navbar title
        // beside it the theme renders `alt=""`, which keeps a screen reader from announcing
        // "Endora Commerce" twice in one link — and declares no `logo.alt` message to translate.
        logo: {
          src: 'img/logo.svg',
          width: 32,
          height: 32,
        },
        style: 'dark',
        items: [
          { type: 'docSidebar', sidebarId: 'main', position: 'left', label: 'Docs' },
          { type: 'localeDropdown', position: 'right' },
        ],
      },
      prism: {
        theme: codeTheme,
        darkTheme: codeTheme,
      },
      footer: {
        style: 'dark',
        // Public-facing (FR-009, FR-010): the publisher, the licence under which
        // this documentation is published, and the route back to the project.
        // The licence is stated as **text** rather than linked: `LICENSE` and
        // `LICENSING.md` live in a repository a public reader cannot
        // open, so a link to either would be the dead-link class FR-035 exists
        // to remove — and `LICENSING.md` states a mechanism and
        // grants nothing. No published surface describes this site as internal.
        links: [
          {
            label: 'admin.mobiib2b.com',
            href: 'https://admin.mobiib2b.com',
          },
          {
            label: 'Storefront',
            href: 'https://www.mobiib2b.com',
          },
        ],
        copyright:
          '© 2026 Mobii_Bidding_Platform_by_Endora — documentation for operators and builders.',
      },
    }),
};

module.exports = config;
