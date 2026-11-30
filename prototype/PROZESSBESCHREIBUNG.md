# Prozessbeschreibung

## Kernprozess: Projektarbeitsraum finden und Anfrageweg nutzen

### Auslöser

Eine studierende Person oder Projektgruppe möchte einen passenden Raum an einem der beiden HTW-Campi finden, um gemeinsam an einem Projekt zu arbeiten.

### Beteiligte Rollen

- Studierende Person: sucht und vergleicht Räume.
- Projektgruppe: stimmt Campus, Größe und Zeitfenster ab.
- Zuständige Buchungsstelle: bearbeitet eine tatsächliche Anfrage nach ihrem offiziellen Verfahren.

### Ausgangszustand

Die Gruppe kennt mindestens einen gewünschten Zeitraum oder kann ihn eingrenzen. Sie möchte wissen, wo ein geeigneter Raum liegt und wie dessen Verfügbarkeit beziehungsweise Buchung geprüft wird.

### Prozessschritte

1. Die Gruppe wählt Campus Treskowallee, Campus Wilhelminenhof oder den separaten TGS-Standort.
2. Sie filtert das Raumverzeichnis optional nach Gebäude, Raumtyp, Kapazität und Ausstattung.
3. Das System zeigt belegte Raumdaten mit Campus, Gebäude, Quelle und Buchungsweg.
4. Die Gruppe öffnet Details und prüft Lage und Ausstattung anhand der offiziellen Quelle.
5. Für den offenen IDiA-Bereich kann die Gruppe spontan nachsehen, ob Plätze frei sind; die Nutzung ist nicht exklusiv.
6. Für den geschlossenen IDiA-Arbeitsraum prüft sie Veranstaltungen und Zugang bei der Wache. Eine exklusive Nutzung erfolgt über den HTW-OX-Kalender; Studierende buchen laut HTW über eine Professorin oder einen Professor.
7. Für Stundenplanbelegungen öffnet sie den LSF-Raumplan. Diese Angaben sind keine Buchungszusage.
8. Für HTW-Seminarräume folgt sie den HTW-Informationen zum Anfrageweg.
9. Für Räume des Café Kopfbau beachtet sie die AStA-Bedingungen und stellt die dort beschriebene manuelle Anfrage.
10. Optional legt sie im Prototyp eine klar als Demo gekennzeichnete lokale Vormerkung an.

### Fachliche Aktionen

- Campus und Gebäude durchsuchen
- Raum nach Kapazität oder Ausstattung filtern
- Raumdetails und Quelle ansehen
- LSF-Raumplan oder Campuslageplan öffnen
- offiziellen Anfrageweg öffnen
- eine unverbindliche lokale Demo-Vormerkung erstellen oder stornieren

### Zustandsänderungen

```mermaid
stateDiagram-v2
    [*] --> Suche: Campus oder Suchkriterium gewählt
    Suche --> RaumAusgewaehlt: Passenden Raum öffnen
    RaumAusgewaehlt --> AnfragewegGeprueft: Offizielle Quelle öffnen
    RaumAusgewaehlt --> DemoVorgemerkt: Lokale Demo-Vormerkung
    DemoVorgemerkt --> DemoStorniert: Demo-Vormerkung stornieren
    AnfragewegGeprueft --> [*]
```

### Ergebnis

Die Gruppe findet einen belegten Raumvorschlag, kann Gebäude und Lage nachvollziehen und kennt die zuständige offizielle Stelle. Sie verwechselt eine LSF-Belegung oder lokale Demo-Vormerkung nicht mit einer bestätigten Buchung.

### Ausnahme- und Leerseiten

- Keine Treffer: Filter lockern oder den Campus wechseln.
- Raumangaben nicht verfügbar: Verweis auf die offizielle LSF-Suche.
- Verfügbarkeit unbekannt: Hinweis, die Raumbelegung beziehungsweise Buchung mit der zuständigen Stelle zu prüfen.
- Gebäude am Wochenende oder in vorlesungsfreier Zeit geschlossen: Hinweis auf mögliche Zugangskartenpflicht und Campusinformationen.
- AStA-Raum bereits belegt oder Termin kurzfristig: Hinweis auf manuelle Prüfung und Vorlauf laut AStA-Seite.
