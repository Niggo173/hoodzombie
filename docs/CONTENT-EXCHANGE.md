# Kanonische Launcher-Inhalte übernehmen

Website 1.0.1 verwendet den geprüften öffentlichen ContentFeed v2 für den lokal fertiggestellten Launcher 0.5.1 mit Client/Server 0.9.2 und Installationsrevision migration.1. Die Übernahme wurde mit der abgeschlossenen Launcherübergabe abgeglichen. Der lokale technische Abschluss ersetzt weder persönliche Anmeldung und Spielabnahme noch Minecraft-Dienstfreigabe oder öffentliche Modpackverteilung.

## Eingebundene lokale Quellen

| Datei unter `src/content/imported` | Vertrag und Umfang | SHA-256 der übernommenen Datei |
| --- | --- | --- |
| `gameplay-0.9.2-v2.json` | ContentFeed v2, 137516 Bytes; 7 Meldungen/Patchnotes, 16 FAQ, 6 Anleitungsschritte sowie Wiki, Tasten und Befehle | `3d3960bab2ce85565067b6460f48caf1e73837487bf87c5a81fbabb8b61549dd` |
| `gameplay-0.9.2-reference.json` | Separater Gameplayreferenzvertrag, 122258 Bytes; 8 Siedlungsstufen, 38 Technologien, 77 Katalogeinträge, 6 NPC-Klassen, 3 Fahrzeuge und 5 Rucksackgrößen | `328fb85acdf8e835972165867e2e8198a01a1b5ac3bafd4ec9d5e6d2ab862be7` |

Die Feed-Revision lautet `gameplay-0.9.2-migration.1-launcher-0.5.1`, der belegte Meldungszeitpunkt `2026-12-22T21:25:18Z`. `releaseInfo` trennt Launcher 0.5.1, Client/Server 0.9.2, Minecraft 1.20.1, Forge 47.4.32, Java 17 sowie 37 Client- und 32 Server-JARs. Die interne Core-Metadatenversion 0.9.0 und die unveränderte Brücke 0.9.1 bleiben absichtlich bestehen. Die Dateihashes binden die konkret geprüften öffentlichen Eingaben; sie sind keine neue externe Vertrauensquelle.

Der ContentFeed enthält `schemaVersion:2`, `revision`, `publishedAt`, `releaseInfo`, `items`, `wiki`, `guideSteps`, `keybindings`, `commands` und `faq`. Sprachtexte sind `{de,en}`. `image:null` ist ein gültiger ausdrücklicher Verzicht auf ein Feedbild; das Staging akzeptiert sowohl diesen Wert als auch ein fehlendes Bildfeld. Der Referenzvertrag ist davon getrennt: `schemaVersion:1`, `kind:hoodzombie-gameplay-reference`. Seine lokalisierten Quellenfelder werden von `de_de`/`en_us` auf die Website-Sprachen abgebildet. Geplante Inhalte bleiben als geplant erkennbar.

## Verwendung in der Website

`project.ts` importiert den lokalen v2-Feed direkt und exportiert `projectContentSource`, `news`, `faqs`, `releases` und `guideSteps`. Die sieben kanonischen Meldungen behalten ihre IDs, Daten und Klartextkörper. Nur öffentliche, freigegebene und nicht zukünftige Einträge werden als News angezeigt. `approved` ist eine redaktionelle Freigabe und behauptet keine externe Veröffentlichung. `unlisted` wäre kein Privatheitsschutz. Bilder werden nicht aus dem Feed nachgeladen; lokale geprüfte Projektmotive sind redaktionell zugeordnet.

Die 16 kanonischen FAQ werden um geeignete Websitefragen ergänzt. Identische IDs werden zusammengeführt; die alte inhaltlich doppelte Apfelantwort wird ersetzt. Die sechs `guideSteps` bleiben in Feedform `{id,title:{de,en},body:{de,en}}` verfügbar. Hinweise auf Downloads innerhalb dieser Anleitung beziehen sich auf die lokale Desktopanwendung. Die Website bietet weiterhin keinen öffentlichen Installer.

