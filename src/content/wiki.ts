import type { Locale, Localized, Section, WikiArticle } from './types';
import gameplayContent from './imported/gameplay-0.9.2-v2.json' with { type: 'json' };
import gameplayReference from './imported/gameplay-0.9.2-reference.json' with { type: 'json' };

// Additional website guidance, retained alongside the approved canonical content.
const curatedWikiArticles: WikiArticle[] = [
  {
    "id": "first-steps",
    "category": "getting-started",
    "status": "documented",
    "title": {
      "de": "Deine ersten Schritte",
      "en": "Your first steps"
    },
    "summary": {
      "de": "Was du für HoodZombie brauchst und wie du dich auf die private Spielgruppe vorbereitest.",
      "en": "What you need for HoodZombie and how to prepare for the private player group."
    },
    "keywords": [
      "start",
      "beginner",
      "installation",
      "einsteigen",
      "anfänger",
      "minecraft",
      "java",
      "forge",
      "invite",
      "einladung"
    ],
    "related": [
      "versions",
      "survival",
      "multiplayer",
      "troubleshooting"
    ],
    "sections": {
      "de": [
        {
          "heading": "Eine Einladung und die passende Installation",
          "paragraphs": [
            "HoodZombie ist eine private, einladungsbasierte Spielgruppe. Du brauchst ein Microsoft-Konto mit gültigem Spielrecht für Minecraft: Java Edition und einem eingerichteten Java-Profil. Die Website vergibt keine Einladungen und bietet keinen öffentlichen Launcherdownload.",
            "Gameplayclient und Server sind lokal auf 0.9.2 mit Installationsrevision migration.1 aktualisiert. Dazu gehören Minecraft 1.20.1, Forge 47.4.32 und Java 17. Verwende ausschließlich das zusammenpassende, vom Betreiber für deine Gruppe freigegebene Paket."
          ]
        },
        {
          "heading": "Bevor du losziehst",
          "paragraphs": [
            "Lass dir Zugang und den bisherigen freigegebenen Startweg persönlich vom Betreiber erklären. F6 öffnet das Feldterminal mit den zentralen Spielmenüs. Starte mit Nahrung, medizinischen Vorräten, passender Munition und einem geplanten Rückweg.",
            "Der separate HoodZombie Launcher 0.5.1 ist lokal fertiggestellt und für Gameplay 0.9.2 mit migration.1 vorbereitet. Es gibt weiterhin keinen öffentlichen Download. Eine Skin-Vorschau ist reine Personalisierung; sie ersetzt weder Anmeldung noch Spielrecht. Die direkte Microsoft-Anmeldung bleibt bis zur Minecraft-Dienstfreigabe gesperrt."
          ]
        }
      ],
      "en": [
        {
          "heading": "An invitation and the matching installation",
          "paragraphs": [
            "HoodZombie is a private, invitation-only player group. You need a Microsoft account with a valid Minecraft: Java Edition entitlement and a configured Java profile. This website does not issue invitations or offer a public launcher download.",
            "The gameplay client and server are locally updated to 0.9.2 with installer revision migration.1. The matching platform is Minecraft 1.20.1, Forge 47.4.32 and Java 17. Use only the matching package approved by the operator for your group."
          ]
        },
        {
          "heading": "Before heading out",
          "paragraphs": [
            "Ask the operator personally for access and the existing approved launch method. F6 opens the field terminal with the central game menus. Start with food, medical supplies, compatible ammunition and a planned return route.",
            "The separate HoodZombie Launcher 0.5.1 is completed locally and prepared for gameplay 0.9.2 with migration.1. There is still no public download. A skin preview is cosmetic; it cannot replace sign-in or entitlement. Direct Microsoft sign-in remains disabled until Minecraft Services approval is granted."
          ]
        }
      ]
    }
  },
  {
    "id": "versions",
    "category": "getting-started",
    "status": "documented",
    "title": {
      "de": "Versionen und Entwicklungsstand",
      "en": "Versions and development status"
    },
    "summary": {
      "de": "Gameplay 0.9.2 / migration.1 ist lokal installiert. Launcher-Version, Installationsrevision und öffentliche Freigabe bleiben getrennt.",
      "en": "Gameplay 0.9.2 / migration.1 is installed locally. Launcher version, installer revision and public release remain separate."
    },
    "keywords": [
      "version",
      "release",
      "update",
      "0.9",
      "modpack",
      "forge",
      "java",
      "compatibility",
      "kompatibilität",
      "0.9.2",
      "migration.1",
      "migration",
      "migration correction",
      "installationsrevision",
      "0.5.1"
    ],
    "related": [
      "first-steps",
      "controls",
      "troubleshooting"
    ],
    "sections": {
      "de": [
        {
          "heading": "Aktueller lokaler Gameplaystand",
          "paragraphs": [
            "Der bestehende Gameplayclient und Server wurden auf 0.9.2 mit Installationsrevision migration.1 aktualisiert. Die technische Grundlage bleibt Minecraft Java 1.20.1, Forge 47.4.32 und Java 17; 37 Client- und 32 Server-JARs bilden den zusammenpassenden Bestand.",
            "Die unveränderte Client-Brücke trägt weiterhin Version 0.9.1, und die Core-Modmetadata heißt weiterhin 0.9.0. Diese internen Versionsnamen sind beabsichtigt. Maßgeblich sind Paketversion, Installationsrevision und die geprüften Dateien."
          ]
        },
        {
          "heading": "Was migration.1 bedeutet",
          "paragraphs": [
            "migration.1 ist eine separate Installationskorrektur für 0.9.2. Sie verändert keine Runtime-JARs, Spielmechaniken oder Preise. Genau bekannte eigene Hordes-Dateien und die bereits passende vollständige Rucksackkonfiguration werden erhalten; unbekannte Änderungen stoppen weiterhin zur Prüfung.",
            "Das ältere versiegelte 0.9.2-Paket bleibt ein historischer Stand. Für die aktuelle Bestandsmigration ist das korrigierte Bundle maßgeblich. Eine gleiche Gameplaynummer allein reicht deshalb nicht, um zwei Installationsstände gleichzusetzen."
          ]
        },
        {
          "heading": "Launcher und persönliche Abnahme",
          "paragraphs": [
            "Launcher 0.5.1 ist lokal fertiggestellt und integriert Gameplay 0.9.2 mit migration.1. Vollständige Profilsicherungen, gezielte Hordes-Bestandsmigration und der Erhalt der aktuellen Profilhinweise gehören dazu. Die Website besitzt eine eigene Versionsnummer. Die Minecraft-Dienstfreigabe für die direkte Anmeldung steht weiterhin aus; öffentliche Downloads sind nicht freigegeben.",
            "Lokal produktiv installiert bedeutet keine öffentliche Verteilung. Technische native Prüfungen und synthetisch vorbereitete Fälle sind von menschlichen Spieltests getrennt. Gemeinsames Langzeitspiel, Ton und konkrete Flug- beziehungsweise NPC-Grenzfälle bleiben persönliche Abnahmepunkte."
          ]
        }
      ],
      "en": [
        {
          "heading": "Current local gameplay version",
          "paragraphs": [
            "The existing gameplay client and server have been updated to 0.9.2 with installer revision migration.1. The platform remains Minecraft Java 1.20.1, Forge 47.4.32 and Java 17; 37 client and 32 server JARs form the matching set.",
            "The unchanged client bridge still carries version 0.9.1, while the core mod metadata still says 0.9.0. These internal names are intentional. The package version, installer revision and verified files are what matter."
          ]
        },
        {
          "heading": "What migration.1 means",
          "paragraphs": [
            "migration.1 is a separate installation correction for 0.9.2. It changes no runtime JARs, gameplay mechanics or prices. Precisely recognised custom Hordes files and the already matching complete backpack configuration are preserved; unknown changes still stop for review.",
            "The older sealed 0.9.2 package remains a historical version. The corrected bundle governs the current migration of an existing installation. Sharing a gameplay version number alone therefore does not make two installation revisions equivalent."
          ]
        },
        {
          "heading": "Launcher and personal acceptance",
          "paragraphs": [
            "Launcher 0.5.1 is completed locally and integrates gameplay 0.9.2 with migration.1. It includes complete profile snapshots, targeted migration of existing Hordes configuration and preservation of current profile hints. The website has its own version number. Minecraft Services approval for direct sign-in is still pending; public downloads are not approved.",
            "A local production installation does not mean public distribution. Native technical tests and synthetically prepared cases are separate from human playtests. Extended group play, audio and specific flight or NPC boundary cases remain personal acceptance tasks."
          ]
        }
      ]
    }
  },
  {
    "id": "controls",
    "category": "getting-started",
    "status": "documented",
    "title": {
      "de": "Steuerung und Menüs",
      "en": "Controls and menus"
    },
    "summary": {
      "de": "Die aktuellen Standardtasten und direkten Menüs in Gameplay 0.9.2. Persönliche Belegungen haben Vorrang.",
      "en": "Current default keys and direct menus in gameplay 0.9.2. Personal bindings take priority."
    },
    "keywords": [
      "keys",
      "keybinds",
      "keyboard",
      "tasten",
      "steuerung",
      "F6",
      "F9",
      "terminal",
      "menu",
      "menü",
      "controls"
    ],
    "related": [
      "versions",
      "medicine",
      "vehicles",
      "weapons"
    ],
    "sections": {
      "de": [
        {
          "heading": "Deine tatsächliche Belegung zählt",
          "paragraphs": [
            "Prüfe unter Minecraft Optionen → Steuerung → Tastenbelegung deine persönlichen Einstellungen. Bekannte alte Konflikte werden bei der vorgesehenen Migration einmalig korrigiert; spätere eigene Änderungen bleiben erhalten.",
            "F6 beziehungsweise /menu, /menü oder /hz öffnet das Feldterminal. /clan führt zu Mitgliedern, Kasse, Forschung und Siedlung; /schwarzmarkt zu getrennten persönlichen Käufen. /medizin, /personal, /diplomatie, /garage und /missionen öffnen die jeweiligen Fachbereiche."
          ]
        },
        {
          "heading": "Wunden, Rucksack und Waffen",
          "paragraphs": [
            "Die aktuellen Defaults sind H für die Körperübersicht, B für den eigenen physischen Rucksack, G für den unterstützten TaCZ-Feuermodus und I für die Waffeninspektion. R lädt nach, Alt + R entlädt Munition. Persönlich geänderte Tasten können davon abweichen.",
            "Gehaltenes F9 bietet bei passendem Bewusstlosigkeitszustand Aufgeben an. Nach Tod, Respawn, Menü- oder Fokuswechsel die Taste zuerst loslassen. F7 öffnet die Todeshistorie und M die FTB-Karte. Eine registrierte Modtaste schaltet keine gesperrte Funktion frei."
          ]
        },
        {
          "heading": "Fahrzeuge bedienen",
          "paragraphs": [
            "Mit leerer Hand und Rechtsklick steigst du bei gültiger Berechtigung ein. Schleichen + Rechtsklick oder Garage → Fahrzeug → Laderaum öffnet das echte Lager. Linke Alt-Taste steigt aus; F10 halten bietet bei unterstützten Modellen die freie Fahrzeugkamera.",
            "Motor ausschalten ist eine Garage-Aktion für ein nahes, am Boden nahezu stillstehendes Fahrzeug. Es gibt keine allgemeine Motor-an/aus-Taste. Einsteigen und W startet den Antrieb; die Leertaste hat modellabhängige Funktionen und ist keine universelle Höhensteuerung."
          ]
        }
      ],
      "en": [
        {
          "heading": "Your actual bindings take priority",
          "paragraphs": [
            "Check your personal settings under Minecraft Options → Controls → Key Binds. Known old conflicts are corrected once by the intended migration; subsequent personal changes are preserved.",
            "F6 or /menu, /menü or /hz opens the field terminal. /clan covers members, treasury, research and settlement; /schwarzmarkt handles separate personal purchases. /medizin, /personal, /diplomatie, /garage and /missionen open the specialist areas."
          ]
        },
        {
          "heading": "Injuries, backpack and weapons",
          "paragraphs": [
            "Current defaults are H for the body overview, B for your own physical backpack, G for supported TaCZ fire modes and I for inspecting a weapon. R reloads and Alt + R unloads ammunition. Personal bindings may differ.",
            "Holding F9 offers giving up in an eligible unconscious state. Release the key after death, respawn, a menu change or loss of focus. F7 opens death history and M opens the FTB map. A registered mod key does not unlock a disabled feature."
          ]
        },
        {
          "heading": "Using vehicles",
          "paragraphs": [
            "Right-click with an empty hand to enter if you have permission. Sneaking and right-clicking, or Garage → Vehicle → Cargo, opens the real storage. Left Alt exits; holding F10 provides a free vehicle camera for supported models.",
            "Switching off the engine is a garage action for a nearby vehicle that is on the ground and almost stationary. There is no universal engine toggle key. Entering and pressing W starts the engine; Space has model-specific functions rather than universal altitude control."
          ]
        }
      ]
    }
  },
  {
    "id": "survival",
    "category": "survival",
    "status": "documented",
    "title": {
      "de": "Überleben außerhalb der Basis",
      "en": "Surviving beyond the base"
    },
    "summary": {
      "de": "Versorgung, Rückwege und die Grenzen einer vermeintlich sicheren Zone.",
      "en": "Supplies, return routes and the limits of a supposedly safe area."
    },
    "keywords": [
      "survival",
      "überleben",
      "food",
      "nahrung",
      "base",
      "basis",
      "safety",
      "sicherheit",
      "expedition"
    ],
    "related": [
      "zombies",
      "medicine",
      "base-building",
      "loot"
    ],
    "sections": {
      "de": [
        {
          "heading": "Vorbereitung bleibt Teil des Spiels",
          "paragraphs": [
            "Normales Minecraft-Freebuild, Landwirtschaft, einfache Nahrung, Werkzeuge, Ofen und Lagerfeuer bleiben auch in 0.9.2 erhalten. Nahrung unterstützt dich, ersetzt aber keine passende Behandlung schwerer Verletzungen.",
            "Nimm nur Ausrüstung mit, deren Verlust du verkraften kannst. Munition, medizinische Vorräte und der Rückweg sind ebenso wichtig wie ein freier Inventarplatz für Beute. Eine plünderbare Spielerleiche macht einen riskanten Ausflug nicht automatisch sicher."
          ]
        },
        {
          "heading": "Gebietsschutz ist keine unsichtbare Mauer",
          "paragraphs": [
            "Eigene Gebiete verhindern bestimmte neue Zombiegeburten, lassen aber Gegner von außerhalb hineinlaufen. Physische Verteidigung und Aufmerksamkeit bleiben nötig. PvP und Friendly Fire innerhalb des Clans sind weiterhin aktiv.",
            "Ein Home pro Spieler und eine Teleport-Wartezeit sind dokumentiert. Schaden, Behandlung und Bewusstlosigkeit können laufende Teleportvorgänge abbrechen; plane sie nicht als garantierte Rettung aus einem Kampf ein."
          ]
        }
      ],
      "en": [
        {
          "heading": "Preparation remains part of the game",
          "paragraphs": [
            "Normal Minecraft building, farming, basic food, tools, furnaces and campfires remain available in 0.9.2. Food supports you, but cannot replace the right treatment for serious injuries.",
            "Only take equipment you can afford to lose. Ammunition, medical supplies and a return route matter as much as empty inventory space for loot. A lootable player corpse does not make a risky trip automatically safe."
          ]
        },
        {
          "heading": "Territory protection is not an invisible wall",
          "paragraphs": [
            "Claimed areas prevent certain new zombie spawns, but enemies can still enter from outside. Physical defences and awareness remain necessary. PvP and friendly fire within your clan stay enabled.",
            "One home per player and a teleport warm-up are documented. Damage, treatment and unconsciousness can interrupt a pending teleport; do not treat it as a guaranteed escape from combat."
          ]
        }
      ]
    }
  },
  {
    "id": "zombies",
    "category": "survival",
    "status": "documented",
    "title": {
      "de": "Zombies, Brutes und Horden",
      "en": "Zombies, brutes and hordes"
    },
    "summary": {
      "de": "Die dokumentierten Bedrohungen der Spielwelt und was Gebietsschutz tatsächlich leistet.",
      "en": "The documented threats in the world and what territory protection really does."
    },
    "keywords": [
      "zombie",
      "horde",
      "horden",
      "brute",
      "boss",
      "infection",
      "infektion",
      "noise",
      "lärm",
      "city",
      "stadt"
    ],
    "related": [
      "infection",
      "weapons",
      "survival",
      "base-building"
    ],
    "sections": {
      "de": [
        {
          "heading": "Mehr als eine einzige Gegnerart",
          "paragraphs": [
            "Gameplay 0.9.2 enthält unterschiedliche Zombievarianten, größere Brutes, Bosszombies und Horden. Ein eigenes Texturpaket ergänzt Erscheinungsbilder und Soundressourcen. Lautstärke und tatsächliches Audiogefühl bleiben persönliche Abnahmepunkte.",
            "Bosse können zusätzliche Fortschrittskomponenten liefern. Ein bestimmter Fund ist nicht garantiert. Konkrete Stärke, Taktung und Beute hängen vom freigegebenen Paket und seinen vorläufigen Regeln ab."
          ]
        },
        {
          "heading": "Lärm und Schutz",
          "paragraphs": [
            "Für Fahrzeuge ist eine begrenzte Anlockung bereits geladener Zombies dokumentiert. Dieser Adapter erzeugt nicht selbst zusätzliche Horden. Eigene Gebiete sind kein Schutzschild gegen bereits vorhandene oder von außen kommende Gegner.",
            "Die zusätzliche Stadtbelebung bleibt begrenzt und pausiert unter Last, in eigenen Gebieten, am Startlager und bei überlappenden Ereignissen. Die Installationskorrektur migration.1 erhält genau bekannte vorhandene Hordenmischungen und Häufigkeitseinstellungen; sie ersetzt diese nicht pauschal durch Standardwerte."
          ]
        }
      ],
      "en": [
        {
          "heading": "More than one kind of enemy",
          "paragraphs": [
            "Gameplay 0.9.2 includes different zombie variants, larger brutes, boss zombies and hordes. A dedicated texture pack adds appearances and sound resources. Volume and actual audio feel remain personal acceptance tasks.",
            "Bosses can provide additional progression components. No particular find is guaranteed. Exact strength, timing and loot depend on the approved package and its provisional rules."
          ]
        },
        {
          "heading": "Noise and protection",
          "paragraphs": [
            "Vehicles have a documented, bounded response that attracts already loaded zombies. This adapter does not generate additional hordes itself. Claimed territory is not a shield against enemies already present or approaching from outside.",
            "Additional city activity is bounded and pauses under load, in claimed areas, at the starting camp and during overlapping events. Installer correction migration.1 preserves precisely recognised existing horde mixes and timing settings rather than broadly replacing them with defaults."
          ]
        }
      ]
    }
  },
  {
    "id": "weapons",
    "category": "equipment",
    "status": "documented",
    "title": {
      "de": "Waffen und Ausrüstung",
      "en": "Weapons and equipment"
    },
    "summary": {
      "de": "TaCZ-Handfeuerwaffen, Händler und der Unterschied zwischen Freischaltung und Besitz.",
      "en": "TaCZ firearms, traders and the difference between unlocking and owning equipment."
    },
    "keywords": [
      "weapons",
      "waffen",
      "gun",
      "guns",
      "tacz",
      "rüstung",
      "armour",
      "attachments",
      "aufsätze",
      "firemode",
      "feuermodus"
    ],
    "related": [
      "ammunition",
      "economy",
      "research",
      "controls"
    ],
    "sections": {
      "de": [
        {
          "heading": "TaCZ bleibt das Handwaffensystem",
          "paragraphs": [
            "Normale Handfeuerwaffen stammen aus dem TaCZ-System. Der öffentliche Waffenhändler bietet drei Grundwaffen; verlässlich kaufbare fortgeschrittene Waffen sind an die entsprechende Clan-Forschung gebunden. Seltene Waffenfunde und Spielerhandel bleiben möglich.",
            "Nicht jede Waffe unterstützt jeden Feuermodus oder Aufsatz. G wechselt den unterstützten Modus, I inspiziert die Waffe. Prüfe deine tatsächliche Tastenbelegung. Fahrzeug- und weitere SBW-Waffen bleiben in 0.9.2 gesperrt."
          ]
        },
        {
          "heading": "Ausrüstung ist ein echter Aufwand",
          "paragraphs": [
            "Die Freischaltung einer Technologie zahlt keine Waffe aus. Jeder Gegenstand wird danach einzeln bezahlt. Viele native Waffen-, Munitions- und Aufsatzrezepte sind zugunsten der vorgesehenen Händlerwirtschaft entfernt.",
            "Rüstung ist kein vollständiger Schutz vor Verletzungen, PvP oder Infektionen. Auch Rekruten benötigen selbst bereitgestellte Waffen und Munition. Prüfe Vorräte und kompatible Magazine, bevor du die Basis verlässt.",
            "Während des Sprintens kann Schießen regulär abgewiesen werden. Auch schwere Armverletzungen oder Bewusstlosigkeit können Waffenhandlungen verhindern. Ein blockierter Schuss ist daher nicht automatisch ein Munitions- oder Tastenfehler."
          ]
        }
      ],
      "en": [
        {
          "heading": "TaCZ remains the firearm system",
          "paragraphs": [
            "Normal firearms use the TaCZ system. The public weapons trader offers three basic weapons; reliable purchases of advanced weapons require the relevant clan research. Rare weapon finds and player trading remain possible.",
            "Not every weapon supports every fire mode or attachment. G switches supported modes and I inspects the weapon. Check your actual bindings. Vehicle weapons and additional SBW weapons remain disabled in 0.9.2."
          ]
        },
        {
          "heading": "Equipment has a real cost",
          "paragraphs": [
            "Unlocking a technology does not issue a weapon. Each item must be paid for separately afterwards. Many native weapon, ammunition and attachment recipes have been removed in favour of the intended trader economy.",
            "Armour is not complete protection from injury, PvP or infection. Recruits also need weapons and ammunition supplied by you. Check reserves and compatible ammunition before leaving the base.",
            "Firing can be rejected normally while sprinting. Serious arm injuries or unconsciousness can also prevent weapon actions. A blocked shot is therefore not automatically an ammunition or binding error."
          ]
        }
      ]
    }
  },
  {
    "id": "ammunition",
    "category": "equipment",
    "status": "documented",
    "title": {
      "de": "Munition und Nachschub",
      "en": "Ammunition and resupply"
    },
    "summary": {
      "de": "Passende Munition vorbereiten und endliche Reserven für dich und deine Rekruten einplanen.",
      "en": "Prepare compatible ammunition and plan finite reserves for yourself and your recruits."
    },
    "keywords": [
      "ammo",
      "ammunition",
      "munition",
      "reload",
      "nachladen",
      "supply",
      "nachschub",
      "tacz",
      "magazine"
    ],
    "related": [
      "weapons",
      "recruits",
      "economy",
      "loot"
    ],
    "sections": {
      "de": [
        {
          "heading": "Die passende Patrone ist entscheidend",
          "paragraphs": [
            "Eine Waffe und ein beliebiger Munitionsgegenstand reichen nicht zusammen aus. Verwende die zur konkreten TaCZ-Waffe passende Munition. Die verfügbare Ausrüstung und ihre Nachkaufbedingungen zeigt der freigegebene Katalog.",
            "Die Händlerwirtschaft ersetzt viele native Munitionsrezepte. Forschung und Einzelkauf bleiben getrennt. Aus einer Forschungsfreigabe entsteht kein unbegrenzter Munitionsvorrat.",
            "R lädt die passende Waffe nach, Alt + R entlädt Munition. Vorrat, Zustand und Waffenmodell müssen die Aktion erlauben. Verlasse dich auf die konkrete Inventar- und Waffenanzeige statt auf eine beliebige registrierte Modtaste."
          ]
        },
        {
          "heading": "Auch Personal braucht Reserven",
          "paragraphs": [
            "Eigene Rekruten laden tatsächlich aus endlicher Reserve nach. Sie erhalten weder kostenlose Ausrüstung noch automatische Nachversorgung. Lege geeignete Waffen, Munition und Rüstung in ihr echtes Inventar.",
            "Der AH-6 ist unbewaffnet. Registrierte SBW-Feuer- oder Nachladetasten ändern daran nichts. Plane Fluggerät als Transport und nicht als Ersatz für die eigene Ausrüstung ein."
          ]
        }
      ],
      "en": [
        {
          "heading": "The correct round matters",
          "paragraphs": [
            "A weapon and an arbitrary ammunition item are not enough. Use ammunition compatible with the specific TaCZ weapon. The approved catalogue shows available equipment and its purchase requirements.",
            "The trader economy replaces many native ammunition recipes. Research and individual purchases remain separate. A research unlock does not create unlimited ammunition.",
            "R reloads a compatible weapon and Alt + R unloads ammunition. Supplies, player condition and weapon model must allow the action. Use the actual inventory and weapon display rather than an arbitrary registered mod key."
          ]
        },
        {
          "heading": "Personnel need reserves too",
          "paragraphs": [
            "Your recruits actually reload from finite reserves. They receive neither free equipment nor automatic resupply. Place suitable weapons, ammunition and armour into their real inventory.",
            "The AH-6 is unarmed. Registered SBW fire or reload keys do not change this. Plan aircraft as transport rather than a replacement for your own equipment."
          ]
        }
      ]
    }
  },
  {
    "id": "vehicles",
    "category": "vehicles",
    "status": "documented",
    "title": {
      "de": "Fahrzeuge und Garage",
      "en": "Vehicles and the garage"
    },
    "summary": {
      "de": "Pickup, Lastwagen und AH-6: Besitz, Laderaum, Verträge und physisches Parken.",
      "en": "Pickup, truck and AH-6: ownership, cargo, contracts and physical parking."
    },
    "keywords": [
      "vehicles",
      "fahrzeuge",
      "car",
      "auto",
      "pickup",
      "truck",
      "lastwagen",
      "garage",
      "cargo",
      "laderaum",
      "contract",
      "vertrag"
    ],
    "related": [
      "helicopter",
      "fuel-repairs",
      "research",
      "economy"
    ],
    "sections": {
      "de": [
        {
          "heading": "Drei dokumentierte Modelle",
          "paragraphs": [
            "In 0.9.2 sind Pickup, Lastwagen und der unbewaffnete AH-6 regulär angebunden. Der Pickup hat acht Sitze und 78 Laderaumplätze, der Lastwagen zwei Sitze und 102 Plätze, der AH-6 vier Sitze und 27 Plätze. Die Sitzanzahl enthält jeweils Fahrer beziehungsweise Piloten.",
            "Fahrzeuge starten ohne Treibstoff und Ladung. Werkstatt-, Garagen-, Schwertransport- und Lufttransportforschung strukturieren die Freischaltung. Ein separat gekaufter Liefervertrag wird im vorgesehenen eigenen Gebiet auf ausreichend freiem Platz eingelöst."
          ]
        },
        {
          "heading": "Reale Fahrzeuge statt Itemkopien",
          "paragraphs": [
            "Mit /garage, /werkstatt oder /vehicles öffnest du die Verwaltung. Persönlicher und Clanbesitz sind getrennt; Fahr-, Cargo- und Servicerechte werden beim tatsächlichen Zugriff erneut geprüft. Ein Schlüssel allein beweist keinen Besitz.",
            "Fahrzeuge bleiben physisch in der Welt. Es gibt keinen kostenlosen Fernabruf, keine tragbare Fahrzeugkopie und keinen automatischen Ersatz eines bloß ungeladenen Fahrzeugs. Verlorene Fahrzeuge müssen neu gekauft werden; die Forschung bleibt erhalten.",
            "Cargo öffnest du über Garage → Fahrzeug → Laderaum oder die erlaubte direkte Interaktion. Der korrigierte montierte Menüpfad bleibt enthalten. Natives Einpacken eines Fahrzeugs ist gesperrt; es gibt keinen neuen freien Besitztransfer."
          ]
        }
      ],
      "en": [
        {
          "heading": "Three documented models",
          "paragraphs": [
            "The pickup, truck and unarmed AH-6 are integrated in 0.9.2. The pickup has eight seats and 78 cargo slots, the truck has two seats and 102 slots, and the AH-6 has four seats and 27 slots. Seat counts include the driver or pilot.",
            "Vehicles arrive without fuel or cargo. Workshop, garage, heavy transport and air transport research structure access. An individually purchased delivery contract is redeemed on sufficient clear space in the intended claimed area."
          ]
        },
        {
          "heading": "Real vehicles rather than item copies",
          "paragraphs": [
            "Open management with /garage, /werkstatt or /vehicles. Personal and clan ownership are separate; driving, cargo and service permissions are checked again at actual access. A key alone does not establish ownership.",
            "Vehicles remain physically in the world. There is no free remote recall, portable vehicle copy or automatic replacement of a merely unloaded vehicle. Lost vehicles must be bought again; the research remains unlocked.",
            "Open cargo through Garage → Vehicle → Cargo or the permitted direct interaction. The corrected mounted menu path remains included. Native vehicle packing is disabled; there is no new unrestricted ownership transfer."
          ]
        }
      ]
    }
  },
  {
    "id": "helicopter",
    "category": "vehicles",
    "status": "documented",
    "title": {
      "de": "Der AH-6-Transporthelikopter",
      "en": "The AH-6 transport helicopter"
    },
    "summary": {
      "de": "Vier Sitze, echter Laderaum und Treibstoffbedarf. Der vorhandene AH-6 ist unbewaffnet.",
      "en": "Four seats, real cargo storage and fuel requirements. The existing AH-6 is unarmed."
    },
    "keywords": [
      "helicopter",
      "helikopter",
      "heli",
      "AH-6",
      "little bird",
      "flight",
      "flug",
      "pilot",
      "transport",
      "combat",
      "kampfhelikopter"
    ],
    "related": [
      "vehicles",
      "fuel-repairs",
      "controls",
      "research"
    ],
    "sections": {
      "de": [
        {
          "heading": "Lufttransport als Fortschritt",
          "paragraphs": [
            "Der AH-6 Little Bird ist ein unbewaffneter Vier-Sitz-Transporthelikopter mit 27 Laderaumplätzen. Ziviler Lufttransport ist für Siedlungsstufe 7 dokumentiert. Forschung und ein späterer Einzelkauf sind getrennte Zahlungen.",
            "Wie andere Fahrzeuge wird der Helikopter leer geliefert. Er benötigt Treibstoff, gültige Fahrrechte und ausreichend freien Platz zum Aufstellen. Piloten- und Beifahrereingaben sind getrennt; ein Beifahrer darf nicht einfach die Pilotensteuerung übernehmen."
          ]
        },
        {
          "heading": "Bewaffnung ist kein verfügbares Feature",
          "paragraphs": [
            "Die vorhandene Transportvariante besitzt keine nutzbaren Fahrzeugwaffen. Ein sichtbarer Modellteil, ein registrierter Modtasteneintrag oder ein geplanter Katalogpunkt schaltet keine Kanone oder Rakete frei.",
            "Ein Kampfhelikopter ist gesondert geplant und nicht aktiviert. Vorhandene native Abhebe- und Landefälle sind kein vollständiger Nachweis für menschlichen Vorwärtsflug, Richtungswechsel und Stabilisieren. Diese Bedienung sowie tatsächlicher Ton bleiben persönliche Abnahmepunkte."
          ]
        }
      ],
      "en": [
        {
          "heading": "Air transport as progression",
          "paragraphs": [
            "The AH-6 Little Bird is an unarmed four-seat transport helicopter with 27 cargo slots. Civilian air transport is documented for settlement level 7. Research and a later individual purchase are separate payments.",
            "Like other vehicles, the helicopter is delivered empty. It needs fuel, valid driving permissions and enough clear space for deployment. Pilot and passenger input are separate; a passenger cannot simply take over pilot control."
          ]
        },
        {
          "heading": "Armament is not an available feature",
          "paragraphs": [
            "The existing transport version has no usable vehicle weapons. A visible model part, a registered mod key or a planned catalogue entry does not unlock a cannon or rocket.",
            "A combat helicopter is separately planned and not activated. Existing native take-off and landing cases do not fully establish human forward flight, turning and stabilisation. Those controls and actual audio remain personal acceptance tasks."
          ]
        }
      ]
    }
  },
  {
    "id": "fuel-repairs",
    "category": "vehicles",
    "status": "documented",
    "title": {
      "de": "Treibstoff und Reparaturen",
      "en": "Fuel and repairs"
    },
    "summary": {
      "de": "Versiegelte Kanister, Feldreparatur und Werkstattdienste mit echten Kosten.",
      "en": "Sealed fuel cans, field repairs and workshop services with real costs."
    },
    "keywords": [
      "fuel",
      "treibstoff",
      "benzin",
      "tank",
      "repair",
      "reparatur",
      "workshop",
      "werkstatt",
      "canister",
      "kanister",
      "damage",
      "schaden"
    ],
    "related": [
      "vehicles",
      "helicopter",
      "economy",
      "research"
    ],
    "sections": {
      "de": [
        {
          "heading": "Betanken ohne Schein-Tank",
          "paragraphs": [
            "Der versiegelte Kanister füllt 250.000 native FE; das sind keine Literangaben. Sein gesamter Inhalt muss in den tatsächlichen Tank passen. Motor und Fahrzeug müssen für Versorgung und Reparatur stillstehen; normale Batterien oder Kohle sind keine kostenlose Alternative.",
            "Die dokumentierten Tankgrößen betragen 1.000.000 FE beim Pickup, 1.500.000 beim Lastwagen und 2.000.000 beim AH-6. Das sind Tankwerte, keine zugesagten Fahr- oder Flugzeiten."
          ]
        },
        {
          "heading": "Feldset und registrierte Werkstatt",
          "paragraphs": [
            "Ein Feld-Reparaturset versorgt bis zu 25 Karosserie-HP, höchstens bis 60 Prozent der maximalen Fahrzeuggesundheit. Weitergehende bezahlte Dienste benötigen die freigeschaltete registrierte Werkstatt an einem eigenen Schmiedetischanker.",
            "Für Werkstattservice müssen die aktuellen Rechte stimmen; das Fahrzeug muss stillstehen und leer sein. Eine zerstörte Maschine wird nicht wiederbelebt. Fahrzeuge können echten wirtschaftlichen Totalverlust erleiden. Preise und Verbrauch bleiben vorläufige Spielwerte."
          ]
        }
      ],
      "en": [
        {
          "heading": "Refuelling the real tank",
          "paragraphs": [
            "The sealed can adds 250,000 native FE; this is not a volume in litres. All of its contents must fit into the actual tank. The engine and vehicle must be stopped for service and repairs; ordinary batteries or coal are not a free alternative.",
            "Documented tank capacities are 1,000,000 FE for the pickup, 1,500,000 for the truck and 2,000,000 for the AH-6. These are tank values, not promised driving or flight durations."
          ]
        },
        {
          "heading": "Field kit and registered workshop",
          "paragraphs": [
            "A field repair kit restores up to 25 body HP, capped at 60 percent of maximum vehicle health. More extensive paid services require an unlocked, registered workshop at your own smithing-table anchor.",
            "Workshop service requires current permissions, a stationary vehicle and no occupants. A destroyed vehicle cannot be revived. Vehicles can become a real economic total loss. Prices and consumption remain provisional gameplay values."
          ]
        }
      ]
    }
  },
  {
    "id": "medicine",
    "category": "survival",
    "status": "documented",
    "title": {
      "de": "Körper, Verletzungen und Behandlung",
      "en": "Body regions, injuries and treatment"
    },
    "summary": {
      "de": "Acht Körperteile, Blutungen und Brüche verlangen passende Versorgung statt einer einzigen Heilzahl.",
      "en": "Eight body regions, bleeding and fractures require suitable treatment rather than a single healing number."
    },
    "keywords": [
      "medicine",
      "medizin",
      "health",
      "gesundheit",
      "first aid",
      "erste hilfe",
      "bandage",
      "verband",
      "fracture",
      "bruch",
      "bleeding",
      "blutung"
    ],
    "related": [
      "infection",
      "revival",
      "death-loot",
      "economy"
    ],
    "sections": {
      "de": [
        {
          "heading": "Körperteilgesundheit und Blut sind verschieden",
          "paragraphs": [
            "First Aid verwaltet Kopf, Brust/Rumpf, beide Arme, beide Beine und beide Füße. Eigene Ergänzungen erfassen Blutvorrat, lokale Blutungen und Brüche. Schwere Verletzungen können Bewegung, Sprinten und den Umgang mit Waffen einschränken.",
            "Nahrung und begrenzte natürliche Heilung beseitigen nicht automatisch alle Blutungen, Brüche und Infektionen. Verbände, Schienen, Blutversorgung und weitere medizinische Gegenstände erfüllen unterschiedliche Aufgaben."
          ]
        },
        {
          "heading": "Eine Behandlung richtig beginnen",
          "paragraphs": [
            "Öffne /medizin oder /medical und wähle den passenden Körperteil und die Behandlung. Geeignete Medizin, Nähe und Sichtkontakt sind nötig. Ein wacher Mitspieler stimmt durch Schleichen zu; ein bewusstloser kann ohne eigene Eingabe gerettet werden.",
            "Halte während der Behandlung still. Bewegung, Schaden, ein geänderter Gegenstand oder fehlende Zustimmung brechen sie ab. Forschung kann die Versorgung durch einen tatsächlich aufgestellten Clan-Arzt ermöglichen; sie erzeugt nicht automatisch einen kostenlosen Arzt oder Heilvorgang.",
            "Warte den vorgesehenen Behandlungseffekt ab: Ein Pflaster ist kein sofortiger Vollheilknopf. Ein volles globales Herzdisplay beweist nicht, dass alle acht Körperteile gesund sind. Infektion, Blutung und Bruch müssen jeweils passend behandelt werden."
          ]
        }
      ],
      "en": [
        {
          "heading": "Body health and blood are different",
          "paragraphs": [
            "First Aid manages the head, chest, both arms, both legs and both feet. Project additions track blood volume, local bleeding and fractures. Serious injuries can restrict movement, sprinting and the use of weapons.",
            "Food and limited natural healing do not automatically remove every bleed, fracture or infection. Bandages, splints, blood supplies and other medical items serve different purposes."
          ]
        },
        {
          "heading": "Starting a treatment correctly",
          "paragraphs": [
            "Open /medizin or /medical and select the appropriate body region and treatment. Suitable supplies, proximity and line of sight are required. A conscious teammate consents by sneaking; an unconscious player can be rescued without their own input.",
            "Stay still during treatment. Movement, damage, a changed held item or missing consent interrupts it. Research can enable care from an actually deployed clan doctor; it does not automatically create a free doctor or treatment.",
            "Allow the intended treatment effect to finish: a bandage is not an instant full-heal button. A full overall heart display does not prove that all eight body regions are healthy. Infection, bleeding and fractures each require the right treatment."
          ]
        }
      ]
    }
  },
  {
    "id": "infection",
    "category": "survival",
    "status": "documented",
    "title": {
      "de": "Zombieinfektion",
      "en": "Zombie infection"
    },
    "summary": {
      "de": "Gegenmittel regulär anwenden: Tests und Antibiotika heilen nicht, Goldäpfel geben keine Infektionsimmunität.",
      "en": "Use the actual antidote through treatment: tests and antibiotics do not cure infection, and golden apples give no infection immunity."
    },
    "keywords": [
      "infection",
      "infektion",
      "antidote",
      "gegenmittel",
      "antibiotics",
      "antibiotika",
      "test",
      "zombie",
      "cure",
      "heilung"
    ],
    "related": [
      "medicine",
      "zombies",
      "revival",
      "economy"
    ],
    "sections": {
      "de": [
        {
          "heading": "Untersuchen, verzögern und heilen",
          "paragraphs": [
            "Die Zombieinfektion ist ein eigenes System und nicht mit einer einzelnen Körperteilwunde gleichzusetzen. Ein Infektionstest schaltet einen zeitlich begrenzten Befund frei. Er ist selbst keine Behandlung; Antibiotika verzögern einen bestehenden Verlauf, ersetzen aber kein Gegenmittel.",
            "Wähle das vorgesehene Zombie-Gegenmittel unter /medizin aus und bestätige die reguläre Behandlung. Sie verbraucht eine Dosis. Normale und verzauberte goldene Äpfel heilen diese Infektion nicht und geben keine entsprechende Apfelimmunität. Milch ist ebenfalls kein Ersatz."
          ]
        },
        {
          "heading": "Rüstung reduziert Risiko, macht aber nicht immun",
          "paragraphs": [
            "Die korrigierten Hordes-Regeln verwenden additive Rüstungswerte unter voller Immunität. Eine endgültige Todesfolge bleibt möglich. Beschaffe geeignete Medizin, bevor eine riskante Tour zur Notfallsuche wird.",
            "Der öffentliche Versorgungshändler bietet frühe Medizin; fortgeschrittene Clanangebote behalten ihre Forschungsbedingungen. Achte auf den sichtbaren Gegenstand und seine Beschreibung: Ein steriler Verband behandelt Wunden und ist kein Zombie-Gegenmittel."
          ]
        },
        {
          "heading": "Die Bestandsmigration gehört dazu",
          "paragraphs": [
            "0.9.2 verwendet 38 zusammengehörige Hordes-Dateien. Die Installationskorrektur migration.1 erhält genau erkannte eigene Hordenregeln und ergänzt fehlende Dateien; unbekannte Abweichungen werden zur Prüfung angehalten.",
            "Die in technischen Fällen gemessenen Rüstungswerte sind keine natürliche Ansteckungsstatistik. Aus vorbereiteter Infektion und erfolgreicher Gegenmittelbehandlung wird hier keine persönliche Spielabnahme oder garantierte Überlebenschance abgeleitet."
          ]
        }
      ],
      "en": [
        {
          "heading": "Examining, delaying and curing",
          "paragraphs": [
            "Zombie infection is a separate system rather than a single body-region wound. An infection test provides a time-limited finding. It is not a treatment itself; antibiotics delay an existing course but do not replace an antidote.",
            "Select the intended zombie antidote under /medizin and confirm the regular treatment. It consumes one dose. Neither ordinary nor enchanted golden apples cure this infection or grant the corresponding apple immunity. Milk is not a substitute either."
          ]
        },
        {
          "heading": "Armour reduces risk without making you immune",
          "paragraphs": [
            "The corrected Hordes rules use additive armour values below full immunity. A fatal outcome remains possible. Obtain suitable medical supplies before a risky trip becomes an emergency search.",
            "The public supply trader offers early medical items; advanced clan offers retain research requirements. Read the actual item name and description: a sterile dressing treats wounds and is not a zombie antidote."
          ]
        },
        {
          "heading": "Migrating the existing configuration matters",
          "paragraphs": [
            "0.9.2 uses 38 related Hordes files. Installer correction migration.1 preserves precisely recognised custom horde rules and adds missing files; unknown differences stop for review.",
            "Armour values measured in technical cases are not a natural infection statistic. Prepared infection and successful antidote treatment are not used here to claim personal playtesting or a guaranteed chance of survival."
          ]
        }
      ]
    }
  },
  {
    "id": "revival",
    "category": "survival",
    "status": "documented",
    "title": {
      "de": "Bewusstlosigkeit und Rettung",
      "en": "Unconsciousness and rescue"
    },
    "summary": {
      "de": "Das begrenzte Rettungsfenster nutzen, ohne Bewusstlosigkeit mit endgültigem Tod zu verwechseln.",
      "en": "Use the limited rescue window without confusing unconsciousness with final death."
    },
    "keywords": [
      "revive",
      "revival",
      "rescue",
      "rettung",
      "wiederbelebung",
      "unconscious",
      "bewusstlos",
      "downed",
      "defibrillator",
      "give up",
      "aufgeben"
    ],
    "related": [
      "medicine",
      "infection",
      "death-loot",
      "controls"
    ],
    "sections": {
      "de": [
        {
          "heading": "Hilfe hat ein Zeitlimit",
          "paragraphs": [
            "Kritischer Kopf- oder Rumpfschaden kann zunächst zur Bewusstlosigkeit führen. Für die dokumentierte Grundlage beträgt das Rettungsfenster höchstens 150 Sekunden einschließlich ausgeloggter Zeit. Weiterer Schaden, Blutverlust oder ausbleibende Hilfe können endgültig töten.",
            "Mitspieler können untersuchen, bandagieren und passende Rettungsmittel einsetzen. Eine Rettung löscht nicht pauschal alle Verletzungen. Ein Reconnect setzt die Frist nicht zurück; Teleportbefehle sind im Liegezustand kein Ausweg."
          ]
        },
        {
          "heading": "Grenzen der Selbstrettung",
          "paragraphs": [
            "Selbstrettung setzt einen tatsächlich vorhandenen geeigneten Defibrillator voraus. Früher zuverlässiger Nachschub ist nicht garantiert. Tragen oder Ziehen bewusstloser Spieler gehört nicht zur dokumentierten Grundlage.",
            "Benutze nur die im eigenen HUD angebotene Aktion zum Aufgeben. Der aktuelle Standard ist gehaltenes F9; persönliche Belegungen können abweichen. Nach Tod, Respawn oder Fokuswechsel zuerst loslassen, bevor du eine neue Halteaktion beginnst."
          ]
        }
      ],
      "en": [
        {
          "heading": "Help has a time limit",
          "paragraphs": [
            "Critical head or chest damage may initially cause unconsciousness. For the documented baseline, the rescue window lasts at most 150 seconds, including time logged out. Further damage, blood loss or missing help can cause final death.",
            "Teammates can examine, bandage and apply suitable rescue supplies. A rescue does not erase every injury. Reconnecting does not reset the deadline; teleport commands are not an escape while downed."
          ]
        },
        {
          "heading": "Limits of self-rescue",
          "paragraphs": [
            "Self-rescue requires an appropriate defibrillator that you actually possess. Reliable early access is not guaranteed. Carrying or dragging unconscious players is not part of the documented baseline.",
            "Use only the give-up action offered by your own HUD. The current default is holding F9; personal bindings may differ. Release the key after death, respawn or loss of focus before starting a new held action."
          ]
        }
      ]
    }
  },
  {
    "id": "death-loot",
    "category": "survival",
    "status": "documented",
    "title": {
      "de": "Tod, Spielerleichen und Verlust",
      "en": "Death, player corpses and loss"
    },
    "summary": {
      "de": "Warum eine Leiche keine Versicherung ist und Bewusstlosigkeit noch keine Leiche erzeugt.",
      "en": "Why a corpse is not insurance, and unconsciousness does not yet create a corpse."
    },
    "keywords": [
      "death",
      "tod",
      "corpse",
      "leiche",
      "grave",
      "grab",
      "loot",
      "verlust",
      "inventory",
      "inventar",
      "respawn"
    ],
    "related": [
      "revival",
      "backpacks",
      "survival",
      "multiplayer"
    ],
    "sections": {
      "de": [
        {
          "heading": "Reale Gegenstände bleiben plünderbar",
          "paragraphs": [
            "Spielerleichen gehören zur dokumentierten Grundlage. Sie können grundsätzlich auch in fremden Claims geplündert werden; gewöhnliche geschützte Kisten werden dadurch nicht öffentlich. Lava und Void bleiben gefährlich.",
            "Die eigene Leiche ist keine Garantie, dass andere deine Sachen liegenlassen oder dass jede Situation verlustfrei rückgängig wird. PvP und Clan-Friendly-Fire bleiben aktiv. Besprich Bergung und Rückzug, bevor ihr aufbrecht."
          ]
        },
        {
          "heading": "Bewusstlosigkeit und Rucksäcke",
          "paragraphs": [
            "Bloße Bewusstlosigkeit ist noch kein endgültiger Tod und erzeugt keine neue Spielerleiche. Innerhalb des begrenzten Fensters kann passende Hilfe noch retten.",
            "Beim endgültigen Tod landet dein realer Rucksack mit Inhalt in der Spielerleiche. Auch diese Tasche kann geplündert werden. Mehr Stauraum ist keine zusätzliche Versicherung und kein Fernzugriff auf verlorene Ausrüstung."
          ]
        }
      ],
      "en": [
        {
          "heading": "Real items remain lootable",
          "paragraphs": [
            "Player corpses are part of the documented baseline. They can generally be looted even inside another clan’s claims; ordinary protected chests do not become public as a result. Lava and the void remain dangerous.",
            "Your corpse does not guarantee that others will leave your equipment alone or that every situation can be reversed without loss. PvP and clan friendly fire stay enabled. Discuss recovery and retreat before leaving."
          ]
        },
        {
          "heading": "Unconsciousness and backpacks",
          "paragraphs": [
            "Unconsciousness alone is not final death and does not create a new player corpse. Appropriate help can still save you within the limited window.",
            "On final death, your real backpack and its contents go into the player corpse. That bag can also be looted. More storage is not additional insurance or remote access to lost equipment."
          ]
        }
      ]
    }
  },
  {
    "id": "clans",
    "category": "community",
    "status": "documented",
    "title": {
      "de": "Clans, Mitglieder und Rechte",
      "en": "Clans, members and permissions"
    },
    "summary": {
      "de": "Eine gemeinsame Identität für Siedlung, Forschung, Kasse und Ausrüstung.",
      "en": "A shared identity for settlement, research, treasury and equipment."
    },
    "keywords": [
      "clan",
      "team",
      "members",
      "mitglieder",
      "permissions",
      "rechte",
      "ranks",
      "ränge",
      "solo",
      "settlement",
      "siedlung"
    ],
    "related": [
      "base-building",
      "research",
      "economy",
      "recruits"
    ],
    "sections": {
      "de": [
        {
          "heading": "Zusammenarbeit ohne Mindestgruppengröße",
          "paragraphs": [
            "Clans verbinden Mitglieder, Ränge, Gebiete und gemeinsame Fortschritte. Auch ein Ein-Personen-Clan kann dieselben Siedlungsstufen erreichen; eine große Gruppe ist keine feste Zugangsvoraussetzung.",
            "Lade Mitglieder bewusst ein und verteile Rechte passend zu euren Aufgaben. Fahrer-, Cargo-, Personal- und Verwaltungsrechte sind nicht automatisch dieselbe Berechtigung. Aktuelle Rechte werden bei empfindlichen Aktionen erneut geprüft.",
            "Im aktuellen Standard dürfen Officer forschen, aber kein Geld entnehmen. Der Anführer kann Rechte einstellen. Öffne /clan oder den Clanbereich im F6-Terminal und prüfe die konkret vergebenen Befugnisse."
          ]
        },
        {
          "heading": "Was dem Clan gehört",
          "paragraphs": [
            "Gemeinsame Forschung und Kasse gehören zum Clan. Persönlicher Gegenstandsbesitz, persönliche Fraktionsbeziehungen und Clanbesitz sind getrennte Dinge. Ein Clanwechsel überträgt keine fremde Forschung.",
            "Die Auflösung eines Clans ist kein kostenloser Ersatzweg: Eigene Soldaten und Fahrzeuge werden nach den vorgesehenen Regeln stillgelegt und echte Ausrüstung bleibt an Bergungsrechte gebunden. PvP zwischen Clanmitgliedern bleibt möglich."
          ]
        }
      ],
      "en": [
        {
          "heading": "Cooperation without a minimum group size",
          "paragraphs": [
            "Clans connect members, ranks, territory and shared progression. A one-person clan can reach the same settlement levels; a large group is not a fixed requirement.",
            "Invite members deliberately and assign permissions to suit your roles. Driving, cargo, personnel and management rights are not automatically the same permission. Sensitive actions recheck current rights.",
            "Under current defaults, officers may research but cannot withdraw money. The leader can configure permissions. Open /clan or the clan area in the F6 terminal and check the rights actually assigned."
          ]
        },
        {
          "heading": "What belongs to the clan",
          "paragraphs": [
            "Shared research and treasury belong to the clan. Personal item ownership, personal faction relationships and clan ownership are separate concepts. Switching clans does not transfer someone else’s research.",
            "Dissolving a clan is not a free replacement route: soldiers and vehicles are deactivated under the intended rules, and recovering real equipment remains permission-bound. PvP between clan members remains possible."
          ]
        }
      ]
    }
  },
  {
    "id": "base-building",
    "category": "community",
    "status": "documented",
    "title": {
      "de": "Basisbau, Gebiete und Verteidigung",
      "en": "Building, territory and defence"
    },
    "summary": {
      "de": "Frei bauen, Gebiete sichern und die Grenzen von Claims verstehen.",
      "en": "Build freely, claim territory and understand the limits of protection."
    },
    "keywords": [
      "base",
      "basis",
      "building",
      "bauen",
      "claims",
      "gebiete",
      "defence",
      "verteidigung",
      "settlement",
      "siedlung",
      "FTB",
      "freebuild"
    ],
    "related": [
      "clans",
      "research",
      "zombies",
      "vehicles"
    ],
    "sections": {
      "de": [
        {
          "heading": "Eure Basis baut ihr selbst",
          "paragraphs": [
            "Normales Freebuild bleibt erhalten. Clans markieren Gebiete über die Gebietsverwaltung und entwickeln ihre Siedlung über acht Stufen. Ein kleines bezahltes HQ mit Clan-Händler ist vorhanden; der Stufenfortschritt ändert vor allem Dachzeichen und Händlerlevel. Eine automatisch wachsende Ortschaft mit großen Funktionsmodulen ist geplant.",
            "Strategische Küchenmaschinen können eigene Forschung und ein passendes Gebiet verlangen. Normale Landwirtschaft und einfache Nahrung bleiben frei. Eine Freischaltung ist keine pauschale Berechtigung für jede Maschine aus jeder Mod."
          ]
        },
        {
          "heading": "Mauern bleiben wichtig",
          "paragraphs": [
            "Eigene Gebiete unterbinden bestimmte neue Zombiegeburten. Zombies von außerhalb können weiterhin hineinlaufen; Claims ersetzen keine physische Verteidigung. Gewöhnliche geschützte Kisten und plünderbare Spielerleichen haben unterschiedliche Zugriffsregeln.",
            "Werkstatt- und Fahrzeugstandorte benötigen tatsächlich freie geeignete Flächen. Ein Menü baut keine große Garage für dich. Fremde normale Blöcke und Kisten bleiben geschützt; PvP und Friendly Fire bleiben davon getrennt aktiv. Bauschutz macht Spieler nicht unverwundbar."
          ]
        }
      ],
      "en": [
        {
          "heading": "You build your own base",
          "paragraphs": [
            "Normal building remains available. Clans mark territory through area management and develop their settlement through eight levels. A small paid HQ with a clan trader exists; level progression mainly changes the roof marker and trader level. An automatically growing town with large functional modules is planned.",
            "Strategic kitchen machines may require your own research and a suitable claimed area. Ordinary farming and basic food remain unrestricted. An unlock is not blanket permission for every machine in every mod."
          ]
        },
        {
          "heading": "Walls still matter",
          "paragraphs": [
            "Claimed territory prevents certain new zombie spawns. Zombies from outside can still enter; claims are not a replacement for physical defence. Ordinary protected chests and lootable player corpses follow different access rules.",
            "Workshop and vehicle sites need genuinely suitable clear space. A menu does not build a large garage for you. Other clans’ ordinary blocks and chests remain protected; PvP and friendly fire stay enabled separately. Building protection does not make players invulnerable."
          ]
        }
      ]
    }
  },
  {
    "id": "research",
    "category": "progression",
    "status": "documented",
    "title": {
      "de": "Forschung und Siedlungsfortschritt",
      "en": "Research and settlement progression"
    },
    "summary": {
      "de": "Dauerhafte Clan-Technologien öffnen Angebote, geben aber selbst keine Gegenstände aus.",
      "en": "Permanent clan technologies unlock offers, but do not issue items themselves."
    },
    "keywords": [
      "research",
      "forschung",
      "progress",
      "fortschritt",
      "technology",
      "technologie",
      "unlock",
      "freischaltung",
      "settlement",
      "siedlungsstufen"
    ],
    "related": [
      "economy",
      "clans",
      "vehicles",
      "recruits"
    ],
    "sections": {
      "de": [
        {
          "heading": "Freischaltung und Einzelkauf",
          "paragraphs": [
            "Die gemeinsame Forschung verwendet Beiträge aus Marken und den geforderten Materialien. Eine bezahlte Technologie gilt dauerhaft für den Clan. Sie erzeugt keinen Gegenstand, keinen Rekruten und kein Fahrzeug.",
            "Nach der Freischaltung bezahlt jedes Mitglied seinen tatsächlichen Kauf getrennt. Geht ein Fahrzeug oder Gegenstand verloren, bleibt die Forschung erhalten; ein Ersatz ist trotzdem ein neuer Kauf.",
            "Forschung läuft über /clan beziehungsweise das Feldterminal, persönliche Käufe über /schwarzmarkt. Der Standard erlaubt Officern die Forschung, aber keine Kassenentnahme. Kontrolliere Voraussetzungen und Rechte vor der Bestätigung."
          ]
        },
        {
          "heading": "Vorschau ist nicht Verfügbarkeit",
          "paragraphs": [
            "Acht Siedlungsstufen strukturieren die Entwicklung. Auch ein Solo-Clan kann vorankommen. Kosten, Voraussetzungen und Fortschrittstempo sind vorläufig; daraus folgt keine garantierte Spieldauer.",
            "Ein sichtbarer Katalogpunkt kann gesperrt oder geplant sein. In 0.9.2 sind 22 Forschungen aktiv. Weitere Berufsrollen, Militärgarage, Kampfhelikopter und große Siedlungsmodule werden durch eine sichtbare Vorschau nicht nutzbar. Es gibt noch kein umfassendes fertiges Berufs-, Industrie- oder Casino-Endspiel."
          ]
        }
      ],
      "en": [
        {
          "heading": "Unlocking and purchasing",
          "paragraphs": [
            "Shared research uses contributed tokens and required materials. A paid technology remains unlocked for the clan. It does not create an item, recruit or vehicle.",
            "After unlocking, each member pays separately for an actual purchase. Losing a vehicle or item does not remove the research; a replacement is still a new purchase.",
            "Research uses /clan or the field terminal, while personal purchases use /schwarzmarkt. Defaults allow officers to research but not to withdraw from the treasury. Check requirements and permissions before confirming."
          ]
        },
        {
          "heading": "A preview is not availability",
          "paragraphs": [
            "Eight settlement levels structure development. A solo clan can progress too. Costs, requirements and progression speed are provisional; they do not establish a guaranteed playtime.",
            "A visible catalogue entry may be locked or planned. There are 22 active research technologies in 0.9.2. Further professions, a military garage, combat helicopters and large settlement modules do not become usable through a preview. An extensive completed professions, industry or casino endgame does not yet exist."
          ]
        }
      ]
    }
  },
  {
    "id": "economy",
    "category": "progression",
    "status": "documented",
    "title": {
      "de": "Händler, Marken und gemeinsame Kasse",
      "en": "Traders, tokens and shared treasury"
    },
    "summary": {
      "de": "Echte Versorgungsmarken und Komponenten verbinden Beute, Forschung und Einkauf.",
      "en": "Real supply tokens and components connect loot, research and purchasing."
    },
    "keywords": [
      "economy",
      "wirtschaft",
      "trader",
      "händler",
      "supply tokens",
      "versorgungsmarken",
      "money",
      "geld",
      "treasury",
      "kasse",
      "shop"
    ],
    "related": [
      "research",
      "loot",
      "weapons",
      "clans"
    ],
    "sections": {
      "de": [
        {
          "heading": "Keine umbenannten Ersatzmünzen",
          "paragraphs": [
            "Die Wirtschaft verwendet eigene Versorgungsmarken sowie Elektronikschrott, mechanische Teile, medizinische Vorräte, militärische Komponenten, Forschungsunterlagen und technische Handbücher. Umbenannte gewöhnliche Gegenstände sind keine gültige Währung.",
            "Mitglieder tragen echte Marken zur gemeinsamen Kasse bei. Forschung und Materialbeiträge sind gemeinsamer Fortschritt; der spätere persönliche Einzelkauf bleibt eine weitere Zahlung."
          ]
        },
        {
          "heading": "Händler und vorläufiges Balancing",
          "paragraphs": [
            "Öffentliche Händler decken Grundausrüstung ab. Der verlässliche Nachkauf fortgeschrittener Ausrüstung folgt dem Forschungs-Katalog. Gefundene oder gehandelte tragbare Ausrüstung darf grundsätzlich weiterverwendet werden.",
            "Marken können aus geeigneter Beute und begrenzten Aufträgen stammen. Es gibt keinen unbegrenzten NPC-Ankauf gewöhnlicher Rohstoffe als Geldquelle. Forschungskosten, persönliche Käufe und Betriebsausgaben bleiben getrennt; die Preise wurden für 0.9.2 nicht neu balanciert."
          ]
        },
        {
          "heading": "Kosten sind keine Spielzeitmessung",
          "paragraphs": [
            "Alle Preise bleiben vorläufige Testwerte. Vorbereitete Testmarken und Komponenten sind kein regulär erspieltes Einkommen. Es gibt keine belastbare Stundenangabe bis zum ersten Fahrzeug oder Helikopter.",
            "Langfristiges Balancing braucht normale gemeinsame Survival-Sitzungen mit tatsächlichen Einnahmen, Verlusten und Materialengpässen. Ein berechneter Markenpool beweist kein Nettoeinkommen pro Stunde."
          ]
        }
      ],
      "en": [
        {
          "heading": "Renamed substitute coins do not count",
          "paragraphs": [
            "The economy uses project supply tokens alongside electronics scrap, mechanical parts, medical supplies, military components, research notes and technical manuals. Renamed ordinary items are not valid currency.",
            "Members contribute real tokens to the shared treasury. Research and material contributions are shared progression; a later personal purchase remains another payment."
          ]
        },
        {
          "heading": "Traders and provisional balance",
          "paragraphs": [
            "Public traders cover basic equipment. Reliable access to advanced equipment follows the research catalogue. Found or traded portable equipment can generally still be used.",
            "Tokens can come from eligible loot and bounded missions. There is no unlimited NPC purchasing of ordinary raw materials as a source of money. Research costs, personal purchases and operating expenses remain separate; prices were not rebalanced for 0.9.2."
          ]
        },
        {
          "heading": "Costs are not a playtime measurement",
          "paragraphs": [
            "All prices remain provisional test values. Prepared test tokens and components are not normally earned income. There is no reliable number of hours to a first vehicle or helicopter.",
            "Long-term balance needs ordinary shared survival sessions with actual income, losses and material shortages. A calculated token pool does not establish net income per hour."
          ]
        }
      ]
    }
  },
  {
    "id": "recruits",
    "category": "community",
    "status": "documented",
    "title": {
      "de": "Rekruten und NPC-Ausrüstung",
      "en": "Recruits and NPC equipment"
    },
    "summary": {
      "de": "Personal erwerben, selbst ausrüsten und mit begrenzten echten Vorräten einsetzen.",
      "en": "Acquire personnel, equip them yourself and deploy them with finite real supplies."
    },
    "keywords": [
      "NPC",
      "recruit",
      "rekrut",
      "personnel",
      "personal",
      "soldier",
      "soldat",
      "guard",
      "wache",
      "equipment",
      "ausrüstung",
      "commands",
      "befehle"
    ],
    "related": [
      "diplomacy",
      "ammunition",
      "research",
      "clans"
    ],
    "sections": {
      "de": [
        {
          "heading": "Ein Vertrag ist noch keine ausgerüstete Einheit",
          "paragraphs": [
            "Passende Forschung und ein separat bezahlter Rekrutierungsvertrag ermöglichen eigenes Personal. Löse den Vertrag nur auf einer freien sicheren Fläche im vorgesehenen eigenen Gebiet ein. Ein bloß ungeladener, bereits ausgegebener NPC wird nicht automatisch ersetzt.",
            "Öffne /personal oder /personnel für die Verwaltung. Waffen, passende endliche Munition und Rüstung legt ihr selbst in das echte NPC-Inventar. Ein Grundrekrut erhält keine kostenlosen Waffenpakete und keine automatische Nachversorgung."
          ]
        },
        {
          "heading": "Nähe, Rechte und dauerhafter Verlust",
          "paragraphs": [
            "Befehle umfassen Folgen, Halten, Bewachen, Patrouillieren und Feuer einstellen. Die Inventaröffnung verlangt einen lebenden geladenen NPC, aktuelles Clanrecht, höchstens acht Blöcke dreidimensionalen Abstand und Sichtkontakt. Befehle verlangen höchstens 32 Blöcke und Sichtkontakt; ein offenes Inventar ist keine dauerhafte Zugriffserlaubnis.",
            "Rekruten laufen mit tatsächlicher Wegfindung. Es gibt keinen allgemeinen Fernrückruf oder automatisches Nachteleportieren. Sie können dauerhaft sterben; ein Ersatz übernimmt nicht die Erfahrung des Verstorbenen. Echte Ausrüstung und generierte Gegnerbeute sind getrennte Dinge."
          ]
        },
        {
          "heading": "Ausrüstung bei Tod und offene Rollen",
          "paragraphs": [
            "0.9.2 gibt beigesteuerte Ausrüstung bezahlter Rekruten beim Tod über die eigene Personalverwaltung zurück, auch wenn die native Besitzerzuordnung verloren ging. Das ersetzt keine historisch verschwundenen Gegenstände und belebt keinen toten Rekruten wieder.",
            "Sechs Kampfklassen sind aktiv. Zusätzliche Berufe wie Koch, Landwirt, Mechaniker und Wissenschaftler sind geplant. Ein sichtbarer Katalogpunkt oder ein NPC vor einem Block ist noch kein arbeitender Beruf."
          ]
        }
      ],
      "en": [
        {
          "heading": "A contract is not an equipped unit",
          "paragraphs": [
            "Suitable research and a separately paid recruitment contract provide access to personnel. Redeem the contract only on a clear, safe surface in the intended claimed area. A merely unloaded NPC that was already issued is not automatically replaced.",
            "Open /personal or /personnel for management. You place weapons, compatible finite ammunition and armour into the real NPC inventory yourself. A basic recruit receives neither a free weapons package nor automatic resupply."
          ]
        },
        {
          "heading": "Proximity, permissions and permanent loss",
          "paragraphs": [
            "Commands include following, holding, guarding, patrolling and ceasing fire. Opening the inventory requires a living loaded NPC, current clan rights, a three-dimensional distance of at most eight blocks and line of sight. Commands require at most 32 blocks and line of sight; an open inventory is not permanent access permission.",
            "Recruits move with actual pathfinding. There is no general remote recall or automatic teleport to catch up. They can die permanently; a replacement does not inherit the deceased recruit’s experience. Real equipment and generated enemy loot are separate."
          ]
        },
        {
          "heading": "Equipment on death and future roles",
          "paragraphs": [
            "0.9.2 returns contributed equipment from paid recruits on death through its own personnel records, even if the native ownership link was lost. This does not replace historically missing items or revive a dead recruit.",
            "Six combat classes are active. Additional professions such as cook, farmer, mechanic and scientist are planned. A visible catalogue entry or an NPC standing in front of a block is not yet a working profession."
          ]
        }
      ]
    }
  },
  {
    "id": "diplomacy",
    "category": "community",
    "status": "documented",
    "title": {
      "de": "Fraktionen, Ruf und Diplomatie",
      "en": "Factions, reputation and diplomacy"
    },
    "summary": {
      "de": "Sechs Fraktionen und persönliche Beziehungen machen Menschen zu mehr als austauschbaren Gegnern.",
      "en": "Six factions and personal relationships make humans more than interchangeable enemies."
    },
    "keywords": [
      "faction",
      "fraktion",
      "reputation",
      "ruf",
      "diplomacy",
      "diplomatie",
      "NPC",
      "survivors",
      "überlebende",
      "raiders",
      "plünderer"
    ],
    "related": [
      "recruits",
      "clans",
      "missions",
      "economy"
    ],
    "sections": {
      "de": [
        {
          "heading": "Sechs dokumentierte Fraktionen",
          "paragraphs": [
            "Freie Überlebende, Ascheplünderer, Restkommando Nord, Grauweg-Karawane, Eiserner Pakt und Hoffnungswacht besitzen eigene Beziehungen. Persönlicher Ruf bleibt bei dir, auch wenn du den Clan wechselst. Ein freundlicher Clan löscht nicht automatisch deine eigenen Taten.",
            "Öffne /diplomatie oder /diplomacy für Beziehungen und Kontakte. Unprovozierte Angriffe und Morde können persönliche und gemeinsame Folgen haben. Ein versehentlicher einzelner Treffer ist nicht gleich ein sofortiger Clan-Krieg."
          ]
        },
        {
          "heading": "Kontakte und begrenzte Aufträge",
          "paragraphs": [
            "Begrenzte Fraktionslieferungen verlangen Nahrung, Handelsmaterial, Militärkomponenten, Söldnervorräte oder Medizin. Geeigneter Ruf und ein realer friedlicher Kontakt in der Nähe sind nötig. Die Lieferungen können Ruf und eine begrenzte Markenbelohnung geben; sie verbrauchen echte Güter und unterliegen Abständen und Tagesbudgets.",
            "Ein umfassendes eigenständig wechselndes politisches Bündnissystem ist geplant. Die physischen Expeditionen über /missionen sind ein anderes vorhandenes System mit eigenen Zielen, Teilnahmebedingungen und Belohnungspools."
          ]
        }
      ],
      "en": [
        {
          "heading": "Six documented factions",
          "paragraphs": [
            "Free Survivors, Ash Raiders, Northern Remnant, Grey Road Caravan, Iron Pact and Hope Watch have their own relationships. Personal reputation stays with you when changing clans. A friendly clan does not automatically erase your own actions.",
            "Open /diplomatie or /diplomacy for relationships and contacts. Unprovoked attacks and murders can have personal and shared consequences. A single accidental hit is not the same as an immediate clan war."
          ]
        },
        {
          "heading": "Contacts and bounded requests",
          "paragraphs": [
            "Bounded faction deliveries require food, trade materials, military components, mercenary supplies or medicine. Suitable reputation and an actual peaceful contact nearby are required. Deliveries can award reputation and a limited token reward; they consume real supplies and have cooldowns and daily budgets.",
            "A comprehensive political system with independently shifting alliances is planned. Physical expeditions through /missionen are a separate existing system with their own objectives, eligibility requirements and reward pools."
          ]
        }
      ]
    }
  },
  {
    "id": "backpacks",
    "category": "equipment",
    "status": "documented",
    "title": {
      "de": "Rucksäcke und Stauraum",
      "en": "Backpacks and storage"
    },
    "summary": {
      "de": "Fünf Größen, echte Inhalte und ein eigenes Todesrisiko. B öffnet deinen physischen Rucksack.",
      "en": "Five sizes, real contents and a real risk of loss. B opens your physical backpack."
    },
    "keywords": [
      "backpack",
      "rucksack",
      "bag",
      "tasche",
      "storage",
      "stauraum",
      "Curios",
      "B",
      "slots",
      "plätze"
    ],
    "related": [
      "versions",
      "death-loot",
      "research",
      "loot"
    ],
    "sections": {
      "de": [
        {
          "heading": "Die passende Größe freischalten und kaufen",
          "paragraphs": [
            "In 0.9.2 gibt es fünf Rucksackgrößen mit 9, 18, 27, 36 und 45 Plätzen. Die einfache Tasche ist ohne Clan beim Versorgungshändler erhältlich. Größere Varianten benötigen gemeinsame Forschung und einen separaten persönlichen Einzelkauf.",
            "B beziehungsweise /rucksack oder /backpack öffnet deine eigene verfügbare Tasche. Sie wird im Curios-Rückenslot getragen, während normale Rüstung angelegt bleibt. Die Größe ist eine echte Kapazitätsgrenze; ein unpassender zusätzlicher Stack passt nicht in eine volle Tasche."
          ]
        },
        {
          "heading": "Stauraum ohne Versicherung",
          "paragraphs": [
            "Upgrades, verschachtelte Taschen, kostenlose Rezepte und Fernzugriff bleiben gesperrt. Mehr Stauraum ersetzt weder passende Vorräte noch einen vernünftigen Rückweg.",
            "Beim endgültigen Tod landet die reale Tasche mit Inhalt in der Spielerleiche und ist plünderbar. Bloße Bewusstlosigkeit erzeugt keine neue Leiche. Preise und Forschungsbedingungen bleiben vorläufige Spielwerte."
          ]
        },
        {
          "heading": "Einstellungen beim Update erhalten",
          "paragraphs": [
            "Die Installationskorrektur migration.1 erhält die genau erkannte vollständige bestehende Rucksackkonfiguration, wenn ihre vorgesehenen Zielwerte bereits stimmen. Zusätzliche bisherige Optionen werden nicht durch eine kürzere Vorlage entfernt.",
            "Unbekannte Abweichungen bleiben ein Prüfgrund. Setze eine vorhandene Konfiguration nicht vorschnell zurück, nur um einen Updatehinweis zu übergehen."
          ]
        }
      ],
      "en": [
        {
          "heading": "Unlocking and buying the right size",
          "paragraphs": [
            "0.9.2 includes five backpack sizes with 9, 18, 27, 36 and 45 slots. A basic bag is available from the supply trader without a clan. Larger versions require shared research and a separate personal purchase.",
            "B or /rucksack or /backpack opens your own available bag. It is worn in the Curios back slot while normal armour remains equipped. Size is an actual capacity limit; an incompatible extra stack does not fit into a full bag."
          ]
        },
        {
          "heading": "Storage without insurance",
          "paragraphs": [
            "Upgrades, nested bags, free recipes and remote access remain disabled. More storage replaces neither suitable supplies nor a sensible return route.",
            "On final death, the real bag and its contents go into the player corpse and can be looted. Unconsciousness alone does not create a new corpse. Prices and research requirements remain provisional gameplay values."
          ]
        },
        {
          "heading": "Preserving settings during an update",
          "paragraphs": [
            "Installer correction migration.1 preserves the precisely recognised complete existing backpack configuration when its intended target values already match. Extra existing options are not removed by replacing it with a shorter template.",
            "Unknown differences still require review. Do not reset an existing configuration in haste just to get past an update message."
          ]
        }
      ]
    }
  },
  {
    "id": "missions",
    "category": "progression",
    "status": "documented",
    "title": {
      "de": "Missionen und Expeditionen",
      "en": "Missions and expeditions"
    },
    "summary": {
      "de": "Fünf physische Auftragsarten mit echten Weltzielen und einem gemeinsamen Belohnungspool.",
      "en": "Five physical mission types with real world objectives and a shared reward pool."
    },
    "keywords": [
      "mission",
      "quest",
      "expedition",
      "auftrag",
      "bergung",
      "recovery",
      "bounty",
      "kopfgeld",
      "escort",
      "eskorte",
      "defence",
      "verteidigung"
    ],
    "related": [
      "versions",
      "diplomacy",
      "loot",
      "backpacks"
    ],
    "sections": {
      "de": [
        {
          "heading": "Fünf Auftragsarten mit Weltzielen",
          "paragraphs": [
            "/missionen öffnet Bergung, Kopfgeld, Verteidigung, Reparatur und Eskorte. Die Beschreibung nennt Ort, Ziel und Fortschritt. Reale Nähe und ein tatsächlicher Beitrag sind für Teilnahme und Belohnung nötig; bloßer AFK-Beitritt reicht nicht.",
            "Bergung nutzt den zugehörigen Cache, Kopfgeld einen konkreten Gegner und Verteidigung mehrere Auftragswellen. Reparatur verlangt tatsächliche Arbeit an den angezeigten Punkten. Bei Eskorte begleitest du einen echten verletzlichen Überlebenden."
          ]
        },
        {
          "heading": "Gemeinsamer Pool statt Auszahlung pro Kopf",
          "paragraphs": [
            "Der feste Belohnungspool wird unter berechtigten aktiven Mitspielern geteilt. Bei vollem Inventar bleibt der Anspruch zur späteren Abholung bestehen. Wiederholtes Abholen darf denselben Anspruch nicht erneut auszahlen.",
            "Abstände, Teilnehmer- und Tageslimits sowie geeignete freie Standorte begrenzen Aufträge. Ein erreichtes Tageslimit wird als solches gemeldet. Die verfügbare Poolgröße ist keine Einkommensgarantie oder gemessene Spielzeit."
          ]
        },
        {
          "heading": "Korrekturen und aktuelle Grenzen",
          "paragraphs": [
            "0.9.2 korrigiert die Eskorte in geprüften Warte- und Navigationszuständen. Normale Physik und Restbewegung sind kein vollständiges Einfrieren. Geländetypen, Wegfindung und reale Bedrohungen bleiben relevant.",
            "Ein normaler Spielerknopf zum Missionsabbruch ist weiterhin nicht implementiert. Neue kleine Standorte verwenden geprüfte freie Flächen; vorhandene Gebäude und Kisten werden nicht pauschal umgebaut. Persönliche Beute erneuert sich nicht einfach beim Neustart."
          ]
        }
      ],
      "en": [
        {
          "heading": "Five mission types with world objectives",
          "paragraphs": [
            "/missionen opens recovery, bounty, defence, repair and escort missions. The description provides location, objective and progress. Physical proximity and an actual contribution are required for participation and rewards; joining while AFK is not enough.",
            "Recovery uses its assigned cache, bounty a specific enemy and defence several mission waves. Repair requires actual work at the indicated points. Escort involves accompanying a real, vulnerable survivor."
          ]
        },
        {
          "heading": "A shared pool rather than payment per person",
          "paragraphs": [
            "The fixed reward pool is shared among eligible active teammates. A claim remains available for later collection if the inventory is full. Repeated collection must not pay the same claim again.",
            "Cooldowns, participant and daily limits, and suitable clear sites constrain missions. A reached daily limit is reported as such. The available pool is not an income guarantee or measured playtime."
          ]
        },
        {
          "heading": "Corrections and current limits",
          "paragraphs": [
            "0.9.2 corrects escort behaviour in tested waiting and navigation states. Normal physics and residual movement are not a complete freeze. Terrain, pathfinding and real threats still matter.",
            "A normal player button for cancelling a mission is still not implemented. New small sites use checked clear areas; existing buildings and chests are not broadly rebuilt. Personal loot does not simply replenish on restart."
          ]
        }
      ]
    }
  },
  {
    "id": "loot",
    "category": "progression",
    "status": "documented",
    "title": {
      "de": "Beute und Fortschrittskomponenten",
      "en": "Loot and progression components"
    },
    "summary": {
      "de": "Gemeinsame Stadtbeute, Bossbelohnungen und persönliche endliche POI-Kisten unterscheiden.",
      "en": "Understand shared city loot, boss rewards and finite personal POI chests."
    },
    "keywords": [
      "loot",
      "beute",
      "chest",
      "kiste",
      "components",
      "komponenten",
      "manual",
      "handbuch",
      "city",
      "stadt",
      "Lootr",
      "boss"
    ],
    "related": [
      "economy",
      "research",
      "missions",
      "death-loot"
    ],
    "sections": {
      "de": [
        {
          "heading": "Funde sind keine garantierte Auszahlung",
          "paragraphs": [
            "Stadtkisten können zusätzliche HoodZombie-Komponenten enthalten. Bosszombies können militärische Komponenten, Forschungsunterlagen und technische Handbücher liefern. Diese Komponenten verbinden Erkundung mit der gemeinsamen Forschung.",
            "Ein möglicher Lootpool ist keine Garantie für einen bestimmten Fund. Bereits geplünderte Kisten werden nicht nachträglich pauschal gefüllt. Seltene fertige Waffen und Spielerhandel bleiben von verlässlichen forschungsgebundenen Nachkäufen zu unterscheiden."
          ]
        },
        {
          "heading": "Persönliche und gemeinsame Beute unterscheiden",
          "paragraphs": [
            "Ausdrücklich platzierte persönliche Loot-Kisten an kleinen Standorten haben pro Spieler eigenen einmaligen Inhalt. Das wandelt nicht automatisch alle alten Stadtcontainer, Fahrzeuglager oder Spielerleichen in persönliche Kisten um.",
            "Ein Standort kann später für einen anderen zulässigen Auftrag wiederverwendet werden. Bereits geleerte globale Caches oder persönliche Restbestände erneuern sich dadurch nicht. Auch ein Neustart füllt sie nicht einfach auf."
          ]
        }
      ],
      "en": [
        {
          "heading": "A possible find is not a guaranteed payment",
          "paragraphs": [
            "City chests can contain additional HoodZombie components. Boss zombies can provide military components, research notes and technical manuals. These connect exploration with shared research.",
            "A possible loot pool does not guarantee a particular find. Already looted chests are not broadly replenished after the fact. Rare finished weapons and player trading are separate from reliable research-gated repurchases."
          ]
        },
        {
          "heading": "Distinguish personal and shared loot",
          "paragraphs": [
            "Explicitly placed personal loot chests at small sites have separate one-time contents for each player. This does not automatically turn every old city container, vehicle inventory or player corpse into a personal chest.",
            "A site may later be reused for another eligible mission. This does not refresh already emptied global caches or remaining personal supplies. Restarting does not simply replenish them either."
          ]
        }
      ]
    }
  },
  {
    "id": "multiplayer",
    "category": "community",
    "status": "documented",
    "title": {
      "de": "Gemeinsam spielen",
      "en": "Playing together"
    },
    "summary": {
      "de": "Private Einladungen, passende Clientversionen und Zusammenarbeit mit echten Risiken.",
      "en": "Private invitations, matching client versions and cooperation with real risks."
    },
    "keywords": [
      "multiplayer",
      "mehrspieler",
      "co-op",
      "koop",
      "server",
      "join",
      "beitreten",
      "whitelist",
      "invite",
      "einladung",
      "friends",
      "freunde"
    ],
    "related": [
      "first-steps",
      "clans",
      "revival",
      "troubleshooting"
    ],
    "sections": {
      "de": [
        {
          "heading": "Zugang wird persönlich geteilt",
          "paragraphs": [
            "HoodZombie ist derzeit für eine private eingeladene Gruppe vorgesehen. Es gibt keine öffentliche Serveradresse, Registrierung oder offene Spieleraufnahme auf dieser Website. Zugangsdaten und Verbindungsinformationen erhältst du ausschließlich über den Betreiber.",
            "Alle Beteiligten brauchen ein gültiges Minecraft-Java-Spielrecht und einen zusammenpassenden freigegebenen 0.9.2-Client. Die aktuelle lokale Installation verwendet Revision migration.1. Ein öffentlicher Serverping allein würde keine Forge- oder Modpack-Kompatibilität belegen."
          ]
        },
        {
          "heading": "Kooperation bleibt eine Entscheidung",
          "paragraphs": [
            "Gemeinsame Forschung, Kasse, Personal und Fahrzeuge unterstützen Zusammenarbeit. Besprecht Zuständigkeiten und Berechtigungen. PvP und Friendly Fire sind auch innerhalb des Clans aktiv; Teammitgliedschaft macht euch nicht gegeneinander unverwundbar.",
            "Medizinische Hilfe kann innerhalb des Rettungsfensters entscheidend sein. Ein bewusstloser Spieler, ein leerer Fahrzeugtank oder ein schlecht ausgerüsteter Rekrut lässt sich nicht durch bloße Mitgliedschaft automatisch beheben."
          ]
        }
      ],
      "en": [
        {
          "heading": "Access is shared personally",
          "paragraphs": [
            "HoodZombie is currently intended for a private invited group. This website offers no public server address, registration or open recruitment. Receive access and connection information only through the operator.",
            "Everyone needs a valid Minecraft Java entitlement and a matching approved 0.9.2 client. The current local installation uses revision migration.1. A public server ping alone would not prove Forge or modpack compatibility."
          ]
        },
        {
          "heading": "Cooperation remains a choice",
          "paragraphs": [
            "Shared research, treasury, personnel and vehicles support cooperation. Discuss responsibilities and permissions. PvP and friendly fire remain active even within a clan; team membership does not make you invulnerable to one another.",
            "Medical help can be decisive within the rescue window. Membership alone cannot automatically fix an unconscious player, an empty fuel tank or a poorly equipped recruit."
          ]
        }
      ]
    }
  },
  {
    "id": "troubleshooting",
    "category": "troubleshooting",
    "status": "documented",
    "title": {
      "de": "Startprobleme und sichere Fehlerbehebung",
      "en": "Startup issues and safe troubleshooting"
    },
    "summary": {
      "de": "Versionen prüfen, Fehler bewahren und persönliche Einstellungen nicht vorschnell löschen.",
      "en": "Check versions, keep error details and avoid deleting personal settings in haste."
    },
    "keywords": [
      "error",
      "fehler",
      "crash",
      "absturz",
      "support",
      "repair",
      "reparieren",
      "update",
      "installation",
      "troubleshooting",
      "startprobleme",
      "migration",
      "migration.1",
      "unknown",
      "unbekannt",
      "hordes",
      "backup",
      "sicherung",
      "restore",
      "wiederherstellung"
    ],
    "related": [
      "versions",
      "first-steps",
      "controls",
      "multiplayer"
    ],
    "sections": {
      "de": [
        {
          "heading": "Mit dem passenden Bestand beginnen",
          "paragraphs": [
            "Prüfe zuerst Minecraft-, Forge-, Java- und Modpackversion einschließlich Installationsrevision. Aktuell gehört 0.9.2 / migration.1 zusammen. Ein interner Modname 0.9.0 oder die unveränderte Brücke 0.9.1 ist allein kein Versionsfehler. Eine zufällige neuere Moddatei ist kein passender Ersatz.",
            "Schließe Minecraft persönlich vollständig, bevor du ein vom Betreiber freigegebenes Clientupdate anwendest. Beende keine fremden Prozesse und ändere nicht versuchsweise bestehende offizielle Launcherprofile."
          ]
        },
        {
          "heading": "Fehler nachvollziehbar melden",
          "paragraphs": [
            "Bewahre die konkrete Fehlermeldung und den Versionsstand auf. Teile nur die zur Diagnose nötigen Angaben mit dem Betreiber; prüfe Protokolle und Screenshots vor Weitergabe auf persönliche Daten. Passwörter, OAuth-Codes und Tokens gehören nie in eine Supportnachricht.",
            "Eine gesperrte Direktanmeldung im Launcher ist bei ausstehender Minecraft-Dienstfreigabe beabsichtigt. Ein sichtbarer Skin beweist keine Anmeldung. Launcher 0.5.1 integriert den lokal freigegebenen Gameplaystand 0.9.2 / migration.1; daraus folgt keine öffentliche Verfügbarkeit oder persönliche Spielabnahme."
          ]
        },
        {
          "heading": "Wenn eine Migration sicher stoppt",
          "paragraphs": [
            "Die 0.9.2-Bestandsmigration prüft bekannte Konfigurationsstände vor anderen Updateänderungen. Genau freigegebene eigene Hordes-Dateien und die passende vollständige Rucksackkonfiguration werden erhalten. Unbekannte Abweichungen stoppen zur Prüfung, statt still überschrieben zu werden.",
            "Bewahre die Meldung und wende dich an den Betreiber. Lösche keine Journale und ersetze keine persönlichen Konfigurationen, um die Prüfung zu umgehen. Eine vollständige zusammengehörige Sicherung ist mehr als ein Versionszeiger; bei einer Wiederherstellung muss der aktuelle lokale Profilhinweis erhalten bleiben."
          ]
        }
      ],
      "en": [
        {
          "heading": "Start with matching components",
          "paragraphs": [
            "First check Minecraft, Forge, Java and modpack versions, including the installer revision. The current matching set is 0.9.2 / migration.1. An internal mod name of 0.9.0 or the unchanged bridge 0.9.1 alone is not a version error. A random newer mod file is not a suitable replacement.",
            "Personally close Minecraft completely before applying an operator-approved client update. Do not terminate someone else’s processes or experiment with existing official launcher profiles."
          ]
        },
        {
          "heading": "Report a useful, safe error",
          "paragraphs": [
            "Keep the exact error message and version information. Share only necessary details with the operator; review logs and screenshots for personal information before sending them. Passwords, OAuth codes and tokens never belong in a support message.",
            "Blocked direct sign-in in the launcher is intentional while Minecraft Services approval is pending. A visible skin does not prove authentication. Launcher 0.5.1 integrates the locally approved gameplay 0.9.2 / migration.1; this does not establish public availability or personal gameplay acceptance."
          ]
        },
        {
          "heading": "When a migration stops safely",
          "paragraphs": [
            "The 0.9.2 migration checks recognised configuration states before other update changes. Precisely approved custom Hordes files and the matching complete backpack configuration are preserved. Unknown differences stop for review rather than being silently overwritten.",
            "Keep the message and contact the operator. Do not delete journals or replace personal configuration to bypass the check. A complete coherent backup is more than a version pointer; restoration must preserve the current local profile hint."
          ]
        }
      ]
    }
  }
];

