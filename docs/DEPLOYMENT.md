# Website veröffentlichen und aktualisieren

Das separate öffentliche Repository `Niggo173/hoodzombie` wurde angelegt und enthält bereits die anfängliche Quellfassung mit 82 Website-Payloaddateien. Ziel der ersten Pages-Bereitstellung bleibt `https://niggo173.github.io/hoodzombie/`. Der Workflow wurde für diese Erstveröffentlichung noch nicht ausgeführt: Zuerst werden die neuen Inhalte zum lokal abgeschlossenen Launcher 0.5.1 geprüft und in die Website-Quellfassung übernommen. Diese Anleitung behauptet keine bereits erreichbare Website.

## Kosten und Umfang

GitHub Pages und Actions für dieses öffentliche Repository sind mit GitHub Free kostenlos. Keine Domain, kein Abonnement, kein Backend und keine kostenpflichtige Ressource werden benötigt. Die statische Website enthält keine Launcher-/Modpackdownloads oder privaten Serverdaten. GitHub-Nutzungsbedingungen und Größen-/Bandbreitengrenzen gelten: [Pages-Verfügbarkeit](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site), [Limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits).

## Betreiberangaben ausschließlich beim Build

Die freigegebenen persönlichen Werte gehören weder in Quellcode, Tests, README noch Git-Commits. Lokal stehen sie ausschließlich in der ignorierten `.env.production.local`. Die drei erforderlichen Secrets sind im separaten Repository bereits gesetzt. Sie werden bei Bedarf unter **Settings → Secrets and variables → Actions** gepflegt:

- `HOODZOMBIE_OPERATOR_NAME`: freigegebener vollständiger Name
- `HOODZOMBIE_OPERATOR_ADDRESS`: vollständige freigegebene Postanschrift mit Land
- `HOODZOMBIE_OPERATOR_EMAIL`: freigegebener öffentlicher E-Mail-Kontakt

`src/operator.ts` validiert die Eingaben, ohne Werte zu protokollieren. Nur die statischen Impressums-, Kontakt- und Datenschutzseiten enthalten die Werte im fertigen HTML. Die persönlichen Angaben sind damit öffentlich auf der Website und im zeitweiligen Pages-Buildartefakt, aber nicht Teil der Quellhistorie. Die Build-Secrets sind keine Zugangskennwörter. Sie werden bei jedem Deployment erneut benötigt. [Offizielle Anleitung zu Actions-Secrets](https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-secrets).

Ein Build ohne Angaben bleibt als lokale Vorschau möglich; `build:pages` und der Veröffentlichungscheck verlangen vollständige Angaben. Der Repositoryexport verweigert konkrete Betreiberwerte in seinen Textdateien. `.env.example` enthält ausschließlich leere Schlüsselnamen. Niemals eine echte `.env` hochladen.

## Erstveröffentlichung

1. `npm run check`, `npm run build`, `npm run build:pages`, `npm test` und die relevanten Browserprüfungen durchführen. Alle Dateien/Links müssen für `/hoodzombie/` funktionieren.
2. `npm run export:repository` erstellt unter `publication` eine neue erlaubnisbasierte Quellkopie mit `PUBLICATION-MANIFEST.json` und `SHA256SUMS.txt`. Den tatsächlichen Export und dessen Prüfsummen prüfen. Keine alte private Historie übernehmen.
3. Ausschließlich die geprüften Websiteänderungen aus diesem Export in das bereits bestehende separate Website-Repository übernehmen. `git rev-parse --show-toplevel`, `git ls-files`, Commitumfang und Git-Metadaten vor Push kontrollieren. Für den Git-Autor eine geeignete GitHub-noreply-Adresse verwenden. Den Elternordner niemals hinzufügen; keine private Entwicklungshistorie oder fremde Projekte übernehmen.
4. Die drei bereits gesetzten Build-Secrets erhalten und die Repositoryvariable `PUBLICATION_APPROVED=true` prüfen. `ALLOW_INDEXING=false` beibehalten; `SITE_URL` und `BASE_PATH` können die zentrale Konfiguration überschreiben, sind für das Ziel nicht nötig.
5. Unter **Settings → Pages → Build and deployment → Source** `GitHub Actions` wählen. Kein Branch mit fertigem HTML wird erstellt; so landen die Betreiberwerte nicht in einer öffentlichen Build-Branch-Historie.
6. **Actions → Reviewed website publication → Run workflow**, `confirmation=PUBLISH`. Es gibt keinen automatischen Push-Trigger. Der Workflow prüft Freigaben, Typen/Inhalte und Buildumfang, erzeugt `dist-pages` und lädt ausschließlich diesen statischen Ordner als Pages-Artefakt hoch. [Offizieller Pages-Workflow](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).
7. Erst nach erfolgreichem Deployment die tatsächliche öffentliche Website mit gültigem HTTPS prüfen: DE/EN, alle Direktrouten, Navigation, mobile Ansichten, Wiki/Suche, Galerie, Bilder, 404, Impressum und Datenschutz. Die Indexierungssperre bleibt aktiv. Sie ist keine Zugangssperre.

Der englische Anwendungsbereich liegt unter `/hoodzombie/en/launcher/application/`. Ein erfolgreicher Website-Upload ist keine Minecraft-Dienstfreigabe. Ein Antrag wird nicht automatisch abgesendet.

## Spätere Updates

Inhalte unter `src/content`, Versionsdaten unter `src/config.ts` bearbeiten. Launcher 0.5.1 ist nach abgeschlossener Übergabe lokal fertig mit Client/Server 0.9.2 / migration.1; daraus folgen weder öffentliche Launcherdownloads noch Minecraft-Dienstfreigabe. Für zukünftige Versionen ist jeweils eine eigene abgeschlossene Übergabe erforderlich. `docs/CONTENT-EXCHANGE.md` erklärt die eingebundenen kanonischen Inhalte und den getrennten Review späterer Launcherexporte.

Danach prüfen, neu bauen, einen neuen Quellkandidaten inventarisieren und ausschließlich geprüfte Änderungen in das Website-Repository übernehmen. Die drei persönlichen Build-Werte bleiben unverändert in Secrets. Den manuellen Workflow wie oben ausführen und die öffentliche Website erneut prüfen. Keine Abhängigkeiten, lokalen Belege, Backups oder `.env` committen.

## Lokale Prüfung und Umzug

Domainwurzel: `npm run build`, dann `node tools/serve.mjs --port 4331`. Pages: `npm run build:pages`, dann `node tools/serve.mjs --dir dist-pages --port 4332`. Browsertests mit `TEST_ROOT_URL=http://127.0.0.1:4331`, `TEST_SUBPATH_URL=http://127.0.0.1:4332/hoodzombie` und `TEST_CANONICAL_ORIGIN=https://niggo173.github.io` ausführen. Die Tests verwenden isolierte unsichtbare Browser.

Bei anderem Hosting `SITE_URL` als reine HTTPS-Origin und `BASE_PATH=/` oder passenden Unterpfad setzen und neu bauen. HTML-Verzeichnisindex und `404.html` mit Status 404 ausliefern; keine SPA-Umschreibung. Es wird keine Domain gekauft und keine CNAME-Datei angelegt. `ALLOW_INDEXING=false` bleibt bis zu einer ausdrücklichen Änderung bestehen.