Die vier kanonischen Gameplay-/Launcher-Patchnotes werden über Produkt und Version in die vorhandene Versionshistorie übernommen. Weitere Websiteartikel und ältere Releaseeinträge bleiben erhalten. Meldungen zu 0.9.0/0.9.1 und ältere redaktionelle Artikel tragen ausdrücklich historischen Kontext; ihre damaligen Aussagen werden nicht als aktueller Launcherstatus ausgegeben. Der aktuelle 0.5.1-Abschluss wird durch die abgeschlossene Übergabe belegt und nicht aus einer Versionszeichenfolge abgeleitet.

`wiki.ts` und `features.ts` verwenden die dazu geprüften Gameplayinformationen. Forschung, Stufen und Katalog dürfen erst nach tatsächlichem Vertragsabgleich als dokumentiert gelten. Forschungsschritt, Kauf, persönliche Marken, Clankasse und geplante Funktionen bleiben fachlich getrennt. Die vollständige Website ist kein Launcher-, Modpack- oder Serverpaket.

Im Troubleshootingtext des Originalfeeds enthalten genau zwei erklärende Sätze, je einer pro Sprache, ein Loopbackbeispiel. Die sichtbare Wikifassung und der getrennte interne Stagingkandidat formulieren ausschließlich diese Sätze ohne das IP-Literal. Es handelt sich nicht um eine private Serveradresse. Die gepinnte JSON-Quelldatei bleibt bytegleich; die abgeleitete Reviewkopie wird gesondert dokumentiert. News, FAQ und Anleitung benötigen diese Redaktion nicht. Ebenso wird die Treibstoffbeschreibung im Wiki anhand des Referenzvertrags präzisiert, ohne dessen unveränderte Rohdaten umzuschreiben. Unbekannte Adressen dürfen nicht pauschal entfernt und anschließend als geprüft behandelt werden.

## Spätere Änderungen prüfen

Eine ausdrücklich ausgewählte neue lokale JSON-Datei kann zunächst vorgemerkt werden:

```sh
node tools/stage-launcher-content.mjs approved-content-v2.json EXPECTED_SHA256
```

Die optionale erwartete SHA-256 bindet die konkret ausgewählte Datei und sollte beim Review angegeben werden. Bei einer ausdrücklich redaktionell abgeleiteten Reviewkopie gilt deren eigener Hash; der ursprüngliche Quellhash bleibt zusätzlich dokumentiert. Das Werkzeug akzeptiert ausschließlich eine reguläre lokale JSON-Datei bis 4 MiB; es lädt keine URL, führt keine Skripte aus und verändert die Quelle nicht. Es prüft bekannte Felder, vollständige Sprachfelder, UTF-8-Bytegrenzen, eindeutige IDs, Versionen, Zeitstempel und auffällige private Daten oder HTML. Unbekannte Vertragsfelder benötigen eine bewusste Adapterprüfung. `image:null` wird akzeptiert; jeder andere Bildwert wird weiterhin abgelehnt und benötigt eine gesonderte lokale Medienfreigabe.

Das Ergebnis liegt ausschließlich unter `artifacts/import-review`: Kandidat und Prüfbericht mit Quellhash und Mengen. Entwürfe, versteckte, unlisted und zukünftige News-/Patchnoteeinträge gelangen nicht in die öffentliche Kandidatenliste. Alle Texte bleiben Klartext. Das Werkzeug ersetzt nicht automatisch die eingebundenen Quellen und setzt keine Veröffentlichung in Gang.

Vor einer Übernahme müssen die neuen Dateien und tatsächlichen Versionsstände mit dem jeweiligen abgeschlossenen Übergabebericht verglichen werden. Anschließend IDs, DE/EN-Aussagen, Tasten als Vorgaben, Wiki-Verweise und historische Einträge prüfen. Erst dann die lokale kanonische Datei und erforderliche Adapter bewusst aktualisieren und die gesamte Website testen. `src/config.ts`, öffentliche Downloads, Authfreigaben und Websiteversion werden nicht automatisch geändert. Niemals einen vollständigen fremden Projektordner übernehmen.

Für einen späteren externen Transport wäre vor dem Parsen eine gesonderte Prüfung des exakt signierten Feeds mit etablierten Bibliotheken und dem unabhängig freigegebenen Content-Vertrauensschlüssel erforderlich. Der lokale Prüfadapter ist kein externer Download- oder Signaturadapter und benötigt keinen privaten Schlüssel.
