import type { FAQ, NewsArticle, Release } from './types';

/** Public editorial summaries only. Provenance and review notes stay in docs. */
export const faqs: FAQ[] = [
  {
    id: 'what-is-hoodzombie', category: 'general',
    question: { de: 'Was ist HoodZombie?', en: 'What is HoodZombie?' },
    answer: {
      de: 'HoodZombie ist ein unabhängiges kooperatives Zombie-Survival-Projekt für Minecraft: Java Edition mit Forge. Verlassene Städte, Medizin, Rekruten, Forschung und Fahrzeuge verbinden sich zu einer gemeinsamen Überlebenswelt. Aktuell richtet sich das Projekt an eine private, eingeladene Spielgruppe.',
      en: 'HoodZombie is an independent cooperative zombie survival project for Minecraft: Java Edition with Forge. Abandoned cities, medical systems, recruits, research and vehicles form a shared survival world. It is currently intended for a private group of invited players.',
    },
  },
  {
    id: 'join', category: 'general',
    question: { de: 'Kann ich dem Server beitreten?', en: 'Can I join the server?' },
    answer: {
      de: 'Die Spielgruppe ist zurzeit privat und einladungsbasiert. Es gibt keine öffentliche Registrierung, Warteliste oder frei zugängliche Serveradresse. Eingeladene Spieler erhalten passende Informationen direkt vom Projektbetreiber.',
      en: 'The group is currently private and invitation-only. There is no public registration, waiting list or publicly advertised server address. Invited players receive the relevant details directly from the project owner.',
    },
  },
  {
    id: 'license', category: 'launcher',
    question: { de: 'Brauche ich Minecraft: Java Edition?', en: 'Do I need Minecraft: Java Edition?' },
    answer: {
      de: 'Ja. Jeder Spieler benötigt ein eigenes Microsoft-Konto mit aktuell gültigem, vom Dienst bestätigtem Spielrecht für Minecraft: Java Edition und einem gültigen Java-Profil. Der Launcher ersetzt keine Lizenz und umgeht keine Prüfung. Ein gültiges Abonnement wird anhand der tatsächlichen Spielberechtigung bewertet.',
      en: 'Yes. Each player needs their own Microsoft account with a current service-confirmed entitlement to Minecraft: Java Edition and a valid Java profile. The launcher does not provide a licence or bypass entitlement checks. A valid subscription is assessed through the entitlement actually confirmed by the service.',
    },
  },
  {
    id: 'download', category: 'launcher',
    question: { de: 'Wo kann ich den Launcher herunterladen?', en: 'Where can I download the launcher?' },
    answer: {
      de: 'Diese Website bietet weiterhin keinen öffentlichen Installer an. Der abgeschlossene lokale Launcherstand ist 0.5.0 mit integriertem Client 0.9.1. Die vollständige Integration von Gameplay 0.9.2 mit Installationsrevision migration.1 wird separat für Launcher 0.5.1 entwickelt und ist hier noch nicht als fertig freigegeben. Minecraft-Dienstfreigabe und persönliche Anmeldung bleiben ausstehend. Ein späterer Download benötigt eine ausdrücklich freigegebene Version mit Systemhinweisen und passenden SHA-256-Prüfsummen.',
      en: 'This website still offers no public installer. The completed local launcher version is 0.5.0 with client 0.9.1 integrated. Full integration of gameplay 0.9.2 with installer revision migration.1 is separate work for launcher 0.5.1 and is not presented here as complete. Minecraft Services approval and personal sign-in remain pending. A future download requires an explicitly approved version with system information and matching SHA-256 checksums.',
    },
  },
  {
    id: 'approval', category: 'launcher',
    question: { de: 'Ist die Microsoft-Anmeldung schon freigegeben?', en: 'Has Microsoft sign-in been approved yet?' },
    answer: {
      de: 'Die eigene öffentliche Anwendung wurde am 20. Dezember 2026 registriert und geprüft. Die Minecraft-Dienstfreigabe ist ein eigener, weiterhin offener Schritt; ein Review-Antrag wurde nicht eingereicht. Der direkte Anmeldeweg bleibt auch in Launcher 0.5.0 gesperrt. Eine neue Launcher- oder Gameplayversion erteilt keine Dienstfreigabe und beweist keinen persönlichen Microsoft-Login.',
      en: 'The project’s own public-client application was registered and checked on 20 December 2026. Minecraft Services approval is a separate step and remains pending; no review application has been submitted. Direct sign-in remains disabled in launcher 0.5.0 as well. A new launcher or gameplay version does not grant service approval or establish a personal Microsoft sign-in.',
    },
  },
  {
    id: 'installation', category: 'launcher',
    question: { de: 'Wie ist die spätere Installation vorgesehen?', en: 'How is installation intended to work?' },
    answer: {
      de: 'Nach einer ausdrücklich freigegebenen Bereitstellung sollen eingeladene Spieler den passenden Windows-Launcher installieren, eine eigene HoodZombie-Instanz vorbereiten und die freigegebene Modpackversion prüfen lassen. Minecraft-, Forge- und Java-Komponenten werden aus erlaubten Quellen bezogen. Eine echte Anmeldung und ein Serverbeitritt sind getrennte Schritte; diese Website installiert oder startet kein Spiel.',
      en: 'Once a release has been explicitly approved for distribution, invited players are intended to install the appropriate Windows launcher, prepare a dedicated HoodZombie instance and verify the approved modpack version. Minecraft, Forge and Java components are obtained from permitted sources. Actual sign-in and joining a server are separate steps; this website does not install or launch the game.',
    },
  },
  {
    id: 'requirements', category: 'technical',
    question: { de: 'Welche Systemvoraussetzungen gelten?', en: 'What are the system requirements?' },
    answer: {
      de: 'Der native Launcher richtet sich an Windows 10/11 x64 mit WebView2. Der geprüfte Launcher-Integrationsstand verwendet Minecraft 1.20.1, Forge 47.4.32 und Java 17. Internetzugriff und ausreichend freier Speicher sind nötig. Eine belastbare Mindest-GPU, feste Downloadgröße oder garantierte Bildrate sind noch nicht ermittelt; die Anforderungen des Modpacks müssen im tatsächlichen Spiel geprüft werden.',
      en: 'The native launcher targets Windows 10/11 x64 with WebView2. The verified launcher integration uses Minecraft 1.20.1, Forge 47.4.32 and Java 17. Internet access and sufficient free storage are required. A validated minimum GPU, fixed download size or guaranteed frame rate has not yet been established; modpack requirements need to be assessed in actual gameplay.',
    },
  },
  {
    id: 'memory', category: 'technical',
    question: { de: 'Wie viel Arbeitsspeicher soll ich zuweisen?', en: 'How much memory should I allocate?' },
    answer: {
      de: 'Der Launcher berücksichtigt lokale Hardware und Reserven für Windows. Seine konservativen Regeln empfehlen bei 8 GB Gesamtspeicher höchstens 3 GB, bei 16 GB höchstens 4 GB und auf stärkeren Geräten höchstens 6 GB für die Instanz. Manuelle Einstellungen bleiben erhalten. Diese Regeln sind keine Leistungsbenchmarks und garantieren keine flüssige Bildrate auf jedem PC.',
      en: 'The launcher considers local hardware and leaves headroom for Windows. Its conservative rules recommend at most 3 GB for the instance on an 8 GB system, at most 4 GB on a 16 GB system and at most 6 GB on more capable systems. Manual settings are preserved. These rules are not performance benchmarks and do not guarantee a smooth frame rate on every PC.',
    },
  },
  {
    id: 'versions', category: 'technical',
    question: { de: 'Warum werden unterschiedliche Versionsnummern angezeigt?', en: 'Why are different version numbers listed?' },
    answer: {
      de: 'Website 1.0.1, Launcher und Gameplay haben getrennte Versionsstände. Der abgeschlossene Launcher 0.5.0 integriert Client 0.9.1 mit gezielter Kompatibilität zum damaligen Gameplay-Server 0.9.0. Der bisherige Gameplayclient und Server sind inzwischen lokal auf 0.9.2 mit Installationsrevision migration.1 aktualisiert. Die vollständige Übernahme dieses Stands in Launcher 0.5.1 ist parallele Entwicklung und noch nicht als abgeschlossen bestätigt. Frühere 0.8.0-Angaben bleiben als historische Rückfallstände erhalten.',
      en: 'Website 1.0.1, the launcher and gameplay have separate versions. The completed launcher 0.5.0 integrates client 0.9.1 with specific compatibility for the server version used at that time, gameplay 0.9.0. The existing gameplay client and server have since been updated locally to 0.9.2 with installer revision migration.1. Full adoption in launcher 0.5.1 is parallel development and has not been confirmed complete. Earlier 0.8.0 references are retained as historical fallback versions.',
    },
  },
  {
    id: 'updates', category: 'launcher',
    question: { de: 'Wie funktionieren Updates, Reparatur und Rollback?', en: 'How do updates, repair and rollback work?' },
    answer: {
      de: 'Launcher 0.5.0 prüft signierte Releaseangaben, Dateigrößen und SHA-256. Er unterstützt fortsetzbare Übertragungen, gezielte Reparatur und vollständige private Profilsicherungen für einen bewusst gewählten Restore. Der aktuelle lokale Identitätshinweis bleibt auch bei vollständiger Wiederherstellung erhalten; eine alte Sicherung ersetzt ihn nicht. Persönliche Optionen und unbekannte Dateien werden nicht pauschal gelöscht. Der signierte Launcherupdater ist für installierte NSIS-Versionen vorbereitet und lokal geprüft; portable EXEs werden manuell ersetzt. Produktive HTTPS-Quellen und die öffentliche Verteilung sind noch nicht eingerichtet.',
      en: 'Launcher 0.5.0 verifies signed release information, file sizes and SHA-256. It supports resumable transfers, targeted repair and complete private profile snapshots for a deliberately selected restore. The current local identity hint is preserved even during a full restore; an older snapshot does not replace it. Personal options and unknown files are not removed by blanket clean-up. The signed launcher updater is prepared and locally tested for installed NSIS versions; portable executables are replaced manually. Production HTTPS sources and public distribution have not yet been configured.',
    },
  },
  {
    id: 'migration-revision', category: 'technical',
    question: { de: 'Was bedeutet 0.9.2 mit Installationsrevision migration.1?', en: 'What does 0.9.2 with installer revision migration.1 mean?' },
    answer: {
      de: 'Die Gameplayversion bleibt 0.9.2. migration.1 ist eine gesonderte Korrektur der Installationsregeln, keine neue Modsammlung oder Preisänderung. Sie erhält genau bekannte vorhandene Hordes-Anpassungen und eine bereits passende Rucksackkonfiguration; unbekannte Änderungen stoppen zur Prüfung. Das korrigierte Bundle und seine Prüfsummen gehören zusammen. Nur auf die Versionsnummer zu schauen oder fehlende Vorgabedateien zu ergänzen reicht deshalb nicht. Die bisherige Gameplayinstallation ist damit lokal aktualisiert; der entsprechende native Launcherpfad ist noch Gegenstand von 0.5.1.',
      en: 'The gameplay version remains 0.9.2. migration.1 is a separate correction to installation rules, rather than a new mod set or price change. It preserves specifically recognised existing Hordes customisations and an already matching backpack configuration; unknown changes stop for review. The corrected bundle and its checksums belong together. Looking only at the version number or adding missing defaults is therefore insufficient. The existing gameplay installation has been updated locally with this revision; the corresponding native launcher path is still part of the 0.5.1 work.',
    },
  },
  {
    id: 'infection-cure', category: 'general',
    question: { de: 'Heilen goldene Äpfel die Zombieinfektion?', en: 'Do golden apples cure the zombie infection?' },
    answer: {
      de: 'Nein. Normale und verzauberte goldene Äpfel sollen weder die Infektion heilen noch Apfelimmunität gewähren. Das vorgesehene Gegenmittel wird über das Medizinmenü regulär angewendet und verbraucht eine Dosis. Eisenrüstung erhöht den dokumentierten nativen Widerstand, macht aber nicht vollständig immun. Verbrauch und Neustart wurden im abgegrenzten 0.9.2-Test nachgewiesen; der aktuelle produktive Installationsbericht ist ein getrennter Konfigurations- und Erhaltungsnachweis, kein neuer persönlicher Behandlungstest.',
      en: 'No. Ordinary and enchanted golden apples are not intended to cure infection or grant apple immunity. The designated antidote is applied normally through the medical menu and consumes one dose. Iron armour increases the documented native resistance but does not provide complete immunity. Consumption and restart behaviour were demonstrated in the isolated 0.9.2 test; the current production installation report is separate evidence of configuration and preservation, not a new personal treatment test.',
    },
  },
  {
    id: 'profile-restore', category: 'privacy',
    question: { de: 'Ersetzt eine Profilsicherung meinen neuesten Skin-Hinweis?', en: 'Does a profile snapshot replace my latest skin hint?' },
    answer: {
      de: 'Nein. Der aktuelle persönliche Ordner hoodzombie-client/ bleibt im abgeschlossenen Launcherstand 0.5.0 bei Update, Reparatur und vollständigem Restore physisch unangetastet. Auch ungültige oder unbekannte Hinweise und das aktuelle Fehlen des Ordners werden erhalten. Vollständige Sicherungen enthalten persönliche Daten, bleiben privat und sind keine Modpackdownloads. Nach einem Restore sind aktuelle Releasefreigabe, Anmeldung und Kompatibilität vor einem späteren Spielstart erneut zu prüfen.',
      en: 'No. In the completed launcher 0.5.0 implementation, the current personal hoodzombie-client/ directory remains physically untouched during updates, repair and full restore. Invalid or unknown hints, and the directory’s current absence, are preserved too. Complete snapshots contain personal data, remain private and are not modpack downloads. After a restore, current release approval, authentication and compatibility must be checked again before a later game launch.',
    },
  },
  {
    id: 'profiles', category: 'privacy',
    question: { de: 'Ist meine Skin-Vorschau eine Anmeldung?', en: 'Does my skin preview mean I am signed in?' },
    answer: {
      de: 'Nein. Lokale Spielerprofile und Skins dienen der Personalisierung. Öffentliche Java-Profil- und Texturdaten können für die Vorschau abgerufen und lokal zwischengespeichert werden. Ein Skin, Name oder lokaler Clienthinweis beweist kein Spielrecht. Der direkte Spielstart benötigt die gesondert authentifizierte Identität und eine aktuelle Berechtigungsprüfung.',
      en: 'No. Local player profiles and skins are cosmetic. Public Java profile and texture data can be retrieved and cached locally for previews. A skin, name or local client hint does not prove entitlement. Direct gameplay requires a separately authenticated identity and a current entitlement check.',
    },
  },
  {
    id: 'passwords', category: 'privacy',
    question: { de: 'Erfasst HoodZombie mein Microsoft-Passwort?', en: 'Does HoodZombie collect my Microsoft password?' },
    answer: {
      de: 'Der vorbereitete native Anmeldeweg öffnet den Systembrowser für Microsoft und verwendet Authorization Code mit PKCE. HoodZombie besitzt kein Microsoft-Passwortformular und verwendet kein eingebettetes Client-Secret oder eine fremde Client-ID. Andere Launcher-Konten oder gespeicherte Sitzungen werden nicht importiert. Die Anmeldung ist bis zur erforderlichen Dienstfreigabe deaktiviert.',
      en: 'The prepared native sign-in flow opens Microsoft in the system browser and uses Authorization Code with PKCE. HoodZombie has no Microsoft password form and uses neither an embedded client secret nor another application’s client ID. Accounts and stored sessions from other launchers are not imported. Sign-in is disabled until the required service approval is granted.',
    },
  },
  {
    id: 'tokens', category: 'privacy',
    question: { de: 'Wo werden Anmeldedaten verarbeitet?', en: 'Where are sign-in credentials processed?' },
    answer: {
      de: 'Der vorbereitete Launcher speichert Refresh-Tokens im eigenen Bereich der Windows-Anmeldedatenverwaltung. Access-Tokens werden im nativen Speicher gehalten; der Minecraft-Access-Token muss beim Start an den lokalen Java-Spielprozess übergeben werden. Tokens gehören nicht in Launcheroberfläche, Logs oder Diagnoseexporte. Mods im selben Spielprozess und Programme mit ausreichenden Rechten im selben Windows-Kontext sind keine isolierte Sicherheitsgrenze.',
      en: 'The prepared launcher stores refresh tokens under its own namespace in Windows Credential Manager. Access tokens are held in native memory; the Minecraft access token must be passed to the local Java game process at launch. Tokens are excluded from the launcher UI, logs and diagnostic exports. Mods in the same game process and programs with sufficient privileges in the same Windows context are not an isolated security boundary.',
    },
  },
  {
    id: 'server-status', category: 'technical',
    question: { de: 'Warum sehe ich keine Spielerzahl oder Server-IP?', en: 'Why is there no player count or server IP?' },
    answer: {
      de: 'Es existiert noch keine freigegebene öffentliche Statusquelle. Die Website zeigt deshalb den tatsächlichen Projektmodus „private Spielgruppe“ statt erfundener Livewerte. Ein späterer Minecraft-Protokollstatus könnte Erreichbarkeit und Spielerzahlen melden, beweist aber keine Forge- oder Modpackkompatibilität.',
      en: 'There is no approved public status source yet. The website therefore shows the actual project mode, a private player group, instead of invented live figures. A future Minecraft protocol status could report availability and player counts, but it would not prove Forge or modpack compatibility.',
    },
  },
  {
    id: 'troubleshooting', category: 'technical',
    question: { de: 'Was tun bei Installations- oder Startproblemen?', en: 'What should I do if installation or launch fails?' },
    answer: {
      de: 'Zuerst den tatsächlich freigegebenen Versionsstand, verfügbaren Speicher und Netzwerkzugriff prüfen. Verwende die gezielte Dateiprüfung beziehungsweise Reparatur des Launchers und gib dem Betreiber den sichtbaren Fehlercode. Teile keine Passwörter, OAuth-Links, Tokens oder ungeprüften vollständigen Spiel-Logs. Ein gestarteter Java-Prozess ist noch kein bestätigter Welteintritt.',
      en: 'First check the actually approved version, available storage and network access. Use the launcher’s targeted verification or repair and share the displayed error code with the project owner. Do not share passwords, OAuth links, tokens or unreviewed full game logs. A running Java process is not confirmation that the game has entered a world.',
    },
  },
  {
    id: 'website-data', category: 'privacy',
    question: { de: 'Gibt es auf der Website Konten oder Tracking?', en: 'Does the website have accounts or tracking?' },
    answer: {
      de: 'Die Website ist statisch und benötigt kein Benutzerkonto. Sie enthält kein eigenes Analyse- oder Marketingtracking. Sprache und Atmosphärenwahl können lokal im Browser gespeichert werden; die Wiki-Suche läuft lokal. Die Datenschutzhinweise erläutern die Datenverarbeitung beim vorgesehenen GitHub-Pages-Betrieb. Die freigegebenen verantwortlichen Angaben und Kontaktmöglichkeiten stehen im Betreiber-, Kontakt- und Datenschutzbereich.',
      en: 'The website is static and requires no user account. It contains no first-party analytics or marketing tracking. Language and atmosphere preferences can be stored locally in the browser, and wiki search runs locally. The privacy information explains data processing for the intended GitHub Pages deployment. Approved operator details and contact methods are provided in the operator, contact and privacy sections.',
    },
  },
];

