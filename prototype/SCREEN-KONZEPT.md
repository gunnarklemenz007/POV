# Screen-Konzept

## 1. Raumfinder

- **Zweck:** Einen geeigneten Raum auf einem oder beiden Campus finden.
- **Domainobjekte:** Campus, Gebäude, Raum, Ausstattung.
- **Angezeigte Informationen:** Campus, Gebäude, Raumname/-kennung, belegte Kapazität und Ausstattung, Quelle.
- **Aktionen:** Nach Campus filtern, Gebäude wählen, Raum-/Ausstattungsbegriff suchen, Gruppengröße sowie Demo-Zeitraum eingeben, Details öffnen.
- **Eingaben:** Campus oder Standort (einschließlich TGS), Gebäude, Suchbegriff, Teilnehmerzahl, Datum und Zeitfenster.
- **Gebäudeauswahl:** WH-Gebäude A–H, Hallen 1–7 und Haus der Transformation; TGS Haus 1a/b mit direktem LSF-Link.
- **Rückmeldungen:** Trefferzahl; Hinweis, dass die Raumsammlung ausgewählte Beispiele umfasst.
- **Demo-Konflikte:** Eigene lokale Zeitüberschneidungen werden markiert, aber nicht mit echter Raumbelegung gleichgesetzt.
- **Leerzustand:** Filter lockern, Campus wechseln oder offizielle LSF-Suche öffnen.

## 2. Raumdetails

- **Zweck:** Lage, bekannte Eigenschaften und nächsten sinnvollen Schritt nachvollziehen.
- **Domainobjekte:** Raum, Gebäude, Campus, Buchungsweg, Verfügbarkeitsinformation.
- **Angezeigte Informationen:** Campusadresse, Gebäude und Raum, belegte Ausstattung/Kapazität, Öffnungszeiten, Hinweise zur Zugangskarte.
- **Aktionen:** HTW-Lageplan öffnen, LSF-Raumplan öffnen, offiziellen Anfrageweg öffnen, lokale Demo-Vormerkung speichern.
- **Besondere Nutzung:** Beim offenen IDiA-Bereich spontane Nutzung ohne Exklusivität; beim geschlossenen Arbeitsraum Wache/HTW-OX-Hinweis und Buchung durch Studierende über eine Professorin oder einen Professor.
- **Rückmeldungen:** Sichtbarer Hinweis, dass LSF-Plan und Demo-Vormerkung keine Buchungsbestätigung sind.
- **Fehlerzustand:** Wenn Raum nicht gefunden wird, Rückkehr zur Suche und Link auf LSF.

## 3. Meine Demo-Vormerkungen

- **Zweck:** Lokal eingegebene Testvormerkungen ansehen und entfernen.
- **Domainobjekte:** Demo-Reservierung, Raum, Zeitfenster.
- **Angezeigte Informationen:** Raum, Campus, Gebäude, Zeitfenster, Status „Nur Demo“.
- **Aktionen:** Vormerkung stornieren, Raumfinder öffnen.
- **Leerzustand:** Erklärung, dass noch keine Demo-Vormerkung besteht.

## Navigation

```mermaid
flowchart LR
    A[Raumfinder] -->|Raum öffnen| B[Raumdetails]
    B -->|Lageplan oder offizielle Quelle| C[Externe HTW-/AStA-Information]
    B -->|Nur lokal vormerken| D[Meine Demo-Vormerkungen]
    D -->|stornieren| D
    D -->|weitere Räume finden| A
```

## Erstbenutzer-Hinweise

- Campus und Gebäude werden gemeinsam genannt, damit der Ort eindeutig bleibt.
- Unbekannte Kapazität, Ausstattung oder Verfügbarkeit wird nicht als leerer oder positiver Wert dargestellt.
- Externe Quellen sind jeweils am Raum auffindbar.
- Demo-Vormerkungen sind sichtbar als nicht verbindlich gekennzeichnet.
