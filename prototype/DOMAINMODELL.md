# Fachliches Domainmodell

## Annahmen und Grenzen

- Studierende möchten an beiden HTW-Campi gemeinsam und in Ruhe an Projekten arbeiten.
- Der Prototyp verbindet Raumorientierung mit Informationen zum offiziellen Anfrageweg.
- Der LSF-Raumplan zeigt Raumbelegungen, bestätigt aber nicht, dass ein Raum frei oder direkt reservierbar ist.
- Im Prototyp eingegebene Reservierungen sind lokale Demo-Daten. Sie werden weder an HTW noch an den AStA übermittelt.
- Raumangaben werden nur als gesichert dargestellt, wenn sie in einer offiziellen HTW- oder AStA-Quelle genannt sind. Das Verzeichnis beansprucht keine Vollständigkeit.

## Fachliche Begriffe

| Begriff | Art | Definition |
|---|---|---|
| Campus/Standort | Entität | Die Hauptcampi Treskowallee (TA) und Wilhelminenhof (WH) sowie der separate TGS-Standort Spreeknie. |
| Gebäude | Entität | Gebäude an einem Campus, identifiziert durch eine offizielle Bezeichnung oder ein Kürzel. |
| Raum | Entität | Benannter Arbeits-, Seminar- oder Veranstaltungsraum in einem Gebäude. |
| Ausstattung | Wertobjekt | Für die Projektarbeit relevante Ausstattung, zum Beispiel Whiteboard oder WLAN. |
| Buchungsweg | Wertobjekt | Stelle und Verfahren, über die eine reale Anfrage gestellt werden kann. |
| Zeitfenster | Wertobjekt | Gewünschter Tag sowie Beginn und Ende der Nutzung. |
| Verfügbarkeitsinformation | Wertobjekt | LSF-Belegung, AStA-Kalender oder unverifizierte Demo-Verfügbarkeit; nicht gleichbedeutend mit Buchungsbestätigung. |
| Demo-Reservierung | Entität | Nur lokal im Browser gespeicherter Testfall ohne reale Wirkung. |

## Campus und Gebäude

**Campus Treskowallee**

- Adresse laut HTW: Treskowallee 8, 10318 Berlin.
- Die HTW nennt Öffnungszeiten von Montag bis Freitag 6:30–22:00 Uhr und Samstag 6:30–18:00 Uhr.
- Samstags sowie in der vorlesungs- und prüfungsfreien Zeit benötigen bestimmte Gebäude eine Zugangskarte.
- Belegte Raumbeispiele: Seminarraum in Gebäude A, Große Aula A 238 sowie Audimax in Gebäude D.

**Campus Wilhelminenhof**

- Adresse laut HTW: Wilhelminenhofstraße 75A, 12459 Berlin.
- Die HTW nennt Öffnungszeiten von Montag bis Freitag 6:30–22:00 Uhr und Samstag 6:30–18:00 Uhr; einzelne Gebäude sind länger geöffnet.
- Samstags sowie in der vorlesungs- und prüfungsfreien Zeit benötigen bestimmte Gebäude eine Zugangskarte.
- Belegte Raumbeispiele: IDiA Co-Working Space im Foyer von Gebäude C, Seminarraum im Gebäude H sowie Café Kopfbau im Gebäude B.
- Die HTW-Lageplanseite zeigt die Gebäude A bis H; die Campusinformation nennt zusätzlich Hallen 1 bis 7.
- Das HTW-Campusverzeichnis führt außerdem das Haus der Transformation als besonderen Ort am Campus.

**TGS – Technologie- und Gründerzentrum Spreeknie**

- Separater Standort an der Ostendstraße 25, 12459 Berlin; im LSF als Campus-Kürzel N geführt.
- Das LSF führt das Gebäude „TGS Haus 1a/b“ und nennt 88 Räume.
- Einzelne Raumangaben und Zugangsvoraussetzungen sind im LSF zu prüfen; der Prototyp verlinkt direkt auf den Gebäudeeintrag.

Gebäude ohne belegte Detailinformationen werden in der Auswahl geführt und auf die offizielle Raum- bzw. Gebäudesuche verwiesen. Raumpläne sind für Orientierung gedacht und keine Zusage des Zutritts.

## Raum

**Attribute:** ID, Name, Campus, Gebäude, Raumkennung, Kapazität, Ausstattung, Nutzungsart, Datenquelle, Buchungsweg
**Fachliche Aktionen:** suchen, nach Campus/Gebäude/Größe filtern, Details ansehen, offiziellen Raumplan öffnen, Buchungsweg öffnen
**Beziehungen:**