/** Stable website routes for every reviewed canonical wiki entry. */
export const canonicalWikiTargets: Record<string, string> = {
  start: 'first-steps', terminal: 'controls', backpacks: 'backpacks',
  expeditions: 'missions', personnel: 'recruits', medicine: 'medicine',
  vehicles: 'vehicles', loot: 'loot', research: 'research', economy: 'economy',
  bridge: 'bridge', 'planned-world': 'planned-world', 'planned-systems': 'planned-systems',
  settlement: 'settlement', 'npc-classes': 'npc-classes', factions: 'diplomacy',
  'catalog-arms': 'catalog-arms', 'catalog-medical': 'catalog-medical',
  'catalog-supplies': 'catalog-supplies', 'catalog-services': 'catalog-services',
  recipes: 'recipes', migration: 'migration', troubleshooting: 'troubleshooting',
};

interface CanonicalWikiEntry {
  id: string;
  title: Localized<string>;
  body: Localized<string>;
  status: string;
  visibility?: string;
  publishedAt?: string;
}
type NewArticleDetails = Pick<WikiArticle, 'category' | 'summary' | 'keywords' | 'related'>;
const newArticleDetails: Record<string, NewArticleDetails> = {
  bridge: {
    category: 'getting-started',
    summary: { de: 'Was der lokale Profilhinweis enthält, wann er entsteht und warum er keine Anmeldung ist.', en: 'What the local profile hint contains, when it is written and why it is not sign-in.' },
    keywords: ['skin', 'bridge', 'brücke', 'profil', 'profile', 'privacy', 'datenschutz', 'opt-in', 'identity', 'identität'],
    related: ['first-steps', 'versions', 'migration', 'troubleshooting'],
  },
  'planned-world': {
    category: 'survival',
    summary: { de: 'Große neue Stadtgebiete, Konvois und NPC-Außenposten bleiben Wünsche. Kleine POIs und fünf Missionstypen sind bereits vorhanden.', en: 'Large new districts, convoys and NPC outposts remain requests. Small POIs and five mission types already exist.' },
    keywords: ['planned', 'geplant', 'roadmap', 'welt', 'world', 'hospital', 'krankenhaus', 'police', 'polizei', 'convoy', 'konvoi'],
    related: ['loot', 'missions', 'base-building', 'planned-systems'],
  },
  'planned-systems': {
    category: 'progression',
    summary: { de: 'Industrie, Kasino, neue Arbeitsberufe und bewaffnete Militärtechnik sind keine aktivierten Systeme.', en: 'Industry, casino, new working professions and armed military technology are not activated systems.' },
    keywords: ['planned', 'geplant', 'industry', 'industrie', 'casino', 'kasino', 'military', 'militär', 'create', 'jobs', 'berufe'],
    related: ['research', 'catalog-services', 'npc-classes', 'helicopter'],
  },
  settlement: {
    category: 'community',
    summary: { de: 'Alle acht Siedlungsstufen mit exakten Übergangskosten, Gebietsmaximum und Claim-Bedingungen.', en: 'All eight settlement levels with exact transition costs, claim limits and territory requirements.' },
    keywords: ['settlement', 'siedlung', 'levels', 'stufen', 'claims', 'gebiete', 'costs', 'kosten', 'clan', 'hq'],
    related: ['clans', 'base-building', 'research', 'economy'],
  },
  'npc-classes': {
    category: 'community',
    summary: { de: 'Sechs aktive Klassen: Forschungsstufe, Fraktion, Mindestruf und Preis pro gebundenem Rekrutierungsvertrag.', en: 'Six active classes: research level, faction, minimum reputation and price per bound recruitment contract.' },
    keywords: ['NPC', 'classes', 'klassen', 'recruitment', 'rekrutierung', 'contract', 'vertrag', 'reputation', 'ruf', 'personnel', 'personal'],
    related: ['recruits', 'diplomacy', 'research', 'catalog-services'],
  },
  'catalog-arms': {
    category: 'equipment',
    summary: { de: 'Konfigurierte Waffen-, Munitions- und Aufsatzangebote mit Stückzahl, persönlichem Kaufpreis und Forschungsgrenze.', en: 'Configured weapon, ammunition and attachment offers with quantities, personal purchase prices and research gates.' },
    keywords: ['catalog', 'katalog', 'price', 'preis', 'weapon', 'waffe', 'ammo', 'munition', 'attachments', 'aufsätze', 'tacz'],
    related: ['weapons', 'ammunition', 'research', 'economy'],
  },
  'catalog-medical': {
    category: 'survival',
    summary: { de: 'Medizin, Arztleistungen und Laborangebote: Menge, Einzelpreis, Freischaltung und Sperrstatus getrennt lesen.', en: 'Medicine, doctor services and laboratory offers: distinguish quantity, individual price, unlock and lock status.' },
    keywords: ['catalog', 'katalog', 'medicine', 'medizin', 'antidote', 'gegenmittel', 'bandage', 'verband', 'doctor', 'arzt', 'price', 'preis'],
    related: ['medicine', 'infection', 'revival', 'recipes'],
  },
  'catalog-supplies': {
    category: 'equipment',
    summary: { de: 'Küche, Versorgung, Kleidung und fünf Rucksackgrößen mit exakten konfigurierten Kaufbedingungen.', en: 'Kitchen, supplies, clothing and five backpack sizes with exact configured purchase requirements.' },
    keywords: ['catalog', 'katalog', 'supplies', 'versorgung', 'backpack', 'rucksack', 'kitchen', 'küche', 'clothing', 'kleidung', 'trade', 'handel'],
    related: ['backpacks', 'economy', 'research', 'recipes'],
  },
  'catalog-services': {
    category: 'progression',
    summary: { de: 'Fahrzeug- und NPC-Verträge, Versorgung und geplante Ausbauangebote. Ein Vertrag ist noch keine reale Einheit.', en: 'Vehicle and NPC contracts, supplies and planned development offers. A contract is not yet a real unit.' },
    keywords: ['catalog', 'katalog', 'services', 'dienste', 'vehicle', 'fahrzeug', 'NPC', 'contract', 'vertrag', 'fuel', 'treibstoff', 'repair', 'reparatur'],
    related: ['vehicles', 'fuel-repairs', 'npc-classes', 'planned-systems'],
  },
  recipes: {
    category: 'progression',
    summary: { de: 'Das freie Pflasterrezept und die Grenzen von Maschinen-, Waffen-, Rucksack- und Fahrzeugrezepten.', en: 'The freely craftable dressing recipe and the limits of machine, weapon, backpack and vehicle recipes.' },
    keywords: ['recipe', 'rezept', 'crafting', 'herstellung', 'plaster', 'pflaster', 'dye', 'umfärben', 'wool', 'wolle', 'paper', 'papier'],
    related: ['medicine', 'research', 'catalog-supplies', 'catalog-services'],
  },
  migration: {
    category: 'troubleshooting',
    summary: { de: 'Bekannte Hordes-Dateien gezielt migrieren, eigene Werte erhalten und vollständige Profile bewusst wiederherstellen.', en: 'Migrate recognised Hordes files narrowly, preserve custom values and deliberately restore complete profiles.' },
    keywords: ['migration', 'migration.1', 'hordes', 'keep', 'conflict', 'konflikt', 'backup', 'sicherung', 'restore', 'wiederherstellung', 'snapshot'],
    related: ['versions', 'troubleshooting', 'bridge', 'infection'],
  },
};

