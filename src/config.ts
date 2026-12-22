export const project = {
  name: 'HoodZombie',
  websiteVersion: '1.0.1',
  launcherVersion: '0.5.1',
  launcherStatus: 'local-complete',
  modpackVersion: '0.9.2',
  installerRevision: 'migration.1',
  launcherIntegratedClientVersion: '0.9.2',
  launcherIntegratedServerVersion: '0.9.2',
  clientModCount: 37,
  serverModCount: 32,
  gameplayBranch: '0.9.2',
  minecraftVersion: '1.20.1',
  forgeVersion: '47.4.32',
  javaMajor: 17,
  phase: 'private' as 'private' | 'public',
  contentDate: '2026-12-22',
  languages: ['de', 'en'] as const,
  downloads: { enabled: false, items: [] as { version: string; url: string; sha256: string; size: string }[] },
  community: { enabled: false, links: [] as { label: string; url: string }[] },
  serverStatus: { enabled: false, source: null as string | null },
  review: { appRegistered: true, minecraftServicesApproved: false, liveGameplayValidated: false },
  publication: { approved: true, publicAssetRightsConfirmed: true, legalReviewed: true },
  artwork: { aiGenerated: true, tool: 'ChatGPT', publicUseApprovedAt: '2026-12-22' },
  hosting: { plannedOrigin: 'https://niggo173.github.io', plannedBasePath: '/hoodzombie/', indexingEnabled: false },
} as const;

export const base = (import.meta.env?.BASE_URL ?? '/').replace(/\/$/, '');
export const withBase = (path: string) => `${base}/${path.replace(/^\//, '')}`;
export const pageUrl = (lang: string, slug = '') => {
  const [path, fragment] = slug.split('#');
  return withBase(`${lang}/${path ? path.replace(/^\/+|\/+$/g, '') + '/' : ''}${fragment ? '#' + fragment : ''}`);
};
export const asset = (name: string) => withBase(`assets/${name}`);