- gehört zu genau einem Gebäude und Campus
- kann Ausstattungsangaben und eine Kapazitätsangabe besitzen
- kann einen offiziellen oder nur informativen Buchungsweg haben

## Buchungsweg und Verfügbarkeit

- HTW-Seminarräume werden laut HTW an beiden Standorten je nach Verfügbarkeit vermietet; die veröffentlichte Kapazität variiert je nach Bedarf zwischen 20 und 80 Plätzen.
- Für HTW-Räume verlinkt der Prototyp auf die offiziellen HTW-Informationen und den LSF-Raumplan. Eine tatsächliche Anfrage oder Bestätigung findet dort statt, nicht im Prototyp.
- Für den Kopfbau beschreibt der AStA eine manuelle Buchung per E-Mail mit Leihvertrag und Fristen. Die AStA-Seite weist darauf hin, dass nur eine Veranstaltung gleichzeitig möglich ist und der Kalender nicht zwingend alle bereits eingegangenen Anfragen enthält.
- Der offene Bereich des IDiA Co-Working Space steht Studierenden laut HTW ohne exklusive Reservierung nach dem First-come-first-served-Prinzip zur Verfügung. Der geschlossene Arbeitsbereich ist über die Wache zugänglich; exklusive Nutzung läuft über den HTW-OX-Kalender „WH C Foyer“. Studierende buchen laut HTW über eine Professorin oder einen Professor.
- Angaben aus LSF-Stundenplänen und AStA-Kalendern sind unterschiedliche Verfügbarkeitsinformationen und dürfen nicht als verbindliche Reservierung interpretiert werden.

## Demo-Reservierung

**Attribute:** ID, Raum, Projektgruppe, Zeitfenster, Teilnehmendenzahl, Status
**Zustände:** Entwurf, lokal vorgemerkt, storniert
**Fachliche Aktionen:** lokal vormerken, lokal stornieren
**Regeln:**

- Das Vormerken im Prototyp erzeugt keine reale Raumreservierung.
- Kapazitäts- und Zeitüberschneidungsprüfungen innerhalb des Prototyps gelten nur für lokal eingegebene Demo-Daten.
- Reale Verfügbarkeit ist über die verlinkte offizielle Stelle zu prüfen.

## Fachliche Regeln

- Eine Raumkarte zeigt Campus und Gebäude immer gemeinsam mit dem Raumnamen.
- Kapazität und Ausstattung werden nur angezeigt, wenn dafür eine offizielle Quelle vorliegt.
- Eine unbelegte Eigenschaft wie „ruhig“ oder „frei“ wird nicht als Tatsache dargestellt.
- Bei einer Raum-Anfrage werden zuständige Stelle, offizielle Anleitung und gegebenenfalls Fristen angezeigt.
- Das Demo-Vormerken ist sichtbar als unverbindlich gekennzeichnet.

## Quellen

- [HTW-Campus Treskowallee](https://www.htw-berlin.de/campus/campus-treskowallee)
- [HTW-Campus Wilhelminenhof](https://www.htw-berlin.de/campus/campus-wilhelminenhof)
- [HTW-Seminarräume](https://www.htw-berlin.de/campus/veranstaltungssupport/raumvermietung/seminarraeume)
- [Veranstaltungsräume Treskowallee](https://www.htw-berlin.de/campus/veranstaltungssupport/veranstaltungsraeume-treskowallee)
- [LSF-Raumplan](https://lsf.htw-berlin.de/qisserver/rds?state=change&type=5&moduleParameter=raumPlanSearch&nextdir=change&next=search.vm&subdir=raum)
- [LSF-Gebäude TGS Haus 1a/b (88 Räume)](https://lsf.htw-berlin.de/qisserver/rds?state=verpublish&publishContainer=buildingContainer&k_gebaeude.gebid=3125)
- [AStA-Raumbuchung Café Kopfbau](https://www.students-htw.de/services/raumbuchung/)
- [IDiA Co-Working Space: Nutzung und Buchung](https://entrepreneurship.htw-berlin.de/stipendien-unterstuetzung/idia-spaces-1/co-working-space)
- [Lageplan Treskowallee](https://www.htw-berlin.de/files/Presse/Lageplaene/Lageplan_TA_DE.pdf)
- [Lageplan Wilhelminenhof](https://www.htw-berlin.de/files/Presse/Lageplaene/Lageplan_WH_DE.pdf)