const additionalRelated: Record<string, string[]> = {
  'first-steps': ['bridge', 'migration'], controls: ['recipes'],
  backpacks: ['catalog-supplies', 'recipes'], missions: ['planned-world'],
  recruits: ['npc-classes', 'catalog-services'], medicine: ['catalog-medical', 'recipes'],
  vehicles: ['catalog-services', 'migration'], loot: ['planned-world'],
  research: ['settlement', 'catalog-arms', 'catalog-medical', 'catalog-services'],
  economy: ['catalog-supplies', 'catalog-services'], diplomacy: ['npc-classes'],
  troubleshooting: ['migration', 'bridge'],
};

const branchHeadings: Record<string, Localized<string>> = {
  food: { de: 'Ernährung und Küche', en: 'Food and kitchens' },
  medicine: { de: 'Medizin und Forschung', en: 'Medicine and research' },
  arms: { de: 'Waffenversorgung', en: 'Weapon supply' },
  defense: { de: 'Verteidigung', en: 'Defence' },
  logistics: { de: 'Logistik und Transport', en: 'Logistics and transport' },
  industry: { de: 'Werkstatt und Industrie', en: 'Workshops and industry' },
  trade: { de: 'Handel', en: 'Trade' },
  entertainment: { de: 'Freizeit', en: 'Recreation' },
  diplomacy: { de: 'Personal und Fraktionskontakte', en: 'Personnel and faction contacts' },
};

