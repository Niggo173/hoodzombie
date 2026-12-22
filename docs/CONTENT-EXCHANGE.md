# Spätere Integration des Launcher-Contentexports

Website 1.0.1 verwendet verifizierte, redaktionell aufbereitete Gameplaydaten für 0.9.2 / migration.1. Die vollständige Launcher-Integration 0.5.1 ist weiterhin in Arbeit. Der bisher vorhandene strukturierte Launcherexport beschreibt noch Client 0.9.1 und ersetzt diese Prüfung nicht. Ein aktualisierter Export wird später separat übernommen.

## Bereits unterstützter Austauschvertrag

Der dokumentierte vollständige ContentFeed v2 enthält `schemaVersion:2`, `revision`, `publishedAt`, `releaseInfo`, `items`, `wiki`, `guideSteps`, `keybindings`, `commands` und `faq`. Sprachtexte sind immer `{de,en}`. `releaseInfo` trennt Launcher-, Client- und Serverversion sowie Minecraft, Forge, Java und JAR-Zahlen. Eine Versionszeichenfolge ist weder Live-Status noch Freigabe eines fertigen Launchers.

Ein explizit ausgewählter lokaler JSON-Export kann geprüft werden:

```sh
node tools/stage-launcher-content.mjs approved-content-v2.json EXPECTED_SHA256
```

Die optionale erwartete SHA-256 bindet die konkret ausgewählte Datei. Das Werkzeug akzeptiert ausschließlich eine reguläre lokale JSON-Datei bis 4 MiB; es lädt keine URL, führt keine Skripte aus und verändert die Quelle nicht. Es prüft bekannte Felder, vollständige Sprachfelder, UTF-8-Bytegrenzen, eindeutige IDs, Versionen, Zeitstempel und auffällige private Daten oder HTML. Unbekannte Vertragsfelder werden abgelehnt und benötigen eine bewusste Adapterprüfung. Bilder erfordern eigene lokale Medienfreigabe und werden nicht automatisch geladen.

Das Ergebnis liegt ausschließlich unter `artifacts/import-review`: ein Kandidat und ein Prüfbericht mit Quellhash und Mengen. Entwürfe, versteckte, unlisted und zukünftige News-/Patchnoteeinträge gelangen nicht in die öffentliche Kandidatenliste. `unlisted` ist kein Privatheitsschutz. Geplante Wikiseiten bleiben geplant. Alle Texte bleiben Klartext, nicht ausführbares HTML.

## Bewusster redaktioneller Schritt

Vor Integration müssen Source-/Freigabenachweis und die tatsächlichen Versionsstände mit dem abgeschlossenen Launcherbericht verglichen werden. Ein Export, der `launcherVersion:0.5.1` nennt, schließt die Integration nicht selbst ab. `approved` im Inhaltsfeed ist redaktionelle Freigabe, keine erfolgte externe Veröffentlichung. Ein neuer unbekannter Vertrag oder zusätzliche Installationsrevision darf nicht stillschweigend ignoriert werden.

Anschließend werden vorhandene IDs, deutsche und englische Aussagen, Schlüsselbelegungen als Vorgaben und verwandte Wiki-Verweise abgeglichen. Der geprüfte Kandidat kann dann von Hand in die strukturierten Website-Inhaltsdateien eingearbeitet werden. `src/config.ts`, öffentliche Downloads, Authfreigaben und der Website-Release werden nicht automatisch geändert. Kein vollständiger fremder Projektordner wird übernommen.

Für einen späteren externen Transport wäre vor dem Parsen eine gesonderte Prüfung des exakt signierten Feeds mit etablierten Bibliotheken und dem unabhängig freigegebenen Content-Vertrauensschlüssel erforderlich. Das lokale Prüfwerkzeug ist kein externer Download- oder Signaturadapter und verlangt keinen privaten Schlüssel.
