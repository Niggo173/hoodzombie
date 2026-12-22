# Inhalte pflegen

Alle öffentlichen Inhalte stehen lokal unter `src/content`. Die TypeScript-Typen in `types.ts` geben die Website-Struktur vor. Geprüfte kanonische JSON-Dateien liegen unter `src/content/imported`; ihre Verträge sind in [CONTENT-EXCHANGE.md](CONTENT-EXCHANGE.md) beschrieben. Ein Redaktionssystem oder eine externe Datenbank wird nicht benötigt. Neue Inhalte immer in beiden Sprachen eintragen und anschließend `Build-Website.cmd` verwenden.

| Inhalt | Datei | Wichtige Felder |
| --- | --- | --- |
| Wiki | `wiki.ts` | stabile `id`, Kategorie, Status, DE/EN-Titel, Kurztext, Abschnitte, Suchwörter und verwandte IDs |
| Features | `features.ts` | Titel, Kurztext, Detail, Status, gültige `wikiId` |
| FAQ, News, Patchnotes, Anleitung | `project.ts` | kanonische Feed-Einträge plus redaktionelle Ergänzungen, tatsächliche Daten/Versionen, getrenntes Produkt |
| Kanonischer Inhalt | `imported/gameplay-0.9.2-v2.json` | ContentFeed v2: 7 Meldungen, 16 FAQ, 6 Anleitungsabschnitte; nicht manuell umschreiben |
| Gameplayreferenz | `imported/gameplay-0.9.2-reference.json` | separater Referenzvertrag für Forschung, Stufen, Katalog und Gameplaydetails |
| Galerie | `gallery.ts` | lokale Bilddatei, kleine Vorschau, Abmessungen, Art und wahre Herkunft |
| Systemanforderungen, Datenschutz, Anwendung | `information.ts` | vollständige und geprüfte DE/EN-Fassung |
| Projekt, Downloads, externe Links, Status | `src/config.ts` | ausschließlich freigegebene öffentliche Angaben |

## Wiki und Versionsstände

Kategorien sind `getting-started`, `survival`, `equipment`, `vehicles`, `community`, `progression` und `troubleshooting`. Kategorienamen stehen in `src/i18n.ts`. Die Gruppierung bleibt lesbar; innerhalb der Kategorien bilden Artikel die Unterthemen und verlinken sich über `related`.

`documented` bezeichnet den anhand der freigegebenen Gameplaydaten dokumentierten Stand 0.9.2 / migration.1. `development` bedeutet noch laufende Entwicklung, `planned` lediglich geplante Inhalte. Launcher 0.5.1 ist nach abgeschlossener Übergabe lokal fertig und integriert Client 0.9.2 für Server 0.9.2: Minecraft 1.20.1, Forge 47.4.32, Java 17, 37 Client- und 32 Server-JARs. Die interne Core-Metadatenversion 0.9.0 und die unveränderte Brücke 0.9.1 sind kein Paketversionsfehler. Launcher 0.5.0 mit Client 0.9.1/Server 0.9.0 ist historisch. Bei einer neuen Zuordnung müssen Statusbeschriftung, Projektkonfiguration und Quellenhinweise gemeinsam geprüft werden. Lokale technische Freigabe, menschlicher Spieltest und öffentliche Veröffentlichung sind unterschiedliche Aussagen.

Die Wiki-Suche durchsucht den lokalisierten Volltext sowie beide Titel/Kurztexte und gemeinsame DE/EN-Suchwörter. Neue Artikel brauchen deshalb auch natürliche Synonyme: beispielsweise `helicopter`, `Helikopter`, `AH-6`. Keine internen Serveradressen oder private Befehlsausgaben in Suchdaten übernehmen. Alle `related`- und `wikiId`-Verweise werden geprüft.

## News und Patchnotes

`project.ts` exportiert weiterhin `news`, `faqs` und `releases`; `guideSteps` enthält die sechs kanonischen Anleitungsschritte. Die sieben freigegebenen Feed-Meldungen erhalten eigene News-URLs. Nur öffentliche, freigegebene und nicht zukünftige Einträge werden angezeigt. Der Body wird als Klartext in Absätze getrennt; er enthält kein ausführbares HTML. Datum und ID bleiben erhalten. Die Startseite verwendet die ersten drei nach Datum und festgelegter Priorität.