const proseHeadings: Record<string, Localized<string[]>> = {
  start: { de: ['Freigegebener Versionsstand', 'Spielvorbereitung und Anmeldung'], en: ['Approved versions', 'Game preparation and sign-in'] },
  terminal: { de: ['Feldterminal', 'Standardtasten', 'Persönliche Belegungen'], en: ['Field terminal', 'Default keys', 'Personal bindings'] },
  backpacks: { de: ['Kauf und Tragen', 'Kapazität und Anpassung', 'Tod und Verlust', 'Kapazitätsgrenzen'], en: ['Purchase and carrying', 'Capacity and customisation', 'Death and loss', 'Capacity limits'] },
  expeditions: { de: ['Auftragsziele', 'Teilnahme und gemeinsame Belohnung', 'Kontingente und Standorte'], en: ['Mission objectives', 'Participation and shared rewards', 'Quotas and sites'] },
  personnel: { de: ['Rekrutierung', 'Echte Ausrüstung', 'Diplomatie und Befehle', 'Schutzregeln in 0.9.2'], en: ['Recruitment', 'Real equipment', 'Diplomacy and commands', 'Safeguards in 0.9.2'] },
  medicine: { de: ['Körperteile, Blut und Infektion', 'Eine Behandlung beginnen', 'Infektion und Rettung', 'Gegenmittel in 0.9.2', 'Rettungsfrist und Arztleistungen'], en: ['Body regions, blood and infection', 'Starting treatment', 'Infection and rescue', 'Antidotes in 0.9.2', 'Rescue window and doctor services'] },
  vehicles: { de: ['Forschung und persönlicher Kauf', 'Einsteigen, Cargo und Motor', 'Betrieb und Verlust', 'Vertrag und tatsächliche Ausgabe', 'Treibstoff und Reparatur'], en: ['Research and personal purchase', 'Entry, cargo and engine', 'Operation and loss', 'Contract and actual delivery', 'Fuel and repair'] },
  loot: { de: ['Drei kleine Expeditionsorte', 'Persönliche und gemeinsame Beute', 'Stadtgefahren und Grenzen'], en: ['Three small expedition sites', 'Personal and shared loot', 'City hazards and limits'] },
  economy: { de: ['Persönliche Marken und Clan-Kasse', 'Testpreise und Fortschritt'], en: ['Personal tokens and clan treasury', 'Test prices and progression'] },
  bridge: { de: ['Der lokale Hinweis', 'Freiwillige Auswahl', 'Erhalt bei Update und Wiederherstellung'], en: ['The local hint', 'Optional selection', 'Preservation during updates and restoration'] },
  settlement: { de: ['Stufen und Kosten', 'Gebietsregeln'], en: ['Levels and costs', 'Territory rules'] },
  'npc-classes': { de: ['Vertrag und Einlösung', 'Geplante Berufsrollen'], en: ['Contract and redemption', 'Planned professions'] },
  factions: { de: ['Fraktionen und persönlicher Startruf', 'Rufgrenzen und Konsequenzen'], en: ['Factions and initial personal reputation', 'Reputation thresholds and consequences'] },
  recipes: { de: ['Erlaubte und gesperrte Herstellungswege'], en: ['Allowed and blocked crafting routes'] },
  migration: { de: ['Gezielte Bestandsmigration', 'Konflikte und vollständige Wiederherstellung'], en: ['Targeted migration of existing files', 'Conflicts and complete restoration'] },
  troubleshooting: { de: ['Version und Anmeldung', 'Installation und Verbindung', 'Skin, Tasten und Diagnose'], en: ['Version and sign-in', 'Installation and connectivity', 'Skin, controls and diagnostics'] },
};

