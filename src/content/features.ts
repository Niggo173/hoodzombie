import type { Feature } from './types';

export const features: Feature[] = [
  {
    "id": "hordes",
    "status": "documented",
    "art": "nightfall",
    "wikiId": "zombies",
    "title": {
      "de": "Die Stadt gehört ihnen.",
      "en": "The city belongs to them."
    },
    "summary": {
      "de": "Verlassene Straßenzüge. Unterschiedliche Zombievarianten. Horden, die aus einem kurzen Beutezug einen Rückzug machen können.",
      "en": "Abandoned streets. Distinct zombie variants. Hordes that can turn a quick supply run into a retreat."
    },
    "detail": {
      "de": "Zombievarianten, größere Brutes und Bosszombies gehören zu Gameplay 0.9.2. Eigene Gebiete verhindern bestimmte neue Zombiegeburten, halten Gegner von außerhalb aber nicht auf. Zusätzliche Stadtbelebung bleibt begrenzt; bekannte eigene Hordenmischungen bleiben bei migration.1 erhalten.",
      "en": "Zombie variants, larger brutes and boss zombies are part of gameplay 0.9.2. Claimed territory prevents certain new zombie spawns, but does not stop enemies entering from outside. Additional city activity is bounded; migration.1 preserves recognised custom horde mixes."
    }
  },
  {
    "id": "weapons",
    "status": "documented",
    "art": "outbreak",
    "wikiId": "weapons",
    "title": {
      "de": "Jede Patrone zählt.",
      "en": "Every round matters."
    },
    "summary": {
      "de": "TaCZ-Handfeuerwaffen, passende Munition und echte Ausrüstung. Vorbereitung entscheidet, wie lange du draußen durchhältst.",
      "en": "TaCZ firearms, compatible ammunition and real equipment. Preparation determines how long you can stay out there."
    },
    "detail": {
      "de": "Grundwaffen sind beim Händler erhältlich. Gemeinsame Forschung öffnet den verlässlichen Nachkauf fortgeschrittener Ausrüstung; der Einzelkauf bleibt eine eigene Zahlung. Seltene Waffenfunde und Spielerhandel sind möglich. Fahrzeugwaffen sind nicht freigeschaltet.",
      "en": "Traders offer basic weapons. Shared research unlocks reliable access to advanced equipment; each item still needs to be purchased separately. Rare weapon finds and player trading remain possible. Vehicle weapons are not unlocked."
    }
  },
  {
    "id": "vehicles",
    "status": "documented",
    "art": "nightfall",
    "wikiId": "vehicles",
    "title": {
      "de": "Ein Weg durch die Ruinen.",
      "en": "A way through the ruins."
    },
    "summary": {
      "de": "Pickup, Lastwagen und ein unbewaffneter AH-6 bringen Mannschaft und Vorräte weiter. Wenn der Tank reicht.",
      "en": "A pickup, a truck and an unarmed AH-6 move your people and supplies further. If the fuel holds out."
    },
    "detail": {
      "de": "Drei echte Transportmodelle mit Laderaum, Tank, Schaden und Besitzrechten sind in 0.9.2 vorhanden. Fahrzeuge starten leer und bleiben physisch in der Welt. Kanister und Werkstattdienste sind Teil der Wirtschaft. Der montierte Cargo-Menüpfad ist korrigiert; der AH-6 bleibt unbewaffnet.",
      "en": "Three real transport models with cargo, fuel, damage and ownership permissions are present in 0.9.2. Vehicles arrive empty and remain physically in the world. Fuel cans and workshop services are part of the economy. The mounted cargo menu path is corrected; the AH-6 remains unarmed."
    }
  },
  {
    "id": "settlements",
    "status": "documented",
    "art": "outbreak",
    "wikiId": "base-building",
    "title": {
      "de": "Aus Zuflucht wird Heimat.",
      "en": "Turn shelter into a home."
    },
    "summary": {
      "de": "Frei bauen, Gebiete verwalten und eine gemeinsame Siedlung entwickeln. Eure Basis ist das, was ihr daraus macht.",
      "en": "Build freely, manage territory and develop a shared settlement. Your base is what you make of it."
    },
    "detail": {
      "de": "Clans verbinden Mitglieder, Rechte, Gebiete und eine gemeinsame Kasse. Acht Siedlungsstufen und ein kleines bezahltes HQ strukturieren den Fortschritt; große automatisch wachsende Siedlungsmodule sind geplant. Eigene Mauern bleiben wichtig. PvP und Clan-Friendly-Fire bleiben aktiv.",
      "en": "Clans bring together members, permissions, territory and a shared treasury. Eight settlement levels and a small paid HQ structure progression; large automatically growing settlement modules are planned. Your own walls still matter. PvP and clan friendly fire remain enabled."
    }
  },
  {
    "id": "recruits",
    "status": "documented",
    "art": "nightfall",
    "wikiId": "recruits",
    "title": {
      "de": "Niemand hält allein die Linie.",
      "en": "No one holds the line alone."
    },
    "summary": {
      "de": "Rekrutiere Personal, stelle Ausrüstung bereit und erteile Befehle. Loyalität ersetzt weder Munition noch Vorsicht.",
      "en": "Recruit personnel, provide equipment and give orders. Loyalty is no substitute for ammunition or caution."
    },
    "detail": {
      "de": "Forschung und einzeln bezahlte Verträge ermöglichen sechs aktive Kampfklassen. Waffen, endliche Munition und Rüstung stellt ihr selbst. 0.9.2 korrigiert die Rückgabe beigesteuerter Ausrüstung beim Tod bezahlter Rekruten. Rekruten können dauerhaft sterben; alte Verluste werden nicht automatisch ersetzt.",
      "en": "Research and individually paid contracts provide access to six active combat classes. You supply weapons, finite ammunition and armour. 0.9.2 corrects the return of contributed equipment when paid recruits die. Recruits can die permanently; old losses are not automatically replaced."
    }
  },
  {
    "id": "medicine",
    "status": "documented",
    "art": "outbreak",
    "wikiId": "medicine",
    "title": {
      "de": "Zurückkommen ist nicht garantiert.",
      "en": "Coming back is never guaranteed."
    },
    "summary": {
      "de": "Körperteilverletzungen, Blutverlust und Infektionen machen medizinische Vorräte zu einem Teil jeder Expedition.",
      "en": "Limb injuries, blood loss and infections make medical supplies part of every expedition."
    },
    "detail": {
      "de": "Acht Körperteile, Blutungen, Brüche und begrenzte Rettungsfenster sind vorhanden. Tests zeigen Befunde; Antibiotika verzögern und ersetzen kein Gegenmittel. Das vorgesehene Gegenmittel wird regulär über die Medizinbehandlung verbraucht. Goldäpfel heilen die Infektion nicht, Rüstung macht nicht vollständig immun.",
      "en": "Eight body regions, bleeding, fractures and limited rescue windows are present. Tests provide findings; antibiotics delay infection and do not replace an antidote. The intended antidote is consumed through regular medical treatment. Golden apples do not cure infection, and armour does not grant full immunity."
    }
  },
  {
    "id": "research",
    "status": "documented",
    "art": "nightfall",
    "wikiId": "research",
    "title": {
      "de": "Fortschritt, den ihr erarbeitet.",
      "en": "Progress you work for."
    },
    "summary": {
      "de": "Gemeinsame Forschung öffnet neue Möglichkeiten. Aus gefundenen Komponenten werden die nächsten Schritte eurer Siedlung.",
      "en": "Shared research opens new possibilities. Salvaged components become the next steps for your settlement."
    },
    "detail": {
      "de": "Acht Siedlungsstufen, 38 Technologien mit 22 aktiven und 16 geplanten oder gesperrten Einträgen sowie 77 Katalogangebote strukturieren den Fortschritt. Forschung wird aus der Clan-Kasse bezahlt und liefert keinen Gegenstand. Persönlicher Kauf, gebundener Vertrag und tatsächliche Ausgabe bleiben getrennt. Preise sind vorläufige Testwerte.",
      "en": "Eight settlement levels, 38 technologies with 22 active and 16 planned or locked entries, and 77 catalog offers structure progression. Research is paid from the clan treasury and does not deliver an item. Personal purchase, a bound contract and actual delivery remain separate. Prices are provisional test values."
    }
  },
  {
    "id": "expeditions",
    "status": "documented",
    "art": "outbreak",
    "wikiId": "missions",
    "title": {
      "de": "Ein Ziel jenseits der Mauern.",
      "en": "A reason to go beyond the walls."
    },
    "summary": {
      "de": "Bergung, Kopfgeld, Verteidigung, Reparatur und Eskorte bringen euch zu tatsächlichen Zielen in der Welt.",
      "en": "Recovery, bounties, defence, repair and escort take you to physical objectives in the world."
    },
    "detail": {
      "de": "Fünf Missionstypen, kleine Standorte und persönliche endliche Loot-Kisten sind in 0.9.2 vorhanden. Reale Beiträge statt AFK-Beitritt zählen für den gemeinsamen Belohnungspool. Escort-Wartezustände sind korrigiert; ein normaler Spielerknopf zum Abbruch fehlt weiterhin.",
      "en": "Five mission types, small sites and finite personal loot chests are present in 0.9.2. Actual contributions rather than joining while AFK count towards the shared reward pool. Escort waiting states are corrected; a normal player cancellation button is still missing."
    }
  },
  {
    "id": "backpacks",
    "status": "documented",
    "art": "nightfall",
    "wikiId": "backpacks",
    "title": {
      "de": "Mehr mitnehmen. Mehr riskieren.",
      "en": "Carry more. Risk more."
    },
    "summary": {
      "de": "Fünf Rucksackgrößen erweitern deinen Stauraum. Ihr Inhalt bleibt ein echter Teil deines Risikos.",
      "en": "Five backpack sizes expand your storage. Their contents remain a real part of what you risk."
    },
    "detail": {
      "de": "9/18/27/36/45 Plätze kosten derzeit 15/35/80/160/300 persönliche Marken. Größere Taschen brauchen die passende Clanforschung und Stufe. B öffnet deinen physischen Rucksack; bei endgültigem Tod ist er samt Inhalt über die Leiche plünderbar. Alle Varianten haben null Upgradeplätze; nur Umfärben derselben Tasche bleibt als Rezept erlaubt.",
      "en": "9/18/27/36/45 slots currently cost 15/35/80/160/300 personal tokens. Larger bags require the matching clan research and level. B opens your physical backpack; on final death it can be looted with its contents from the corpse. Every version has zero upgrade slots; only dyeing the same bag remains a permitted recipe."
    }
  }
];
