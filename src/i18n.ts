import type { Locale, Localized } from './content/types';
import { project } from './config.ts';
export const text = <T>(value: Localized<T>, lang: Locale): T => value[lang];
export const t = (lang: Locale, de: string, en: string) => lang === 'de' ? de : en;
export const pageNames: Record<string, Localized<string>> = {
  '': { de: 'Startseite', en: 'Home' },
  game: { de: 'Das Spiel', en: 'The game' },
  features: { de: 'Features', en: 'Features' },
  launcher: { de: 'Launcher', en: 'Launcher' },
  wiki: { de: 'Wiki', en: 'Field guide' },
  news: { de: 'News', en: 'News' },
  patchnotes: { de: 'Patchnotes', en: 'Patch notes' },
  gallery: { de: 'Galerie', en: 'Gallery' },
  server: { de: 'Server', en: 'Server' },
  faq: { de: 'FAQ', en: 'FAQ' },
  about: { de: 'Über HoodZombie', en: 'About HoodZombie' },
  privacy: { de: 'Datenschutz', en: 'Privacy' },
  contact: { de: 'Kontakt', en: 'Contact' },
  legal: { de: 'Impressum', en: 'Legal notice' },
  'launcher/application': { de: 'Informationen zur Anwendung', en: 'Application information' },
};
export const descriptions: Record<string, Localized<string>> = {
  '': { de: 'Eine verlassene Welt. Eine gemeinsame Zukunft. Entdecke HoodZombie, das private Zombie-Survival-Projekt für Minecraft Java Edition.', en: 'An abandoned world. A shared future. Discover HoodZombie, a private zombie survival project for Minecraft Java Edition.' },
  game: { de: 'Die Welt, die Gefahren und das gemeinsame Überleben in HoodZombie.', en: 'The world, the dangers and cooperative survival in HoodZombie.' },
  wiki: { de: 'Das zweisprachige Feldhandbuch: Überleben, Ausrüstung, Fahrzeuge und Hilfe. Lokal durchsuchbar.', en: 'The bilingual field guide to survival, equipment, vehicles and troubleshooting. Search it locally.' },
  launcher: { de: 'Der eigene Windows-Launcher für HoodZombie. Funktionen, Einrichtung und ehrlicher Entwicklungsstand.', en: 'The dedicated Windows launcher for HoodZombie. Features, setup and a transparent development status.' },
  'launcher/application': { de: 'Zweck, Anmeldung und Datenverarbeitung des HoodZombie Launchers. Die Minecraft-Dienstfreigabe steht aus.', en: 'Purpose, authentication and data handling of HoodZombie Launcher. Minecraft Services approval is pending.' },
};
export const statusLabel = (status: string, lang: Locale) => ({
  documented: `${project.modpackVersion} · ${t(lang, 'dokumentiert', 'documented')}`,
  development: t(lang, 'In Entwicklung', 'In development'),
  planned: t(lang, 'Geplant', 'Planned'),
}[status] ?? status);
export const categoryLabels: Record<string, Localized<string>> = {
  'getting-started': { de: 'Erste Schritte', en: 'Getting started' },
  survival: { de: 'Überleben', en: 'Survival' },
  equipment: { de: 'Waffen & Ausrüstung', en: 'Weapons & equipment' },
  vehicles: { de: 'Fahrzeuge & Helikopter', en: 'Vehicles & helicopters' },
  community: { de: 'Gemeinsam überleben', en: 'Surviving together' },
  progression: { de: 'Forschung & Expeditionen', en: 'Research & expeditions' },
  troubleshooting: { de: 'Installation & Hilfe', en: 'Setup & troubleshooting' },
};
export const dateLabel = (date: string, lang: Locale) => new Intl.DateTimeFormat(lang === 'de' ? 'de-DE' : 'en-GB', { day: '2-digit', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(date));