export const news: NewsArticle[] = [
  {
    id: 'gameplay-092-migration1', date: '2026-12-22', category: 'development', art: 'outbreak',
    title: { de: 'Gameplay 0.9.2: lokal installiert, Bestand erhalten', en: 'Gameplay 0.9.2: installed locally, existing data preserved' },
    summary: {
      de: 'Der bestehende Gameplayclient und Server sind lokal auf 0.9.2 mit Installationsrevision migration.1 aktualisiert. Der separate Launcher folgt einem eigenen Integrationsauftrag.',
      en: 'The existing gameplay client and server have been updated locally to 0.9.2 with installer revision migration.1. The separate launcher has its own integration work.',
    },
    sections: {
      de: [
        { heading: 'Aktueller dokumentierter Stand', paragraphs: ['Diese Einordnung vom 22. Dezember 2026 basiert auf dem abgeschlossenen lokalen Installationsbericht. Client und Gameplayserver verwenden 0.9.2 mit der gesonderten Installationsrevision migration.1. Die Grundlage bleibt Minecraft 1.20.1, Forge 47.4.32 und Java 17 mit 37 Client- und 32 Server-JARs.', 'Die Revision ändert gegenüber dem ursprünglichen 0.9.2-Paket keine Runtime-JARs und kein Balancing. Die Client-Brücke bleibt Version 0.9.1. Eine Modmetadata kann ihre historische interne Versionsnummer behalten; maßgeblich sind der gewählte Paketstand und seine gebundenen Dateien.'] },
        { heading: 'Bekannte Anpassungen gezielt erhalten', paragraphs: ['Die erste Installationsprüfung stoppte an vorhandenen Projektanpassungen, die der ursprüngliche Fingerprintkatalog noch nicht kannte. Die getrennte Korrektur erhält genau belegte Hordes-Dateien und die bereits passende native Rucksackkonfiguration. Andere unbekannte Änderungen bleiben ein Grund zum Anhalten.', 'Die drei Infektionsregeln bleiben eindeutig: vorgesehenes Gegenmittel zur Heilung, keine normale oder verzauberte Goldapfelimmunität und additive Rüstungswerte unter vollständiger Immunität. Bewusste Hordenmischungen und übrige Optionen werden nicht pauschal durch Vorlagen ersetzt.'] },
        { heading: 'Installation ist keine persönliche Spielsitzung', paragraphs: ['Der Installationsbericht dokumentiert einen regulären nativen Start und die Prüfung des tatsächlich vorhandenen Bestands. Bestehende Welt, Berechtigungen und tatsächliche gespeicherte Inhalte wurden mit dem Ausgangszustand verglichen. Leere oder nicht vorhandene Bestände werden nicht als neue Nichtleer-Erhaltstests ausgegeben.', 'Minecraft wurde für diese produktive Übernahme nicht als persönliche Spielsitzung geöffnet. Login, sichtbare Darstellung, echte Tasten, Ton und Spielgefühl bleiben persönliche Abnahmepunkte. Ein Serverhandshake ist weder ein Spielerbeitritt noch eine allgemeine Forge-Kompatibilitätsgarantie.'] },
        { heading: 'Launcher 0.5.1 bleibt eine getrennte Entwicklung', paragraphs: ['Der abgeschlossene separate Launcherstand ist 0.5.0 mit integriertem Client 0.9.1 und gezielter Kompatibilität zum damaligen Server 0.9.0. Seine vollständige Übernahme der neuen 0.9.2-Migrationsregeln wird parallel für 0.5.1 entwickelt und ist noch nicht als fertig bestätigt.', 'Ein bloßes Ergänzen fehlender Vorgaben reicht für bestehende Profile nicht aus. Eine abgeschlossene Launcherübergabe muss Import, Bestandsmigration, unbekannte Änderungen, Reparatur und vollständige Wiederherstellung einschließlich des aktuellen lokalen Identitätshinweises selbst nachweisen. Öffentliche Downloads oder eine Minecraft-Dienstfreigabe entstehen dadurch nicht.'] },
      ],
      en: [
        { heading: 'The current documented state', paragraphs: ['This update, reviewed on 22 December 2026, is based on the completed local installation report. The client and gameplay server use 0.9.2 with the separate installer revision migration.1. The foundation remains Minecraft 1.20.1, Forge 47.4.32 and Java 17, with 37 client and 32 server JARs.', 'The revision changes neither runtime JARs nor balancing compared with the original 0.9.2 package. The client bridge remains at version 0.9.1. A mod’s internal metadata may retain its historical version number; the selected package and its bound files are authoritative.'] },
        { heading: 'Preserving recognised customisations', paragraphs: ['The initial installation check stopped at existing project customisations that the original fingerprint catalogue did not recognise. The separate correction preserves specifically identified Hordes files and an already matching native backpack configuration. Other unknown changes still cause a stop.', 'The three infection rules remain clear: the designated antidote provides the cure, ordinary and enchanted golden apples grant no immunity, and additive armour values stay below complete immunity. Deliberate horde mixes and other options are not replaced wholesale with templates.'] },
        { heading: 'An installation is not a personal play session', paragraphs: ['The installation report documents a normal native startup and checks of the actual existing installation. The existing world, permissions and real stored contents were compared with the starting state. Empty or absent data is not presented as a new preservation test of populated inventories.', 'Minecraft was not opened for a personal play session during this production update. Sign-in, visible rendering, actual keys, sound and game feel remain personal acceptance tasks. A server handshake is neither a player join nor a general guarantee of Forge compatibility.'] },
        { heading: 'Launcher 0.5.1 remains separate development', paragraphs: ['The completed separate launcher version is 0.5.0, integrating client 0.9.1 with specific compatibility for the server version used at that time, 0.9.0. Full adoption of the new 0.9.2 migration rules is parallel work for 0.5.1 and has not been confirmed complete.', 'Merely adding missing defaults is insufficient for existing profiles. A completed launcher handoff must independently demonstrate import, existing-data migration, handling of unknown changes, repair and full restore while preserving the current local identity hint. This does not enable public downloads or grant Minecraft Services approval.'] },
      ],
    },
  },
  {
    id: 'launcher-050-client-091', date: '2026-12-22', category: 'launcher', art: 'nightfall',
    title: { de: 'Launcher 0.5.0: Client 0.9.1 ist integriert', en: 'Launcher 0.5.0: client 0.9.1 is integrated' },
    summary: {
      de: 'Einordnung des abgeschlossenen lokalen Launcherstands: echte Clientpakete, fortsetzbare Übertragungen und vollständige private Profilsicherungen. Kein öffentlicher Download und keine freie Anmeldung.',
      en: 'A review of the completed local launcher version: actual client packages, resumable transfers and complete private profile snapshots. No public download or enabled direct sign-in.',
    },
    sections: {
      de: [
        { heading: 'Ein abgeschlossener lokaler Integrationsstand', paragraphs: ['Die Einordnung vom 22. Dezember 2026 fasst den vorhandenen Abschlussbericht zusammen; sie kündigt keine neue öffentliche Auslieferung an. Launcher 0.5.0 integriert den abgeschlossenen Client 0.9.1 mit seiner unveränderten Brücke. Die signierte Kompatibilitätsangabe erlaubt das konkrete Paar mit Gameplay-Server 0.9.0.', 'Das war die abgeschlossene Launcherintegration. Der inzwischen produktiv lokal installierte Gameplaystand 0.9.2 mit Installationsrevision migration.1 ist eine eigene Migration für den parallel entwickelten Launcher 0.5.1.'] },
        { heading: 'Updates mit einem nachvollziehbaren Rückweg', paragraphs: ['Der bestehende Updatekern wurde um fortsetzbare Übertragungen, Pause und Abbruch, Releasepflichten sowie signierte Inhalte und Wartungsinformationen ergänzt. Eine lokale Kandidatenprüfung und Freigabe im Publisher ist von einer tatsächlichen externen Veröffentlichung getrennt.', 'Vor Pack- oder Policymutationen werden vollständige private Profilsicherungen angelegt. Beim bewusst bestätigten Restore bleibt der aktuelle lokale Identitätsordner unangetastet, auch wenn seine Dateien ungültig oder unbekannt sind oder er gerade fehlt. Nach dem Restore sind vor einem Spielstart wieder die aktuelle Freigabe und übrigen Voraussetzungen zu prüfen.'] },
        { heading: 'Was vorbereitet ist und was offen bleibt', paragraphs: ['Der signierte Launcherupdater wurde für installierte NSIS-Versionen mit isolierten lokalen Testprodukten geprüft. Portable EXEs werden bewusst manuell ersetzt. Daraus folgt keine allgemeine Windows-Installer-Selbstheilung und keine Zusage für Stromausfälle.', 'Produktive öffentliche Quellen und Vertrauenskonfiguration für Freunde sind noch nicht eingerichtet. Die eigene Microsoft-App ist registriert, die Minecraft-Dienstfreigabe bleibt ausstehend und der direkte Login gesperrt. Die technische Installation und synthetische Profilprüfungen sind keine persönliche Anmeldung oder Spielsitzung.'] },
      ],
      en: [
        { heading: 'A completed local integration baseline', paragraphs: ['This review, dated 22 December 2026, summarises the existing completion report; it does not announce a new public distribution. Launcher 0.5.0 integrates the completed 0.9.1 client and its unchanged bridge. The signed compatibility statement permits the specific pairing with gameplay server 0.9.0.', 'That is the completed launcher integration. Gameplay 0.9.2 with installer revision migration.1, now installed locally in production, requires its own migration in the launcher 0.5.1 work being developed in parallel.'] },
        { heading: 'Updates with a traceable route back', paragraphs: ['The existing update core gained resumable transfers, pause and cancel, release requirements, signed content and maintenance information. Local candidate testing and approval in the publisher remain separate from actual external publication.', 'Complete private profile snapshots are created before pack or policy mutations. A deliberately confirmed restore leaves the current local identity directory untouched, even if its files are invalid or unknown, or the directory is absent. Current approval and the other launch prerequisites must be checked again after restoring.'] },
        { heading: 'What is prepared and what remains pending', paragraphs: ['The signed launcher updater was tested for installed NSIS versions using isolated local test products. Portable executables are deliberately replaced manually. This does not establish general Windows installer self-repair or a power-loss guarantee.', 'Production public sources and trust configuration for friends have not yet been set up. The project’s own Microsoft app is registered, but Minecraft Services approval remains pending and direct sign-in stays disabled. Technical installation and synthetic profile checks are not a personal sign-in or play session.'] },
      ],
    },
  },
  {
    id: 'launcher-04-status', date: '2026-12-20', category: 'launcher', art: 'nightfall',
    title: { de: 'Ein eigener Launcher. Ein klarer nächster Schritt.', en: 'Our own launcher. A clear next step.' },
    summary: {
      de: 'Archivmeldung vom 20. Dezember 2026: Launcher 0.4.0 bereitet eine eigene Instanz und einen eigenen Microsoft-Anmeldeweg vor. Die damalige Modpackbasis war 0.8.0.',
      en: 'Archive report from 20 December 2026: launcher 0.4.0 prepares a dedicated instance and its own Microsoft sign-in flow. Its modpack baseline at that time was 0.8.0.',
    },
    sections: {
      de: [
        { heading: 'Archiv: Stand dieser Meldung', paragraphs: ['Die folgenden Aussagen beschreiben den ursprünglichen Stand vom 20. Dezember 2026. Inzwischen ist Launcher 0.5.0 mit Client 0.9.1 abgeschlossen; die vollständige 0.9.2-Integration wird separat für 0.5.1 entwickelt. Die Minecraft-Dienstfreigabe bleibt weiterhin ausstehend.'] },
        { heading: 'Vorbereitung in einer eigenen Instanz', paragraphs: ['HoodZombie Launcher bündelt die Vorbereitung von Java, Forge und dem freigegebenen Modpack. Signierte Manifeste, Dateiprüfung, gezielte Reparatur und Rollback sollen eingeladenen Spielern eine nachvollziehbare Installation ermöglichen. Der geprüfte Integrationsstand verwendet Modpack 0.8.0 mit Minecraft 1.20.1, Forge 47.4.32 und Java 17.', 'Die technischen Nachweise betreffen Komponenteninstallation und Startlogik. Sie sind kein behaupteter erfolgreicher persönlicher Microsoft-Login oder Serverbeitritt.'] },
        { heading: 'Registriert ist noch nicht freigegeben', paragraphs: ['Die eigene öffentliche Microsoft-Anwendung wurde am 20. Dezember 2026 registriert und geprüft. Die Minecraft-Dienstfreigabe ist ein eigener, noch offener Schritt. Ein Review-Antrag wurde noch nicht eingereicht; der direkte Anmeldeweg bleibt gesperrt.', 'Die vorhandenen 0.4.0-Auslieferungsdateien stammen aus einem Build vor dieser Registrierung. Eine spätere genehmigte Konfiguration benötigt einen neuen Build und persönliche Tests. Auf dieser Website wird aktuell kein Installer verteilt.'] },
        { heading: 'Kontrolle über Identität und Daten', paragraphs: ['Die vorgesehene Anmeldung läuft über den Microsoft-Systembrowser mit Authorization Code und PKCE. Eine lokale Skin-Vorschau ersetzt keine authentifizierte Identität oder Spielberechtigung.', 'Refresh-Tokens sind für den eigenen Windows-Credential-Manager-Bereich vorgesehen. Der Minecraft-Access-Token wird beim Start an den lokalen Java-Spielprozess übergeben und nicht in die Launcheroberfläche oder Diagnoseexporte aufgenommen.'] },
      ],
      en: [
        { heading: 'Archive: the state described in this report', paragraphs: ['The following statements describe the original position on 20 December 2026. Launcher 0.5.0 with client 0.9.1 has since been completed; full 0.9.2 integration is separate work for 0.5.1. Minecraft Services approval remains pending.'] },
        { heading: 'Preparation in a dedicated instance', paragraphs: ['HoodZombie Launcher brings together preparation of Java, Forge and the approved modpack. Signed manifests, file verification, targeted repair and rollback are designed to give invited players a traceable installation process. The verified integration uses modpack 0.8.0 with Minecraft 1.20.1, Forge 47.4.32 and Java 17.', 'The technical evidence covers component installation and launch logic. It is not a claim of a successful personal Microsoft sign-in or server join.'] },
        { heading: 'Registration and approval are separate', paragraphs: ['The project’s own Microsoft public-client application was registered and checked on 20 December 2026. Minecraft Services approval is a separate step and remains pending. No review application has been submitted, and direct sign-in remains disabled.', 'The existing 0.4.0 distribution files were built before registration. A future approved configuration requires a new build and personal testing. No installer is currently distributed on this website.'] },
        { heading: 'Identity and data handling', paragraphs: ['The intended sign-in flow uses Microsoft in the system browser with Authorization Code and PKCE. A local skin preview cannot replace an authenticated identity or entitlement.', 'Refresh tokens are intended for the application’s own Windows Credential Manager namespace. The Minecraft access token is passed to the local Java game process at launch and is excluded from the launcher UI and diagnostic exports.'] },
      ],
    },
  },
  {
    id: 'field-report-09', date: '2026-12-20', category: 'development', art: 'outbreak',
    title: { de: 'Feldterminal, Expeditionen und ein neuer Clientstand', en: 'A field terminal, expeditions and a new client version' },
    summary: {
      de: 'Archivmeldung vom 20. Dezember 2026: Der lokale Gameplayzweig 0.9 ergänzt grafische Menüs, Rucksäcke und physische Missionen. Client 0.9.1 fügt einen begrenzten lokalen Profilhinweis hinzu.',
      en: 'Archive report from 20 December 2026: the local 0.9 gameplay branch adds graphical menus, backpacks and physical missions. Client 0.9.1 adds a limited local profile hint.',
    },
    sections: {
      de: [
        { heading: 'Archiv: ursprüngliche Freigabe und spätere Integration', paragraphs: ['Diese Meldung bleibt als damaliger Stand erhalten. Der Client 0.9.1 wurde anschließend in Launcher 0.5.0 integriert. Der bisherige Gameplayclient und Server sind inzwischen lokal auf 0.9.2 mit Installationsrevision migration.1 aktualisiert; dessen separate vollständige Launcherintegration ist noch offen.'] },
        { heading: 'Mehr Orientierung im Spiel', paragraphs: ['Das eigene Feldterminal bündelt unter anderem Charakter, Clan, Forschung, Medizin, Personal, Missionen und Garage. Rucksäcke ergänzen einen eigenen Rückenplatz, während fünf physische Missionstypen konkrete Ziele und gespeicherte Teilnahmen verwenden.', 'Drei kleine eigene Beuteorte schaffen eine erste Grundlage für medizinische Stationen, Werkstattdepots und Forschungsrelais. Sie ersetzen keine vollständige neue Stadtgenerierung. Persönliche Lootr-Inventare gibt es nur in ausdrücklich eigenen markierten Truhen; normale Stadttruhen bleiben gemeinsame Behälter.'] },
        { heading: 'Technisch lokal freigegeben', paragraphs: ['Der Gameplay-Bericht dokumentiert die technische lokale Freigabe von 0.9.0. Der Folgestand Client 0.9.1 ergänzt ausschließlich die Launcher-Brücke; der Gameplay-Serverstand bleibt 0.9.0.', 'Das ist keine öffentliche Veröffentlichung und keine automatische Übernahme in den separaten Launcher. Dessen geprüfte Integration bleibt zunächst Modpack 0.8.0. Die gemeinsame persönliche Spielrunde, hörbare Audioausgabe, Bedienung und längere Leistungstests bleiben offene Abnahmen.'] },
        { heading: 'Eine kosmetische Brücke', paragraphs: ['Nach einem erfolgreichen Beitritt kann die neue Client-Brücke einen kleinen lokalen Hinweis mit Java-Name, UUID und Beitrittszeit schreiben. Der Launcher kann diesen Hinweis nach ausdrücklichem Opt-in für die Darstellung verwenden; eine manuelle Auswahl hat Vorrang.', 'Die Datei enthält keine Zugangsdaten und ist weder Anmeldung noch Lizenznachweis. Die vollständige gemeinsame Endprüfung von Brücke, Profilauswahl und Skinanzeige im separaten Launcher steht noch aus.'] },
      ],
      en: [
        { heading: 'Archive: original approval and subsequent integration', paragraphs: ['This report is retained as a record of the position at that time. Client 0.9.1 was subsequently integrated into launcher 0.5.0. The existing gameplay client and server have now been updated locally to 0.9.2 with installer revision migration.1; its separate full launcher integration remains pending.'] },
        { heading: 'A clearer view of the game', paragraphs: ['The custom field terminal brings together character, clan, research, medicine, personnel, missions and the garage, among other areas. Backpacks add a dedicated back slot, while five physical mission types use concrete objectives and recorded participation.', 'Three small custom points of interest establish a foundation for medical stations, workshop depots and research relays. They do not replace full new city generation. Personal Lootr inventories exist only in explicitly marked custom chests; ordinary city chests remain shared containers.'] },
        { heading: 'Approved for local technical use', paragraphs: ['The gameplay report documents technical local approval of 0.9.0. The subsequent 0.9.1 client adds only the launcher bridge; the gameplay server remains at 0.9.0.', 'This is not a public release or automatic integration into the separate launcher. Its verified integration remains modpack 0.8.0 for now. A shared personal play session, audible sound output, controls and longer performance tests remain pending.'] },
        { heading: 'A cosmetic bridge', paragraphs: ['After a successful join, the new client bridge can write a small local hint containing the Java name, UUID and join time. The launcher can use that hint for display after an explicit opt-in; manual selection takes priority.', 'The file contains no credentials and is neither authentication nor proof of entitlement. Shared end-to-end validation of the bridge, profile selection and skin display in the separate launcher is still pending.'] },
      ],
    },
  },
  {
    id: 'nightfall-identity', date: '2026-12-20', category: 'development', art: 'nightfall',
    title: { de: 'Nightfall: die visuelle Identität von HoodZombie', en: 'Nightfall: HoodZombie’s visual identity' },
    summary: {
      de: 'Archivmeldung zur Gestaltung: Eine brennende Stadt, kaltes Nachtlicht und der Helikopter im Zentrum. Das bestehende Projektmotiv prägt Launcher und Website.',
      en: 'An archive report on the design: a burning city, cold night light and a helicopter at its centre. The existing project artwork shapes the launcher and website.',
    },
    sections: {
      de: [
        { heading: 'Eine gemeinsame Bildsprache', paragraphs: ['Seit Launcher 0.3.1 ist Nightfall das feste Standardmotiv neuer Konfigurationen. Dunkle Grün- und Anthrazittöne, warmes Orange und gebrochenes Weiß verbinden die Oberfläche mit der nächtlichen Stadt. Outbreak bleibt das alternative Sonnenuntergangsmotiv.', 'Die Website greift diese vorhandene Identität auf. Die Motive werden als Projektgrafiken bezeichnet, nicht als Screenshots eines tatsächlich gespielten Szenarios. Die dargestellte Helikopterbewaffnung ist kein Versprechen für verfügbare Gameplay-Funktionen; der dokumentierte aktive AH-6 ist unbewaffnet.'] },
        { heading: 'Atmosphäre mit Rücksicht', paragraphs: ['Die Bildkomposition bleibt statisch. Dezente Vordergrundeffekte dürfen die Lesbarkeit unterstützen, aber weder Helikopter noch Stadt verformen. Eine abgeschaltete Atmosphäre und die Systemeinstellung für reduzierte Bewegung gehören zur Bedienung.', 'Es gibt keine automatisch abgespielte Musik, erzwungenen Introfilme oder fremden Spielgrafiken als Platzhalter.'] },
        { heading: 'Ein Projekt in privater Entwicklung', paragraphs: ['HoodZombie ist ein unabhängiges Projekt für eine eingeladene Gruppe. Diese Informationswebsite bereitet eine nachvollziehbare Vorstellung des Spiels und seiner Launcher-Anwendung vor. Sie eröffnet keinen öffentlichen Serverzugang und schaltet keine Downloads oder Anmeldung frei.'] },
      ],
      en: [
        { heading: 'A shared visual language', paragraphs: ['Since launcher 0.3.1, Nightfall has been the fixed default artwork for new configurations. Dark green and charcoal, warm orange and off-white connect the interface with the city at night. Outbreak remains the alternative sunset scene.', 'The website carries that existing identity forward. The scenes are labelled as project artwork, rather than screenshots of an actual gameplay session. The helicopter armament shown in the artwork is not a promise of available gameplay features; the documented active AH-6 is unarmed.'] },
        { heading: 'Considered atmosphere', paragraphs: ['The composition stays static. Restrained foreground effects can support the atmosphere without distorting the helicopter or city. An atmosphere toggle and respect for the system’s reduced-motion preference are part of the experience.', 'There is no automatically played music, mandatory introductory film or artwork from other games used as a placeholder.'] },
        { heading: 'A project in private development', paragraphs: ['HoodZombie is an independent project for an invited group. This information website prepares a clear introduction to the game and its launcher application. It does not open a public server or enable downloads or sign-in.'] },
      ],
    },
  },
];

