import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import relativeDocLinks from './src/remark/relativeDocLinks';

const config: Config = {
  title: 'Valhala AI',
  tagline: 'El agente de IA de Indtech',
  favicon: 'img/favicon.ico',

  // Valhala AI: dónde se publica. GitHub Pages del repo público por defecto; para la Intratech
  // se compila con DOCS_URL=https://intratech.ejemplo DOCS_BASE_URL=/valhala-ai/ npm run build.
  url: process.env.DOCS_URL || 'https://soluciones-de-software-indtech.github.io',
  baseUrl: process.env.DOCS_BASE_URL || '/valhala-ai-install/',

  organizationName: 'Soluciones-de-Software-Indtech',
  projectName: 'valhala-ai-install',

  onBrokenLinks: 'warn',

  markdown: {
    mermaid: true,
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
    localeConfigs: {
      en: {
        label: 'English',
      },
      'zh-Hans': {
        label: '简体中文',
        htmlLang: 'zh-Hans',
      },
    },
  },

  themes: [
    '@docusaurus/theme-mermaid',
  ],

  plugins: [
    [
      '@docusaurus/plugin-client-redirects',
      {
        // Static-host redirects for renamed doc pages (GitHub Pages can't
        // do server-side redirects). Paths are relative to baseUrl (/docs/).
        redirects: [
          {
            // Skill pages that moved from bundled/ to optional/ when the skill
            // graduated (08a7c25eec). The bundled URLs still rank and inbound
            // links still point here, so keep them working.
            from: '/user-guide/skills/bundled/autonomous-ai-agents/autonomous-ai-agents-opencode',
            to: '/user-guide/skills/optional/autonomous-ai-agents/autonomous-ai-agents-opencode',
          },
          {
            from: '/user-guide/skills/bundled/creative/creative-design-md',
            to: '/user-guide/skills/optional/creative/creative-design-md',
          },
          {
            from: '/user-guide/skills/bundled/media/media-gif-search',
            to: '/user-guide/skills/optional/media/media-gif-search',
          },
          {
            from: '/user-guide/skills/bundled/media/media-songsee',
            to: '/user-guide/skills/optional/media/media-songsee',
          },
          {
            from: '/user-guide/skills/bundled/productivity/productivity-box',
            to: '/user-guide/skills/optional/productivity/productivity-box',
          },
          {
            from: '/user-guide/skills/bundled/research/research-llm-wiki',
            to: '/user-guide/skills/optional/research/research-llm-wiki',
          },
          {
            from: '/user-guide/skills/bundled/software-development/software-development-hermes-agent-skill-authoring',
            to: '/user-guide/skills/optional/software-development/software-development-hermes-agent-skill-authoring',
          },
          {
            from: '/user-guide/skills/bundled/software-development/software-development-inspecting-hermes-desktop-dom',
            to: '/user-guide/skills/optional/software-development/software-development-inspecting-hermes-desktop-dom',
          },
          {
            from: '/user-guide/skills/bundled/software-development/software-development-node-inspect-debugger',
            to: '/user-guide/skills/optional/software-development/software-development-node-inspect-debugger',
          },
          {
            from: '/user-guide/skills/bundled/software-development/software-development-python-debugpy',
            to: '/user-guide/skills/optional/software-development/software-development-python-debugpy',
          },
          {
            // Renamed in #44470 (Automation Blueprints terminology rebrand)
            from: '/guides/automation-templates',
            to: '/guides/automation-blueprints',
          },
          {
            // Moved when the Plugins subcategory was created under
            // Developer Guide > Extending (docs restructure, July 2026)
            from: '/guides/build-a-hermes-plugin',
            to: '/developer-guide/plugins',
          },
          {
            // Users guess these short paths from abbreviated links and hit
            // raw 404s (consumer-onboarding audit finding #1, Aug 2026).
            from: '/quickstart',
            to: '/getting-started/quickstart',
          },
          {
            from: '/installation',
            to: '/getting-started/installation',
          },
        ],
      },
    ],
  ],

  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: '/',  // Docs at the root of /docs/
          sidebarPath: './sidebars.ts',
          editUrl: undefined,
          // Relative `.md` links (readable on GitHub, #114428) must also resolve
          // across the zh-Hans fallback boundary; see src/remark/relativeDocLinks.js.
          beforeDefaultRemarkPlugins: [[relativeDocLinks, {siteDir: __dirname}]],
        },
        blog: false,
        sitemap: {
          // The public host 308s /docs/plugins/* to /marketplace/* and
          // robots.txt disallows /docs/search, so neither belongs in the
          // sitemap; /docs/skills is a redirect to /docs/user-guide/skills.
          ignorePatterns: ['/docs/plugins/**', '/docs/search', '/docs/skills*'],
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/valhala-ai-banner.png',
    colorMode: {
      defaultMode: 'dark',
      respectPrefersColorScheme: true,
    },
    docs: {
      sidebar: {
        hideable: true,
        autoCollapseCategories: true,
      },
    },
    navbar: {
      title: 'Valhala AI',
      logo: {
        alt: 'Valhala AI by Indtech',
        src: 'img/logo.png',
        srcDark: 'img/logo-dark.png',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'manual',
          label: 'Manual (español)',
          position: 'left',
        },
        {
          type: 'docSidebar',
          sidebarId: 'docs',
          position: 'left',
          label: 'Referencia técnica (EN)',
        },
        {
          href: 'https://github.com/Soluciones-de-Software-Indtech/valhala-ai-install',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Manual',
          items: [
            { label: 'Qué es Valhala AI', to: '/manual' },
            { label: 'Instalación', to: '/manual/instalacion' },
            { label: 'Primeros pasos', to: '/manual/primeros-pasos' },
            { label: 'Solución de problemas', to: '/manual/problemas' },
          ],
        },
        {
          title: 'Referencia técnica (EN)',
          items: [
            { label: 'Getting Started', to: '/getting-started/quickstart' },
            { label: 'User Guide', to: '/user-guide/cli' },
            { label: 'Developer Guide', to: '/developer-guide/architecture' },
            { label: 'CLI Reference', to: '/reference/cli-commands' },
          ],
        },
        {
          title: 'Indtech',
          items: [
            { label: 'GitHub', href: 'https://github.com/Soluciones-de-Software-Indtech/valhala-ai-install' },
            { label: 'Reportar un problema', href: 'https://github.com/Soluciones-de-Software-Indtech/valhala-ai-install/issues' },
            { label: 'Hermes Agent (Nous Research)', href: 'https://github.com/NousResearch/hermes-agent' },
          ],
        },
      ],
      copyright: `Valhala AI by Indtech · Basado en Hermes Agent de Nous Research (MIT) · ${new Date().getFullYear()}`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['bash', 'yaml', 'json', 'python', 'toml'],
    },
    mermaid: {
      theme: {light: 'neutral', dark: 'dark'},
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
