# Prozessbeschreibung

## Kernprozess: Projektarbeitsraum reservieren

### Auslöser

Eine Studierende oder eine Projektgruppe möchte gemeinsam und in Ruhe an einem Projekt arbeiten.

### Beteiligte Rollen

- Studierende Person: sucht einen Raum und legt eine Reservierung an.
- Projektgruppenmitglieder: nehmen an der Reservierung teil.
- Raumverwaltung als fachliche Stelle: verwaltet Räume und kann gesperrte Räume pflegen.

### Ausgangszustand

Die Studierende Person hat einen gewünschten Zeitraum. Der gewünschte Raum ist verfügbar und nicht gesperrt.

### Prozessschritte

1. Die Studierende Person öffnet die Raumsuche.
2. Sie gibt Datum, Startzeit, Endzeit und optional Teilnehmerzahl ein.
3. Das System zeigt verfügbare Räume an.
4. Die Person wählt einen Raum aus.
5. Das System zeigt Raumdetails und bestätigt das ausgewählte Zeitfenster.
6. Die Person wählt ihre Projektgruppe oder gibt die Teilnehmerzahl fest.
7. Die Person bestätigt die Reservierung.
8. Das System prüft Verfügbarkeit, Überschneidung und Kapazität.
9. Bei Erfolg wird die Reservierung bestätigt.
10. Die Person erhält eine Übersicht mit Raum, Zeit und Projektgruppe.

### Fachliche Aktionen

- freien Raum suchen
- Raumdetails ansehen
- Reservierung erstellen
- Reservierung bestätigen
- Reservierungsübersicht anzeigen
- Reservierung stornieren

### Zustandsänderungen

```mermaid
stateDiagram-v2
    [*] --> Entwurf: Reservierungsdaten eingegeben
    Entwurf --> Bestätigt: Prüfung erfolgreich
    Entwurf --> [*]: Eingabe abgebrochen
    Bestatigt --> Storniert: Reservierung storniert
    Storniert --> [*]
```

### Ergebnis

Der freie Raum ist für das gewählte Projektgruppenzeitfenster reserviert. Die Studierenden können gemeinsam planen und den Raum nutzen.

### Ausnahme- und Leerseiten

- Kein freier Raum: Vorschläge für benachbarte Zeitfenster oder einen anderen Raum anzeigen.
- Überschneidung: Buchung ablehnen und Verfügbarkeit erneut anzeigen.
- Teilnehmerzahl überschreitet Kapazität: Größenhinweis und andere Räume vorschlagen.
- Ungültiges Zeitfenster: Beginn muss vor Ende liegen.
- Keine Projektgruppe: Die Studierende Person kann die Reservierung zunächst als persönliche Projektgruppe anlegen.
