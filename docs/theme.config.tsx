import { DocsThemeConfig } from 'nextra-theme-docs'

const config: DocsThemeConfig = {
  logo: (
    <span style={{ fontWeight: 800, fontSize: '1.2rem', letterSpacing: '-0.02em' }}>
      🔬 IntentScope
    </span>
  ),
  project: {
    link: 'https://github.com/hg-ppp-2807-dev/intent-scope',
  },
  docsRepositoryBase: 'https://github.com/hg-ppp-2807-dev/intent-scope/blob/main/docs',
  head: (
    <>
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta name="description" content="IntentScope — Intent-driven adaptive scoping for LLM APIs" />
      <title>IntentScope Docs</title>
    </>
  ),
  sidebar: {
    defaultMenuCollapseLevel: 1,
    toggleButton: true,
  },
  footer: {
    text: (
      <span>
        MIT {new Date().getFullYear()} ©{' '}
        <a href="https://github.com/hg-ppp-2807-dev" target="_blank">
          Pritam Priyabrata Palai
        </a>
      </span>
    ),
  },
  primaryHue: 200,
  useNextSeoProps() {
    return {
      titleTemplate: '%s – IntentScope Docs',
    }
  },
}

export default config
