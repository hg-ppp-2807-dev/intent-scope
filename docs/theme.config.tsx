import React from 'react'

/** @type {import('nextra-theme-docs').DocsThemeConfig} */
const config = {
  logo: React.createElement(
    'span',
    { style: { fontWeight: 800, fontSize: '1.2rem', letterSpacing: '-0.02em' } },
    '🔬 IntentScope'
  ),
  project: {
    link: 'https://github.com/hg-ppp-2807-dev/intent-scope',
  },
  docsRepositoryBase: 'https://github.com/hg-ppp-2807-dev/intent-scope/blob/main/docs',
  head: React.createElement(
    React.Fragment,
    null,
    React.createElement('meta', { name: 'viewport', content: 'width=device-width, initial-scale=1.0' }),
    React.createElement('meta', { name: 'description', content: 'IntentScope — Intent-driven adaptive scoping for LLM APIs' }),
    React.createElement('title', null, 'IntentScope Docs')
  ),
  sidebar: {
    defaultMenuCollapseLevel: 1,
    toggleButton: true,
  },
  footer: {
    text: React.createElement(
      'span',
      null,
      'MIT ',
      new Date().getFullYear(),
      ' © ',
      React.createElement(
        'a',
        { href: 'https://github.com/hg-ppp-2807-dev', target: '_blank', rel: 'noopener noreferrer' },
        'Pritam Priyabrata Palai'
      )
    ),
  },
  primaryHue: 200,
}

export default config