/** Approved editorial corrections. The source JSON remains byte-for-byte unchanged. */
export function canonicalWikiBody(entry: CanonicalWikiEntry, lang: Locale): string {
  let body = entry.body[lang];
  if (entry.id === 'vehicles') {
    body = body.replace(
      lang === 'de' ? 'Kanisterproduktion, Fuel-Loot und entsprechende Missionsbelohnungen sind nicht aktiv.' : 'Canister production, fuel loot and corresponding mission rewards are inactive.',
      lang === 'de'
        ? 'Im Fahrzeugregister stehen Kanisterproduktion sowie Loot- und Missionsbelohnungsflags auf deaktiviert. Daraus folgt keine pauschale Aussage über separate POI-Beutetabellen oder garantierte Kanisterfunde.'
        : 'The vehicle registry disables canister production and its loot and mission reward flags. This does not establish a general claim about separate POI loot tables or guaranteed canister finds.',
    );
  }
  if (entry.id === 'troubleshooting') {
    body = body.replace(/127(?:\.0){2}\.1/g, lang === 'de' ? 'Lokaler Loopback' : 'Local loopback');
  }
  return body;
}

function canonicalSections(entry: CanonicalWikiEntry, lang: Locale): Section[] {
  const blocks = canonicalWikiBody(entry, lang).split(/\n{2,}/).map(block => block.trim()).filter(Boolean);
  if (entry.id === 'research') {
    const groups = new Map<string, string[]>();
    for (const block of blocks.slice(1)) {
      const techId = block.match(/\[([a-z0-9_]+)\]/)?.[1];
      const tech = gameplayReference.technologies.find(item => item.id === techId);
      if (!tech) throw new Error('Unmapped canonical research record');
      const group = groups.get(tech.branch) ?? [];
      group.push(block);
      groups.set(tech.branch, group);
    }
    return [
      { heading: lang === 'de' ? 'Gemeinsame Freischaltung: 38 Technologien, 22 aktiv, 16 geplant oder gesperrt' : 'Shared unlocks: 38 technologies, 22 active, 16 planned or locked', paragraphs: [blocks[0]] },
      ...[...groups].map(([branch, list]) => ({ heading: branchHeadings[branch][lang], paragraphs: [], list })),
    ];
  }

  const sections: Section[] = [];
  const headings = proseHeadings[entry.id]?.[lang];
  let proseIndex = 0;
  let current: Section | undefined;
  for (const block of blocks) {
    if (block.endsWith(':') && block.length < 140 && !block.includes(' · ')) {
      current = { heading: block, paragraphs: [] };
      sections.push(current);
      continue;
    }
    if (block.includes(' · ')) {
      if (!current) {
        current = { heading: headings?.[proseIndex++] ?? (lang === 'de' ? 'Konfigurierte Werte und Voraussetzungen' : 'Configured values and requirements'), paragraphs: [] };
        sections.push(current);
      }
      current.list ??= [];
      current.list.push(block);
      continue;
    }
    current = {
      heading: headings?.[proseIndex] ?? (entry.id.startsWith('catalog-')
        ? (proseIndex === 0 ? (lang === 'de' ? 'Persönlicher Kaufkatalog' : 'Personal purchase catalog') : (lang === 'de' ? 'Bedienung und Grenzen' : 'Use and limits'))
        : (lang === 'de' ? 'Stand und Grenzen' : 'Status and limits')),
      paragraphs: [block],
    };
    proseIndex += 1;
    sections.push(current);
  }
  return sections;
}

