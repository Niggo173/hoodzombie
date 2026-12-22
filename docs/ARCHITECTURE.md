# Technische Architektur

Astro 7.5.2, TypeScript und eigenes CSS erzeugen die Website vollständig statisch. Die am 20. Dezember 2026 abgefragte stabile npm-Version von Astro ist 7.5.2; Node.js 24.19.0 erfüllt die Engine-Anforderung. Es gibt keinen Produktions-Node-Server und keinen Hostingadapter. [Astro-Dokumentation](https://docs.astro.build/en/guides/deploy/github/).

## Darstellung und Interaktion

Statische Komponenten erzeugen 45 Seiten pro Sprache, dazu den sprachneutralen Einstieg und 404. Artikel und Meldungen erhalten echte eigene Verzeichnisse mit `index.html`; Browser-Neuladen und Direktlinks benötigen keine SPA-Umschreibung. Webserver sollen unbekannte Pfade mit `404.html` und HTTP 404 beantworten.

Ein kleines gebündeltes TypeScript-Modul übernimmt mobile Navigation, lokale Suche, Filter, Effekte und Galerie. Keine React-Hydration, keine externe Such-API, keine Tracker. Alle Texte existieren im HTML; JavaScript erweitert die Interaktion. Die Suche normalisiert Großschreibung, Umlaute und ß und kombiniert lokalisierte Artikeltexte mit deutschen und englischen Suchbegriffen und Titeln. Suchtext und Kategorie bleiben in der lokalen Seiten-URL erhalten.

Die Galerie verwendet das native Dialogelement mit Fokusführung, Escape, Pfeiltasten und Wischgesten. Ohne JavaScript öffnen die Bildlinks die Originalgrafik. News-, FAQ- und Versionsfilter sind additive Funktionen; ohne JavaScript bleibt der vollständige Inhalt lesbar. Die Navigation bleibt ohne JavaScript zugänglich.

## Bilder, Schriften und Bewegung

Die lokal kopierten verlustfreien Projektgrafiken bleiben als Galerieoriginale erhalten. Für das Seitenlayout existieren optimierte WebP-Varianten mit 640/960/1280/1920 Pixeln. Keine Verformung oder Animation des Helikopters. Die vorhandene Launcheraufnahme ist eine tatsächliche Browserfixture mit synthetischem Profil, keine native oder echte Loginaufnahme. Anton und Barlow werden lokal inklusive OFL-Lizenzen ausgeliefert.

Acht kleine CSS-Glutpartikel bilden die dezente Atmosphäre. IntersectionObserver pausiert sie außerhalb des sichtbaren Bereichs, Page Visibility bei inaktiven Tabs. OS-Reduktionswunsch und der gespeicherte Effektschalter deaktivieren Bewegung. Es gibt keinen dauerhaften JavaScript-Renderloop, kein Audio und kein automatisch gestartetes Video.

## Konfiguration und Grenzen

`src/config.ts` enthält ausschließlich öffentlich geeignete Werte. `SITE_URL` und `BASE_PATH` kommen aus `.env` oder Prozessumgebung. Die Basis wird zentral für Navigation, Assets, Sprachlinks, Sitemap und Canonical verwendet. Ohne öffentliche Origin gibt es keine erfundene Canonical-Adresse. `ALLOW_INDEXING=false` liefert noindex und Disallow unabhängig von der öffentlichen Erreichbarkeit.

Downloads haben einen eigenen Schalter. Ein aktivierter Download benötigt öffentlichen Projektmodus, freigegebene Datensätze, HTTPS-Link und SHA-256. Es gibt keine EXE im Website-Build. Communitylinks bleiben ohne Freigabe vollständig aus dem erzeugten HTML. Serverstatus bleibt deaktiviert; ein zukünftiger freigegebener öffentlicher Adapter muss vor Aktivierung implementiert und geprüft werden. Der Build verweigert hierfür einen unvollständigen Schalter. Niemals eine private Spielserveradresse als Ersatz verwenden.

Websiteveröffentlichung und öffentliche Spielerverteilung sind getrennte Entscheidungen. Eine öffentlich lesbare Informationswebsite darf weiter eine private Spielgruppe beschreiben. Der Wechsel zur öffentlichen Spielphase erfordert neben Konfiguration freigegebene Inhalte und redaktionell angepasste Hinweise.

## Erweiterungspunkte

Content bleibt unabhängig von Design und Hosting. Ein späteres lokales CMS kann dieselben Typen bedienen. Öffentlicher Status, Statistiken, Karte und Konten wären getrennte Dienste mit eigenem Datenvertrag, Datenschutz und Freigabe. Sie werden erst nach tatsächlicher Implementierung in der Navigation verlinkt. Die Website ist keine Modpackquelle, kein Launcher-Updatehost und kein Gameserver.

## Isolation

Eigene Git-Wurzel und Abhängigkeiten ausschließlich in diesem Verzeichnis. Websiteprozesse und eigene Testbrowser werden getrennt gestartet; fremde Prozesse werden nicht angehalten. Buildwerkzeuge erlauben nur Ausgabeunterverzeichnisse innerhalb der Website. Der Repositoryexport kopiert eine ausdrückliche Dateiliste; Testergebnisse, interne Quellenberichte, lokale Einstellungen, Abhängigkeiten und Git-Historie sind ausgeschlossen. Vor Upload ist auch die tatsächliche Historie des späteren separaten Repositories zu prüfen.

## Inhaltsstand 1.0.1

Aktueller Gameplaystand ist 0.9.2 mit migration.1, lokal produktiv installiert. Der abgeschlossene Launcher 0.5.0 integriert bisher Client 0.9.1 für Server 0.9.0; die separate vollständige 0.9.2-Integration in 0.5.1 ist noch nicht abgeschlossen. Ein zukünftiger strukturierter Launcherexport wird ausschließlich über den lokalen v2-Prüfadapter vorgemerkt und redaktionell geprüft. Versionen und Freigaben werden dadurch nicht automatisch geändert.

Sprach- und Effektpräferenzen enthalten keine ID und gelten maximal 30 Tage nach Nutzerwahl; Legacywerte werden einmalig begrenzt, blockierter Speicher bleibt toleriert. Nightfall, Outbreak und Logo haben eine ausdrückliche öffentliche Projektfreigabe mit dokumentierter ChatGPT-Herkunft; die tatsächliche historische Browseraufnahme bleibt davon getrennt. Betreiber-/Kontaktangaben sind weiterhin nicht freigegeben.
