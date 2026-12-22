# HoodZombie Website · 1.0.1

Eigenständige, statische Projektwebsite in Deutsch und Englisch. Aktueller Modus: private Spielgruppe, keine öffentlichen Downloads, kein Website-Login, keine Spielserverabfragen. Die Fassung 1.0.1 ist für die genehmigte Bereitstellung auf GitHub Pages vorbereitet und beschreibt Gameplay 0.9.2 / migration.1. Launcher 0.5.0 bleibt aktuell; 0.5.1 mit vollständiger 0.9.2-Integration ist noch in Entwicklung. Die Freigabe umfasst die vorgesehenen Betreiber-, Kontakt- und Datenschutzangaben; sie behauptet keine bereits abgeschlossene technische Veröffentlichung.

## Lokal benutzen

Voraussetzung: Node.js 24 LTS. `Start-Website.cmd` doppelklicken. Der Starter verwendet den vorhandenen Produktionsbuild, startet bei Bedarf einen ausschließlich lokal erreichbaren Vorschau-Webserver und öffnet den Browser. `Build-Website.cmd` prüft Inhalte und Typen und erstellt `dist` neu. Es ist keine Änderung der PowerShell-Ausführungsrichtlinie erforderlich.

Alternativ:

```sh
npm ci --no-audit
npm run check
npm run build
npm test
npm run preview
```

Die Startseite wählt Deutsch oder Englisch anhand der gespeicherten Wahl beziehungsweise der Browsersprache. Direkte Sprach-URLs bleiben erhalten. Einstieg ist `/de/` oder `/en/`, die englischen Anwendungsinformationen liegen unter `/en/launcher/application/`.

## Struktur

| Bereich | Zweck |
| --- | --- |
| `src/config.ts` | Öffentliche Projektkonfiguration und Freigabestatus |
| `src/content/` | Zweisprachige Wiki-, Feature-, News-, Versions-, FAQ- und Galerieinhalte |
| `src/pages/` | Statisch erzeugte Direkt-URLs, Einstieg, 404, Sitemap, robots.txt |
| `src/components/`, `src/styles/` | Design und wiederverwendbare Oberfläche |
| `public/assets/` | Ausschließlich geprüfte Websitegrafiken und Schriftlizenzen |
| `tools/` | Lokaler Build, Vorschau, Inhaltsprüfung und getrennte Exportvorbereitung |
| `tests/` | Inhalt, Linkauflösung und Browserfunktionen |
| `dist/` | Eigenständig hostbarer Produktionsbuild |
| `artifacts/` | Ausschließlich lokale Testergebnisse und Screenshots |

Der Ordner besitzt ein eigenes Git-Repository, Paketmanifest, Lockfile, `node_modules` und npm-Cache. Befehle immer aus diesem Website-Ordner ausführen. Launcher, Modpack-Verteilung, Gameplay und Gameserver werden separat entwickelt und sind keine Bestandteile der Website.

## Weiterarbeiten

- [Architektur](docs/ARCHITECTURE.md)
- [Inhalte pflegen](docs/CONTENT.md)
- [GitHub Pages und Hostingumzug](docs/DEPLOYMENT.md)
- [Rechte und persönliche Angaben](docs/RIGHTS.md)
- [KI-Grafikherkunft](docs/ARTWORK.md)
- [Späteren Launcher-Contentexport prüfen](docs/CONTENT-EXCHANGE.md)

Die ausdrückliche Veröffentlichungsfreigabe liegt vor. Der Pages-Workflow bleibt ausschließlich manuell auslösbar und prüft den konkreten Veröffentlichungsstand. `npm run export:repository` erstellt eine lokale, auf erlaubte Website-Dateien begrenzte Prüffassung ohne Git-Historie; dieser Export allein lädt nichts hoch.

Konkrete persönliche Betreiber- und Kontaktwerte werden beim Build aus ignorierter Konfiguration beziehungsweise ausdrücklich gesetzter Build-Umgebung ergänzt. Sie gehören nicht in Source, öffentliche Dokumentation oder Git-Historie. Die freigegebenen Werte erscheinen bestimmungsgemäß im statischen Betreiber-, Kontakt- und Datenschutzbereich; die Build-Konfiguration macht diese öffentlich vorgesehenen Angaben nicht geheim. Einrichtung und Pages-Ablauf stehen in [DEPLOYMENT.md](docs/DEPLOYMENT.md). Zugangsdaten, Tokens oder private Signierschlüssel gehören weder in diese Angaben noch in den Build.