const canonicalEntries = (gameplayContent.wiki as CanonicalWikiEntry[]).filter(entry =>
  ['available', 'planned', 'development'].includes(entry.status)
  && !['hidden', 'draft'].includes(entry.visibility ?? '')
  && Date.parse(entry.publishedAt ?? gameplayContent.publishedAt) <= Date.now(),
);
if (gameplayContent.schemaVersion !== 2 || gameplayContent.revision !== 'gameplay-0.9.2-migration.1-launcher-0.5.1') {
  throw new Error('Unexpected canonical gameplay content revision');
}

const mergedWiki = new Map(curatedWikiArticles.map(article => [article.id, article]));
for (const entry of canonicalEntries) {
  const id = canonicalWikiTargets[entry.id];
  if (!id) throw new Error('Canonical wiki entry has no reviewed website mapping');
  const existing = mergedWiki.get(id);
  const details = existing ?? newArticleDetails[id];
  if (!details) throw new Error('Canonical wiki entry has no editorial metadata');
  const sections: WikiArticle['sections'] = { de: canonicalSections(entry, 'de'), en: canonicalSections(entry, 'en') };
  // Keep distinct, still-correct website guidance alongside the complete canonical texts.
  for (const lang of ['de', 'en'] as const) {
    if (id === 'first-steps' && existing) sections[lang].push({
      heading: lang === 'de' ? 'Private Spielgruppe und Vorbereitung' : 'Private player group and preparation',
      paragraphs: [existing.sections[lang][0].paragraphs[0], existing.sections[lang][1].paragraphs[0]],
    });
    if (id === 'backpacks' && existing) sections[lang].push(existing.sections[lang][2]);
    if (id === 'missions' && existing) sections[lang].push(existing.sections[lang][2]);
    if (id === 'economy' && existing) sections[lang].push(existing.sections[lang][2]);
    if (id === 'diplomacy' && existing) sections[lang].push(existing.sections[lang][1]);
  }
  mergedWiki.set(id, {
    id, category: details.category, title: entry.title, summary: details.summary,
    status: entry.status === 'planned' ? 'planned' : entry.status === 'development' ? 'development' : 'documented',
    keywords: [...new Set([...details.keywords, entry.id, entry.title.de, entry.title.en])],
    sections,
    related: [...new Set([...details.related, ...(additionalRelated[id] ?? [])])],
  });
}

export const wikiArticles: WikiArticle[] = [...mergedWiki.values()];
const wikiIds = new Set(wikiArticles.map(article => article.id));
for (const article of wikiArticles) {
  if (article.related.some(id => !wikiIds.has(id) || id === article.id)) throw new Error('Invalid reviewed wiki relationship');
}
