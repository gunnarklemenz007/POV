# Screen-Konzept

## 1. Raumsuche

- **Zweck:** Einen freien Raum für ein gemeinsames Projekt finden.
- **Domainobjekte:** Raum, Verfügbarkeit, Zeitfenster.
- **Angezeigte Informationen:** Datum, Uhrzeit, Teilnehmerzahl, Raumname, Kapazität, Ausstattung.
- **Aktionen:** Suche ausführen, Raum auswählen.
- **Eingaben:** Datum, Startzeit, Endzeit, Teilnehmerzahl.
- **Rückmeldungen:** Geeignete Räume; Hinweis bei ungültigem Zeitfenster; Leerzustand ohne passende Räume.
- **Navigation:** Von Raumkarten zur Reservierungsprüfung.

## 2. Raumdetails und Reservierungsprüfung

- **Zweck:** Auswahl bestätigen und Konflikte vermeiden.
- **Domainobjekte:** Raum, Zeitfenster, Projektgruppe.
- **Angezeigte Informationen:** Raumdetails, gewähltes Zeitfenster, Kapazität, Projektgruppe.
- **Aktionen:** Projektgruppe auswählen, Reservierung bestätigen, zurück zur Suche.
- **Eingaben:** Projektgruppenname, Teilnehmerzahl.
- **Rückmeldungen:** Kapazitätsprüfung, Zeitüberschneidung, erfolgreiche Bestätigung.

## 3. Meine Reservierungen

- **Zweck:** Eigene Zeitfenster überblicken und verwalten.
- **Domainobjekte:** Reservierung, Raum.
- **Angezeigte Informationen:** Raum, Datum, Uhrzeit, Projektgruppe, Status.
- **Aktionen:** Reservierung stornieren, neue Suche starten.
- **Leerzustand:** Keine Reservierungen mit klarer Aktion zur ersten Suche.

## Prozessübergänge

```mermaid
flowchart LR
    A[Raumsuche] -->|passenden Raum wählen| B[Raumdetails]
    B -->|Reservierung bestätigen| C[Meine Reservierungen]
    C -->|neue Suche| A
    C -->|stornieren| C
    B -->|zurück| A
```

## Erstbenutzer-Hinweise

- Das gewünschte Datum und Zeitfenster sind zuerst sichtbar.
- Raumkarten nennen Kapazität und wichtigste Ausstattung.
- Die Reservierung wird erst nach einer Bestätigung angelegt.
- Konflikte werden unmittelbar benannt.
- Der Kernprozess benötigt keine fachliche Einführung.