Die 16 kanonischen FAQ werden mit Websitefragen zu Installation, Lizenz, privater Gruppe, Datenschutz und Fehlersuche ergänzt. Identische IDs werden nicht doppelt exportiert; die ältere Apfel-FAQ wird durch die kanonische Antwort ersetzt. Die sechs Anleitungsschritte werden direkt aus dem geprüften lokalen Feed übernommen. Dort genannte Downloads sind Bereiche der lokalen Desktopanwendung und kein öffentlicher Download dieser Website.

Zusätzliche redaktionelle Meldungen bleiben mit ihrem ursprünglichen Datum bestehen und tragen sichtbaren Archivkontext. Die Meldungen zu 0.9.0 und Client 0.9.1 sind historisch, auch wenn sie im aktuellen Feed enthalten sind. Frühere Planungs- und Nachtragshinweise innerhalb eines archivierten Artikels beschreiben ihren damaligen Zeitpunkt. Keine Communityereignisse, Spielerzahlen oder tatsächlichen Veröffentlichungen erfinden.

Releases haben `product: gameplay | launcher | website`. Änderungen werden getrennt als `added`, `changed`, `fixed` und `known` gespeichert. Die vier kanonischen Patchnote-Einträge werden über Produkt und Version mit den vorhandenen Historieneinträgen verbunden; ältere Ergänzungen bleiben erhalten. Ein Feed-Datum dokumentiert die Versionsmeldung und behauptet keine öffentliche Auslieferung. Ist auch kein Meldungsdatum belegt, bleibt `date` weg. `status` beschreibt wahrheitsgemäß lokale Entwicklung, technische Freigabe oder spätere bestätigte Veröffentlichung. Website 1.0.1 bleibt die vorbereitete erste Pages-Veröffentlichung; die bloße Existenz des öffentlichen Quellrepositories ist kein erfolgreiches Pages-Deployment.

## Medien

Freigegebene Dateien nach `public/assets` kopieren. Originale in fremden Projekten niemals ändern. Kleine responsive Varianten erstellen, Bildmetadaten und sichtbare Inhalte auf Privates prüfen. Nightfall und Outbreak ausdrücklich als KI-generierte Konzeptgrafiken mit ChatGPT-Herkunft beschriften. Die Betreiberfreigabe gilt für Website und zugehöriges Website-Repository. Die tatsächliche Browseraufnahme mit synthetischem Profil bleibt historischer Stand 0.4.0. Ohne freigegebene echte Ingameaufnahme keine erfundene Spielscreenshot-Kategorie anbieten. Schriftlizenzen unter `public/assets/*-OFL.txt` erhalten.

## Sicherer lokaler Import

Der vollständige lokale ContentFeed v2 für Launcher 0.5.1 wurde gegen die abgeschlossene Übergabe geprüft und übernommen. Für spätere Fassungen dient der bewusst nur lokal vormerkende [v2-Prüfadapter](CONTENT-EXCHANGE.md) als Review-Eingang. Ein alter 0.9.1-Export oder eine neue Versionsnummer allein dürfen den aktuellen Websiteinhalt und den Launcherstatus nicht automatisch ändern. Der kanonische Quelldatensatz wird als geprüfte Datei ersetzt, statt seine Texte in mehreren Dateien unabhängig zu ändern.

Der Import übernimmt niemals komplette fremde Dokumentationsverzeichnisse. Eine Person stellt vorher eine ausdrücklich für öffentliche Inhalte geprüfte JSON-Liste im gleichen Inhaltsschema bereit. Beispiel:

```sh
node tools/import-content.mjs approved-wiki.json wiki
node tools/import-content.mjs approved-patchnotes.json releases
```

Das Werkzeug liest ausschließlich die benannte reguläre JSON-Datei bis 512 KiB, prüft Sprache, IDs, Feldumfang und auffällige private Daten und legt einen Vorschlag ausschließlich unter `artifacts/import-review` ab. Es verändert die Quelle und die öffentlichen Inhaltsdateien nicht. Der Vorschlag wird anschließend inhaltlich geprüft und von Hand in die passende TypeScript-Datei übertragen. Keine automatische Freigabe oder Veröffentlichung durch einen Import. Ungeprüfte interne Dokumente und rohe Screenshots gehören weder nach `src` noch nach `public`.

## Abschluss einer Änderung

`npm run check`, `npm run build`, `npm test` ausführen; betroffene Seiten in DE und EN sowie mobil prüfen. Bei interaktiven Änderungen Browserprüfungen wiederholen. Vor einer Veröffentlichung auch Export, Rechtsangaben und Freigabestatus prüfen.
