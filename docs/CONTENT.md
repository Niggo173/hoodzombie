# Inhalte pflegen

Alle öffentlichen Inhalte stehen lokal unter `src/content`. Die TypeScript-Typen in `types.ts` geben die Struktur vor. Ein Redaktionssystem oder externe Datenbank wird nicht benötigt. Neue Inhalte immer in beiden Sprachen eintragen und anschließend `Build-Website.cmd` verwenden.

| Inhalt | Datei | Wichtige Felder |
| --- | --- | --- |
| Wiki | `wiki.ts` | stabile `id`, Kategorie, Status, DE/EN-Titel, Kurztext, Abschnitte, Suchwörter und verwandte IDs |
| Features | `features.ts` | Titel, Kurztext, Detail, Status, gültige `wikiId` |
| FAQ, News, Patchnotes | `project.ts` | bilinguale Felder, tatsächliche Daten/Versionen, getrenntes Produkt |
| Galerie | `gallery.ts` | lokale Bilddatei, kleine Vorschau, Abmessungen, Art und wahre Herkunft |
| Systemanforderungen, Datenschutz, Anwendung | `information.ts` | vollständige und geprüfte DE/EN-Fassung |
| Projekt, Downloads, externe Links, Status | `src/config.ts` | ausschließlich freigegebene öffentliche Angaben |

## Wiki und Versionsstände

Kategorien sind `getting-started`, `survival`, `equipment`, `vehicles`, `community`, `progression` und `troubleshooting`. Kategorienamen stehen in `src/i18n.ts`. Die Gruppierung bleibt lesbar; innerhalb der Kategorien bilden Artikel die Unterthemen und verlinken sich über `related`.

`documented` bezeichnet den anhand der freigegebenen Gameplaydaten dokumentierten Stand 0.9.2 / migration.1. `development` bedeutet noch laufende Entwicklung, `planned` lediglich geplante Inhalte. Launcher 0.5.0 integriert bisher Client 0.9.1 für Server 0.9.0; Launcher 0.5.1 ist noch nicht abgeschlossen. Wenn sich diese Zuordnung ändert, müssen die Statusbeschriftung in `i18n.ts`, Projektkonfiguration und Quellenhinweise gemeinsam geprüft werden. Lokale technische Freigabe, menschlicher Spieltest und öffentliche Veröffentlichung sind unterschiedliche Aussagen.

Die Wiki-Suche durchsucht den lokalisierten Volltext sowie beide Titel/Kurztexte und gemeinsame DE/EN-Suchwörter. Neue Artikel brauchen deshalb auch natürliche Synonyme: beispielsweise `helicopter`, `Helikopter`, `AH-6`. Keine internen Serveradressen oder private Befehlsausgaben in Suchdaten übernehmen. Alle `related`- und `wikiId`-Verweise werden geprüft.

## News und Patchnotes

News sind redaktionelle Projektmeldungen. Ein Datum dokumentiert die Meldung, nicht automatisch ein Release. Keine Communityereignisse oder Spielerzahlen erfinden. Neue Meldungen in gewünschter Reihenfolge eintragen; die Startseite verwendet die ersten drei.

Releases haben `product: gameplay | launcher | website`. Änderungen werden getrennt als `added`, `changed`, `fixed` und `known` gespeichert. Ist ein Veröffentlichungsdatum nicht belegt, bleibt `date` weg. `status` beschreibt wahrheitsgemäß lokale Entwicklung, technische Freigabe oder spätere bestätigte Veröffentlichung.

## Medien

Freigegebene Dateien nach `public/assets` kopieren. Originale in fremden Projekten niemals ändern. Kleine responsive Varianten erstellen, Bildmetadaten und sichtbare Inhalte auf Privates prüfen. Nightfall und Outbreak ausdrücklich als KI-generierte Konzeptgrafiken mit ChatGPT-Herkunft beschriften. Die Betreiberfreigabe gilt für Website und zugehöriges Website-Repository. Die tatsächliche Browseraufnahme mit synthetischem Profil bleibt historischer Stand 0.4.0. Ohne freigegebene echte Ingameaufnahme keine erfundene Spielscreenshot-Kategorie anbieten. Schriftlizenzen unter `public/assets/*-OFL.txt` erhalten.

## Sicherer lokaler Import

Für den späteren vollständigen Launcherexport ist zusätzlich der bewusst nur lokal vormerkende [v2-Prüfadapter](CONTENT-EXCHANGE.md) vorbereitet. Ein alter 0.9.1-Export oder eine neue Versionsnummer allein dürfen den aktuellen Websiteinhalt und den Status von Launcher 0.5.1 nicht automatisch ändern.

Der Import übernimmt niemals komplette fremde Dokumentationsverzeichnisse. Eine Person stellt vorher eine ausdrücklich für öffentliche Inhalte geprüfte JSON-Liste im gleichen Inhaltsschema bereit. Beispiel:

```sh
node tools/import-content.mjs approved-wiki.json wiki
node tools/import-content.mjs approved-patchnotes.json releases
```

Das Werkzeug liest ausschließlich die benannte reguläre JSON-Datei bis 512 KiB, prüft Sprache, IDs, Feldumfang und auffällige private Daten und legt einen Vorschlag ausschließlich unter `artifacts/import-review` ab. Es verändert die Quelle und die öffentlichen Inhaltsdateien nicht. Der Vorschlag wird anschließend inhaltlich geprüft und von Hand in die passende TypeScript-Datei übertragen. Keine automatische Freigabe oder Veröffentlichung durch einen Import. Ungeprüfte interne Dokumente und rohe Screenshots gehören weder nach `src` noch nach `public`.

## Abschluss einer Änderung

`npm run check`, `npm run build`, `npm test` ausführen; betroffene Seiten in DE und EN sowie mobil prüfen. Bei interaktiven Änderungen Browserprüfungen wiederholen. Vor einer Veröffentlichung auch Export, Rechtsangaben und Freigabestatus prüfen.
