import { useEffect, type JSX } from 'react';
import { Toaster } from '@caustic-ui/react';
import { SettingsProvider } from './settings.tsx';
import { useRoute } from './router.ts';
import { Shell } from './shell.tsx';
import { Home } from './pages/home.tsx';
import { ShowcasePage } from './pages/showcase.tsx';
import { IconsHubPage } from './pages/icons.tsx';
import { BlocksPage } from './pages/blocks.tsx';
import { AgentsPage } from './pages/agents.tsx';
import { FoundationPage } from './pages/foundation.tsx';
import { ChangelogPage, DesignLanguagePage, InstallPage, PrinciplesPage } from './pages/docs.tsx';
import { ComponentPage } from './pages/component.tsx';
import { components } from './data.ts';

export function App(): JSX.Element {
  const route = useRoute();
  useEffect(() => {
    const titles: Record<string, string> = {
      showcase: 'Showcase',
      icons: 'Icons',
      blocks: 'Blocks',
      agents: 'For agents',
      install: 'Install',
      principles: 'Principles',
      'design-language': 'Design language',
      changelog: 'Changelog',
    };
    document.title =
      route.page === 'component'
        ? `${components[route.id]?.name ?? route.id} - Caustic docs`
        : route.page === 'foundation'
          ? `${route.slug} - Caustic docs`
          : titles[route.page]
            ? `${titles[route.page]} - Caustic docs`
            : 'Caustic docs';
  }, [route]);
  return (
    <SettingsProvider>
      <Shell route={route}>
        {route.page === 'home' ? (
          <Home />
        ) : route.page === 'showcase' ? (
          <ShowcasePage />
        ) : route.page === 'icons' ? (
          <IconsHubPage />
        ) : route.page === 'blocks' ? (
          <BlocksPage />
        ) : route.page === 'install' ? (
          <InstallPage />
        ) : route.page === 'principles' ? (
          <PrinciplesPage />
        ) : route.page === 'design-language' ? (
          <DesignLanguagePage />
        ) : route.page === 'changelog' ? (
          <ChangelogPage />
        ) : route.page === 'agents' ? (
          <AgentsPage />
        ) : route.page === 'foundation' ? (
          <FoundationPage slug={route.slug} />
        ) : (
          <ComponentPage key={route.id} id={route.id} />
        )}
      </Shell>
      <Toaster label="Notifications" />
    </SettingsProvider>
  );
}