export const releases: Release[] = [
  {
    id: 'gameplay-092-migration1', product: 'gameplay', version: '0.9.2',
    status: { de: 'Lokal produktiv installiert · Installationsrevision migration.1', en: 'Installed locally in production · installer revision migration.1' },
    added: {
      de: ['Vollständiger zusammengehöriger Hordes-Seed mit 38 Dateien und gezielter Bestandsmigration.', 'Zusammengehörige Windows-Werkzeuge für Installation, Update und kohärente private Sicherungen.'],
      en: ['Complete, coherent Hordes seed with 38 files and targeted migration of existing installations.', 'Matching Windows tools for installation, updates and coherent private backups.'],
    },
    changed: {
      de: ['Bestehender Gameplayclient und Server lokal auf 0.9.2 mit Revision migration.1 aktualisiert; 37 Client- und 32 Server-JARs.', 'migration.1 erhält genau bekannte Hordes-Anpassungen und eine bereits passende Rucksackkonfiguration; unbekannte Änderungen stoppen.', 'Keine zusätzlichen Runtime-JARs oder neuen Preise durch die Installationskorrektur. Die Client-Brücke bleibt unverändert 0.9.1.', 'Bestehende Welt und tatsächliche gespeicherte Inhalte wurden bei der produktiven Übernahme mit dem Ausgangszustand verglichen.'],
      en: ['Existing gameplay client and server updated locally to 0.9.2 with revision migration.1; 37 client and 32 server JARs.', 'migration.1 preserves specifically recognised Hordes customisations and an already matching backpack configuration; unknown changes cause a stop.', 'The installation correction adds no runtime JARs or new prices. The client bridge remains unchanged at 0.9.1.', 'The existing world and actual stored contents were compared with the starting state during production adoption.'],
    },
    fixed: {
      de: ['Bezahlte NPC-Ausrüstung wird über den eigenen Roster zurückgegeben, auch wenn der native Ownerstatus verloren ging. Historisch verlorene Gegenstände oder tote NPCs werden nicht rückwirkend ersetzt.', 'Geprüfte Escort-Wartezustände und montierter Cargo-Zugriff korrigiert.', 'Konkrete TaCZ-/Minimap-Überlagerung und lange deutsche/englische Wundlabels korrigiert.', 'Native Hordes-Neuerzeugung setzt die vorgesehenen Infektionsregeln nicht mehr auf unerwünschte Defaults zurück: Gegenmittel-only, keine Goldapfelimmunität, Rüstung unter voller Immunität.'],
      en: ['Paid NPC equipment is returned through the project’s own roster even if native owner status was lost. Historically lost items or dead NPCs are not replaced retroactively.', 'Corrected the tested escort waiting states and mounted cargo access.', 'Corrected the specific TaCZ/minimap overlap and lengthy German and English wound labels.', 'Native Hordes regeneration no longer replaces the intended infection rules with unwanted defaults: antidote-only cure, no golden-apple immunity, armour below complete immunity.'],
    },
    known: {
      de: ['Die produktive Installation ist kein persönlicher Login oder neuer Spielerbeitritt. Sichtbare Darstellung, echte Tasten/Ton, AH-6-Richtungssteuerung und konkrete NPC-Distanz-/Zielwechsel bleiben persönliche Abnahmepunkte.', 'Ein normaler Spieler-Missionsabbruch ist weiterhin nicht implementiert. Preise bleiben vorläufige Testwerte.', 'Vollständige native Übernahme in den separaten Launcher wird für 0.5.1 entwickelt und ist noch nicht als abgeschlossen bestätigt.', 'Kein öffentlicher Download und keine neue Minecraft-Dienstfreigabe.'],
      en: ['The production installation is not a personal sign-in or new player join. Visible rendering, actual keys and sound, AH-6 directional control and specific NPC range and target changes remain personal acceptance tasks.', 'Normal player-initiated mission cancellation remains unimplemented. Prices remain provisional test values.', 'Full native adoption in the separate launcher is being developed for 0.5.1 and has not been confirmed complete.', 'No public download or new Minecraft Services approval.'],
    },
  },
  {
    id: 'launcher-050', product: 'launcher', version: '0.5.0',
    status: { de: 'Abgeschlossener lokaler Stand · Client 0.9.1 integriert', en: 'Completed local version · client 0.9.1 integrated' },
    added: {
      de: ['Releaseverwaltung mit verpflichtenden oder optionalen Updates, Mindestversionen und gezielten Sperren.', 'Fortsetzbare Downloads mit Pause, Abbruch und abschließender vollständiger Dateiprüfung.', 'Signierte Inhalts- und Wartungsdokumente mit getrennten Vertrauensrollen.', 'Vollständige private Profilsicherungen mit bewusst bestätigter Wiederherstellung.', 'Vorbereiteter signierter Launcherupdater für installierte NSIS-Versionen; portable EXEs bleiben manuell austauschbar.'],
      en: ['Release management with mandatory or optional updates, minimum versions and targeted blocks.', 'Resumable downloads with pause, cancellation and final verification of complete files.', 'Signed content and maintenance documents with separate trust roles.', 'Complete private profile snapshots with deliberately confirmed restoration.', 'Prepared signed launcher updater for installed NSIS versions; portable executables remain manually replaceable.'],
    },
    changed: {
      de: ['Abgeschlossener echter Client 0.9.1 einschließlich unveränderter Brücke integriert; gezielte Kompatibilität zum damaligen Gameplay-Server 0.9.0.', 'Persönliche Tasten und Optionen bleiben erhalten; aktuelle lokale Identitätsdateien bleiben bei Update, Reparatur und vollständigem Restore physisch unangetastet.', 'Nach vollständigem Restore wird vor einem späteren Spielstart eine erneute aktuelle Freigabeprüfung verlangt.', 'DE/EN-Anleitung, Wiki, Tasten, Befehle und FAQ verwenden den strukturierten lokalen 0.9.1-Inhaltsstand.'],
      en: ['Integrated the completed actual 0.9.1 client, including the unchanged bridge, with specific compatibility for the server version used at that time, gameplay 0.9.0.', 'Personal keybindings and options are preserved; current local identity files remain physically untouched during updates, repair and full restore.', 'A full restore requires a fresh current release check before a later game launch.', 'German and English guides, wiki, controls, commands and FAQ use the structured local 0.9.1 content baseline.'],
    },
    fixed: {
      de: ['Zuvor verwaltete persönliche Vorgabedateien können aus der Verwaltung entlassen werden und ihre tatsächlichen Bytes behalten.', 'Restoreprüfung verwendet das tatsächlich installierte Manifest und behandelt unterbrochene Transaktionen vor der Verifikation.', 'Mehrfachstart, Downloadfortsetzung und Versionsbindung wurden im dokumentierten lokalen Abschluss nachgebessert.'],
      en: ['Formerly managed personal default files can leave management while retaining their actual bytes.', 'Restore verification uses the actually installed manifest and handles interrupted transactions before verification.', 'Multiple-start handling, transfer resumption and version binding were refined in the documented local completion work.'],
    },
    known: {
      de: ['Der neuere produktiv lokale Gameplaystand 0.9.2 / migration.1 ist eine gesonderte Integration für 0.5.1.', 'Produktive öffentliche Quellen, reale Minecraft-Dienstfreigabe und persönliche Login-/Spielabnahme fehlen weiterhin.', 'Lokale signierte Testinstallation und synthetische Profilprüfungen sind keine reale persönliche Anmeldung oder Spielsitzung.', 'Kein universeller automatischer Windows-Installerrollback und keine allgemeine Stromausfallgarantie.'],
      en: ['The newer locally deployed gameplay version 0.9.2 / migration.1 requires separate integration for 0.5.1.', 'Production public sources, actual Minecraft Services approval and personal sign-in and gameplay acceptance are still pending.', 'Local signed test installation and synthetic profile checks are not a real personal sign-in or play session.', 'No universal automatic Windows installer rollback or general power-loss guarantee.'],
    },
  },
  {
    id: 'launcher-051-development', product: 'launcher', version: '0.5.1',
    status: { de: 'Parallele Entwicklung · vollständige 0.9.2-Integration noch offen', en: 'Parallel development · full 0.9.2 integration pending' },
    added: { de: [], en: [] }, changed: { de: [], en: [] }, fixed: { de: [], en: [] },
    known: {
      de: ['Entwicklungsziel ist die vollständige Übernahme von Gameplay 0.9.2 mit Installationsrevision migration.1 in den bestehenden nativen Launcherpfad.', 'Fingerprintgebundene Hordes-Migration, eng begrenzte Erhaltungsregeln, Unknown-Stop und die Unterscheidung derselben Paketversion mit neuer Installationsrevision müssen im eigenen Launcherauftrag nachgewiesen werden.', 'Noch kein abgeschlossener Übergabe- oder Freigabenachweis für diesen Stand. Keine fertigen 0.5.1-Funktionen, Binärdateien oder Testergebnisse werden hier behauptet.'],
      en: ['The development target is full adoption of gameplay 0.9.2 with installer revision migration.1 in the existing native launcher path.', 'Fingerprint-bound Hordes migration, narrowly scoped preservation rules, stopping on unknown changes and distinguishing a new installer revision of the same package version require evidence from the separate launcher work.', 'No completed handoff or approval evidence for this version yet. This entry does not claim finished 0.5.1 features, binaries or test results.'],
    },
  },
  {
    id: 'website-101', product: 'website', version: '1.0.1',
    status: { de: 'Für GitHub Pages vorbereitet · Veröffentlichung freigegeben', en: 'Prepared for GitHub Pages · publication authorised' },
    added: {
      de: ['Aktuelle Einordnung von Gameplay 0.9.2 / migration.1, abgeschlossenem Launcher 0.5.0 und paralleler 0.5.1-Entwicklung.', 'Neue DE/EN-Projektmeldungen und FAQ zu Bestandsmigration, Infektionsregeln und privaten Profilsicherungen.', 'Betreiber-, Kontakt- und Datenschutzbereiche mit ausdrücklich zur Veröffentlichung freigegebenen Angaben.'],
      en: ['Current explanation of gameplay 0.9.2 / migration.1, the completed launcher 0.5.0 and parallel 0.5.1 development.', 'New German and English reports and FAQ covering migration, infection rules and private profile snapshots.', 'Operator, contact and privacy sections containing details explicitly approved for publication.'],
    },
    changed: {
      de: ['Ältere News und Versionsstände bleiben mit ihrem ursprünglichen Zeitpunkt und ausdrücklichem Archivkontext erhalten.', 'Die vom Eigentümer für öffentliche Verwendung bestätigten Projektmotive werden als KI-generierte Konzeptgrafiken eingeordnet; tatsächliche Oberflächenaufnahmen bleiben getrennt.'],
      en: ['Older news and version entries retain their original dates and explicit archive context.', 'Project artwork confirmed by the owner for public use is identified as AI-generated concept art; actual interface captures remain distinct.'],
    },
    fixed: {
      de: ['0.8.0 und Launcher 0.4.0 werden nicht mehr als alleiniger aktueller Integrationsstand ausgegeben.'],
      en: ['Modpack 0.8.0 and launcher 0.4.0 are no longer presented as the sole current integration baseline.'],
    },
    known: {
      de: ['Für die Bereitstellung über den geprüften manuellen GitHub-Pages-Workflow vorbereitet.', 'Keine öffentlichen Launcherdownloads, Websitekonten oder privaten Serverdaten; keine behauptete Minecraft-Dienstfreigabe.'],
      en: ['Prepared for deployment through the reviewed manual GitHub Pages workflow.', 'No public launcher downloads, website accounts or private server details; no claimed Minecraft Services approval.'],
    },
  },
  {
    id: 'gameplay-091', product: 'gameplay', version: '0.9.1', date: '2026-12-20',
    status: { de: 'Historischer Clientstand · später in Launcher 0.5.0 integriert', en: 'Historical client version · subsequently integrated in launcher 0.5.0' },
    added: {
      de: ['Rein clientseitige Brücke für einen lokalen kosmetischen Java-Profilhinweis nach erfolgreichem Beitritt.', 'Atomarer Austausch des Hinweises bei Wiederbeitritt oder Accountwechsel; kein Schreiben allein im Hauptmenü.'],
      en: ['Client-only bridge providing a local cosmetic Java profile hint after a successful join.', 'Atomic replacement of the hint on subsequent joins or account changes; opening the main menu alone does not write it.'],
    },
    changed: {
      de: ['Clientstand 0.9.1; Gameplay-Server bleibt unverändert 0.9.0.', 'Persönliche Laufzeithinweise bleiben von verwalteten Modpackdateien und Reparaturen getrennt.'],
      en: ['Client version 0.9.1; the gameplay server remains unchanged at 0.9.0.', 'Personal runtime hints are kept separate from managed modpack files and repairs.'],
    },
    fixed: { de: [], en: [] },
    known: {
      de: ['Die Brücke ist kein Anmelde- oder Lizenznachweis.', 'Die seinerzeit offene technische Launcherintegration wurde später mit 0.5.0 abgeschlossen. Persönliche Anmeldung, sichtbarer Accountwechsel und gemeinsame Sound-/Leistungstests bleiben davon getrennt.', 'Der bisherige Gameplayclient wurde inzwischen lokal auf 0.9.2 / migration.1 aktualisiert. Der aktuelle separate Launcherstand 0.5.0 behält seine abgeschlossene 0.9.1-Integration; kein öffentlicher Download.'],
      en: ['The bridge is not authentication or proof of entitlement.', 'The technical launcher integration that was pending at the time was subsequently completed in 0.5.0. Personal sign-in, visible account switching and shared sound and performance testing remain separate.', 'The existing gameplay client has since been updated locally to 0.9.2 / migration.1. The current separate launcher 0.5.0 retains its completed 0.9.1 integration; no public download.'],
    },
  },
  {
    id: 'gameplay-090', product: 'gameplay', version: '0.9.0', date: '2026-12-20',
    status: { de: 'Historischer lokaler Gameplaystand · inzwischen durch 0.9.2 abgelöst', en: 'Historical local gameplay version · since superseded by 0.9.2' },
    added: {
      de: ['Eigenes grafisches Feldterminal mit Zugang zu bestehenden Fachbereichen und Menüs.', 'Rucksäcke mit eigenem Rückenplatz und kontrollierten Kapazitäten.', 'Fünf physische Missionstypen mit konkreten Zielen und geteilten, gespeicherten Belohnungsansprüchen.', 'Drei eigene kleine Beuteorte; persönliche Lootr-Inventare nur in ausdrücklich markierten Truhen.'],
      en: ['Custom graphical field terminal providing access to existing systems and menus.', 'Backpacks with a dedicated back slot and controlled capacities.', 'Five physical mission types with concrete objectives and shared, recorded reward claims.', 'Three small custom points of interest; personal Lootr inventories only in explicitly marked chests.'],
    },
    changed: {
      de: ['Gezielte Tastenmigration erhält persönliche abweichende Belegungen.', 'Lokale Wirtschaftsauswertung unterscheidet beobachtete Einnahmequellen und Aktivität; sie ist keine zweite Kasse.'],
      en: ['Targeted keybinding migration preserves personal custom bindings.', 'Local economic observation distinguishes recorded income sources and activity; it is not a second treasury.'],
    },
    fixed: {
      de: ['Überarbeitete Bewusstlosigkeitsanzeige und Halteaktionen nach Zustands- oder Fokuswechsel.', 'NPC-Ausrüstungsprüfung an den tatsächlichen Nahbereich angepasst.', 'Automatischer Inhaltsspill der Leichen-Mod bei Entfernen oder Entladen verhindert.', 'Fehlerpfade für Missionen, Optionen und tatsächliche Beuteherkunft korrigiert.'],
      en: ['Reworked unconsciousness display and hold actions after state or focus changes.', 'NPC equipment checks aligned with the actual interaction range.', 'Prevented automatic corpse inventory spills on removal or unloading.', 'Corrected mission error paths, options handling and actual loot provenance.'],
    },
    known: {
      de: ['Gemeinsame menschliche Abnahme von Bedienung, Sound, Mehrspieler und längerer Leistung steht aus.', 'Preise und Einkommen sind vorläufig; gemessene Einkünfte pro menschlicher Spielstunde fehlen.', 'Missionen und Standorte sind begrenzt; kein unbegrenzt erneuerbarer Farmkreislauf.', 'Große neue Spezialstadtgebiete, Kampfhelikopter und weitergehende dynamische Weltereignisse bleiben geplant.'],
      en: ['Shared human validation of controls, sound, multiplayer and sustained performance is pending.', 'Prices and income are provisional; measured earnings per human play hour are not yet available.', 'Missions and sites are bounded, rather than an indefinitely renewable farming loop.', 'Large new themed city districts, combat helicopters and broader dynamic world events remain planned.'],
    },
  },
  {
    id: 'gameplay-080', product: 'gameplay', version: '0.8.0',
    status: { de: 'Historische freigegebene Launcherbasis · als Rückfall erhalten', en: 'Historical approved launcher baseline · retained as a fallback' },
    added: {
      de: ['Pickup, Lastwagen und unbewaffneter AH-6 als zusammenhängender nativer Fahrzeugbestand.', 'Fahrzeugbesitz, Clanrechte, reale Fracht, Treibstoffkanister und kostenpflichtige Reparaturdienste.', 'Forschung und Einzelkauf bleiben getrennte Schritte.'],
      en: ['Pickup, truck and unarmed AH-6 as a coherent native vehicle set.', 'Vehicle ownership, clan permissions, physical cargo, fuel canisters and paid repair services.', 'Research unlocks and individual purchases remain separate steps.'],
    },
    changed: {
      de: ['Ein Fahrzeugstack statt paralleler widersprüchlicher Tank- und Schadenssysteme.', 'Nur unbewaffnete aktive Fahrzeugmodelle; native Fahrzeugwaffen und unpassende Rezepte gesperrt.'],
      en: ['One vehicle stack instead of conflicting parallel fuel and damage systems.', 'Active vehicles remain unarmed; native vehicle weapons and unsuitable recipes are disabled.'],
    },
    fixed: {
      de: ['Fehler bei Cargo, Komponentenregeneration und Beifahrersteuerung im technischen Fahrzeugaudit korrigiert.', 'Datapackreihenfolge für die vorgesehenen Fahrzeugwerte berichtigt.'],
      en: ['Cargo, component regeneration and passenger control issues corrected during the technical vehicle audit.', 'Datapack ordering corrected for the intended vehicle settings.'],
    },
    known: {
      de: ['Menschliche Flug-, Sound-, Fahrgefühl- und Mehrspieler-Leistungstests sind gesonderte Abnahmen.', 'Fahrzeugupgrades, reparierbare Fundfahrzeuge, Diebstahl und größere Helikopter sind nicht als fertig freigegeben.', 'Geordnetes Speichern und Laden ist keine allgemeine Stromausfallgarantie.'],
      en: ['Human flight, sound, driving feel and multiplayer performance testing require separate validation.', 'Vehicle upgrades, repairable found vehicles, theft and larger helicopters are not approved as complete.', 'Orderly saving and loading is not a general power-loss guarantee.'],
    },
  },
  {
    id: 'launcher-040', product: 'launcher', version: '0.4.0',
    status: { de: 'Historischer lokaler Entwicklungsstand · Dienstfreigabe weiterhin ausstehend', en: 'Historical local development version · service approval still pending' },
    added: {
      de: ['Vorbereiteter eigener Microsoft-/Xbox-/Minecraft-Anmeldeweg mit Authorization Code und PKCE im Systembrowser.', 'Native Vorbereitung von Java, Minecraft und Forge in einer eigenen Instanz.', 'Mehrkontenverwaltung, Spielberechtigungsprüfung und authentifizierte Java-Identität implementiert.', 'Quick Play und Startüberwachung mit frischem Welteintritt als Voraussetzung für automatisches Schließen.'],
      en: ['Prepared Microsoft, Xbox and Minecraft sign-in flow using Authorization Code and PKCE in the system browser.', 'Native preparation of Java, Minecraft and Forge in a dedicated instance.', 'Implemented multi-account handling, entitlement checks and authenticated Java identity.', 'Quick Play and launch monitoring require fresh world-entry evidence before automatic closing.'],
    },
    changed: {
      de: ['Neue Konfigurationen verwenden Nightfall, Quick Play und Schließen nach bestätigtem Start.', 'Manuelle Speicherwerte und bewusst gespeicherte Einstellungen bleiben erhalten.', 'Eigene Microsoft-App registriert; Minecraft-Dienstfreigabe bleibt deaktiviert.'],
      en: ['New configurations use Nightfall, Quick Play and closing after confirmed launch.', 'Manual memory values and explicitly saved settings are preserved.', 'Own Microsoft application registered; Minecraft Services approval remains disabled.'],
    },
    fixed: {
      de: ['Erneute Prüfung relevanter Forge-Bibliotheken vor dem Start ergänzt.', 'Quick-Play-Datenformat und Trennung der direkten Vorbereitung vom offiziellen Rückfallweg korrigiert.'],
      en: ['Added revalidation of relevant Forge libraries before launch.', 'Corrected the Quick Play data format and separated direct preparation from the official-launcher fallback.'],
    },
    known: {
      de: ['Kein Review-Antrag eingereicht; persönliche echte Anmeldung und direkter Spielbeitritt nicht abgenommen.', 'Die historischen 0.4.0-Binärdateien wurden vor der App-Registrierung gebaut; eine spätere Dienstfreigabe benötigt eine passende neu gebaute Anwendung.', 'Produktive Modpack- und Launcherupdatequellen für Freunde fehlen weiterhin.', 'Die geprüfte Modpackintegration dieses historischen Builds war 0.8.0. Der spätere abgeschlossene Launcher 0.5.0 integriert 0.9.1; 0.5.1 / 0.9.2 wird separat entwickelt.'],
      en: ['No review application submitted; personal live sign-in and direct gameplay joining are not validated.', 'The historical 0.4.0 binaries predate app registration; any future service approval requires an appropriately rebuilt application.', 'Production modpack and launcher update sources for friends are still missing.', 'This historical build’s verified modpack integration was 0.8.0. The later completed launcher 0.5.0 integrates 0.9.1; 0.5.1 / 0.9.2 is separate development.'],
    },
  },
  {
    id: 'launcher-031', product: 'launcher', version: '0.3.1',
    status: { de: 'Historischer lokaler Rückfallstand', en: 'Historical local fallback version' },
    added: { de: [], en: [] },
    changed: {
      de: ['Nightfall als fester Standard bei neuer, fehlender oder ungültiger Hintergrundkonfiguration.', 'Auswahlfolge Nightfall, Outbreak, Tageszeit und Zufall; gültige bestehende Einstellungen bleiben erhalten.', 'Statischer Pilot mit zurückhaltender angepasster Blickrichtung und motivabhängiger Beleuchtung.'],
      en: ['Nightfall becomes the fixed default for new, missing or invalid background configuration.', 'Choice order is Nightfall, Outbreak, time of day and random; valid existing preferences are preserved.', 'Static pilot with a restrained adjustment to gaze direction and scene-specific lighting.'],
    },
    fixed: {
      de: ['Hintergrund-Reset bleibt auf den Hintergrund begrenzt.', 'Cockpit-Darstellung und Freigabe temporärer Skin-Ressourcen präzisiert.'],
      en: ['Background reset remains limited to the background.', 'Refined cockpit rendering and release of temporary skin resources.'],
    },
    known: {
      de: ['Keine neue Pilotenanimation.', 'Keine nachgewiesene RAM-Senkung gegenüber dem vorherigen Stand.', 'Historischer Authentifizierungsweg über den offiziellen Launcher; kein eigener direkter Login in dieser Version.'],
      en: ['No new pilot animation.', 'No demonstrated memory reduction compared with the previous version.', 'Historical authentication through the official launcher; no own direct sign-in in this version.'],
    },
  },
  {
    id: 'launcher-030', product: 'launcher', version: '0.3.0',
    status: { de: 'Historischer lokaler Rückfallstand', en: 'Historical local fallback version' },
    added: {
      de: ['Gespeicherte kosmetische Spielerprofile, lokale Skin-Vorschau und Profilverwaltung.', 'Skin aus tatsächlichen UV-Pixeln im statischen Helikoptercockpit.', 'Vorbereitete optionale lokale Client-Brücke mit Vorrang manueller Auswahl.'],
      en: ['Saved cosmetic player profiles, local skin previews and profile management.', 'Skin rendered from actual UV pixels inside the static helicopter cockpit.', 'Prepared optional local client bridge with priority for manual selection.'],
    },
    changed: {
      de: ['Aktives Profil frühestens nach 24 Stunden automatisch prüfen; manuelle Aktualisierung mit Wartezeit.', 'Personalisierung und Skin-Cache sind getrennt von Anmeldung und Lizenzprüfung.'],
      en: ['Automatic checks of the active profile occur no more often than every 24 hours; manual refresh has a cooldown.', 'Personalisation and the skin cache are separate from sign-in and entitlement.'],
    },
    fixed: {
      de: ['Bereitschaftssperre verhindert ein leeres Cockpit während Motiv- und Profilwechseln.', 'Geometrische Darstellungsfehler an Kapuze und Stiefel korrigiert.'],
      en: ['A readiness gate prevents an empty cockpit during scene and profile changes.', 'Corrected rendering geometry issues affecting the hood and boot.'],
    },
    known: {
      de: ['Pilot bleibt statisch; Animationseinstellung war nur Vorbereitung.', 'Kosmetische Profile sind keine verifizierten Accounts.', 'Persönliche Anmeldung und Spielstart bleiben vom offiziellen Launcher abhängig.'],
      en: ['The pilot remains static; the animation setting was preparation only.', 'Cosmetic profiles are not verified accounts.', 'Personal sign-in and gameplay still depend on the official launcher.'],
    },
  },
  {
    id: 'launcher-022', product: 'launcher', version: '0.2.2',
    status: { de: 'Historischer lokaler Rückfallstand', en: 'Historical local fallback version' },
    added: {
      de: ['Nightfall ergänzt Outbreak als zweites Projektmotiv.', 'Tageszeitmodus und eine Zufallsauswahl pro Launchersitzung.', 'Dezente motivbezogene Vordergrundatmosphäre mit abschaltbarer Bewegung.'],
      en: ['Nightfall joins Outbreak as the second project scene.', 'Time-of-day mode and one random scene selection per launcher session.', 'Restrained scene-specific foreground atmosphere with motion controls.'],
    },
    changed: {
      de: ['Beide Bilder bleiben für lückenfreie Übergänge vorbereitet.', 'Atmosphäre pausiert außerhalb der Startseite und bei Minimierung.'],
      en: ['Both images stay prepared for uninterrupted transitions.', 'Atmosphere pauses away from the home screen and when minimised.'],
    },
    fixed: {
      de: ['Sofort gespeicherte Hintergrundwahl bleibt bei späteren allgemeinen Speichervorgängen erhalten.'],
      en: ['Immediately saved background choices survive later general settings saves.'],
    },
    known: {
      de: ['Der damalige automatische Standard wurde in 0.3.1 durch festes Nightfall ersetzt.', 'Kein neuer persönlicher Microsoft-Login oder tatsächlicher Spielbeitritt aus diesem Grafikupdate ableitbar.'],
      en: ['The automatic default used at the time was replaced with fixed Nightfall in 0.3.1.', 'This visual update does not establish a new personal Microsoft sign-in or actual game join.'],
    },
  },
  {
    id: 'website-100', product: 'website', version: '1.0.0',
    status: { de: 'Historische lokale Erstfassung · unverändert als Rückfall erhalten', en: 'Historical initial local version · retained unchanged as a fallback' },
    added: {
      de: ['Zweisprachige Projektvorstellung mit getrennten Bereichen für Spiel, Launcher und Entwicklungsstand.', 'Lokales Wiki, News, getrennte Versionsverläufe und gekennzeichnete Projektgrafiken.', 'Englischer Informationsbereich zur unabhängigen Launcher-Anwendung und ihrem ausstehenden Freigabestatus.'],
      en: ['Bilingual project information with separate game, launcher and development-status sections.', 'Local wiki, news, separate version histories and clearly labelled project artwork.', 'English information about the independent launcher application and its pending approval status.'],
    },
    changed: { de: [], en: [] },
    fixed: { de: [], en: [] },
    known: {
      de: ['Die Erstfassung wurde lokal vorbereitet; eine Veröffentlichung, öffentliche Downloads, Websitekonten oder öffentliche Serverdaten waren nicht enthalten.', 'Die Erstfassung entstand vor der späteren ausdrücklichen Freigabe der Projektmedien und Betreiberangaben. Diese Freigaben sind in 1.0.1 berücksichtigt; Rechte Dritter und die fehlende Minecraft-Dienstzulassung werden dadurch nicht ersetzt.'],
      en: ['The initial version was prepared locally; it included no publication, public downloads, website accounts or public server details.', 'The initial version predates the subsequent explicit approval of the project media and operator details. Version 1.0.1 reflects those approvals; they do not replace third-party rights or the pending Minecraft Services approval.'],
    },
  },
];
