import { useEffect, useState } from 'react';

// Hash router: #/ (home), #/showcase, #/icons, #/blocks, #/install, #/principles, #/design-language, #/changelog, #/agents, #/foundation/<slug>, #/c/<component-id>.
type DocPage = 'install' | 'principles' | 'design-language' | 'changelog';
const docPages: readonly DocPage[] = ['install', 'principles', 'design-language', 'changelog'];
export type Route =
  | { page: 'home' }
  | { page: 'showcase' }
  | { page: 'icons' }
  | { page: 'blocks' }
  | { page: 'install' }
  | { page: 'principles' }
  | { page: 'design-language' }
  | { page: 'changelog' }
  | { page: 'agents' }
  | { page: 'foundation'; slug: string }
  | { page: 'component'; id: string };

function parseRoute(hash: string): Route {
  const parts = hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  if (parts[0] === 'showcase') return { page: 'showcase' };
  if (parts[0] === 'icons') return { page: 'icons' };
  if (parts[0] === 'blocks') return { page: 'blocks' };
  if (parts[0] === 'agents') return { page: 'agents' };
  const doc = docPages.find((p) => p === parts[0]);
  if (doc) return { page: doc };
  if (parts[0] === 'foundation' && parts[1]) return { page: 'foundation', slug: parts[1] };
  if (parts[0] === 'c' && parts[1]) return { page: 'component', id: parts[1] };
  return { page: 'home' };
}

export const hrefFor = {
  home: '#/',
  showcase: '#/showcase',
  icons: '#/icons',
  blocks: '#/blocks',
  agents: '#/agents',
  install: '#/install',
  principles: '#/principles',
  designLanguage: '#/design-language',
  changelog: '#/changelog',
  foundation: (slug: string) => `#/foundation/${slug}`,
  component: (id: string) => `#/c/${id}`,
};

export function useRoute(): Route {
  const [hash, setHash] = useState(() => window.location.hash);
  useEffect(() => {
    const on = () => {
      setHash(window.location.hash);
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return parseRoute(hash);
}
