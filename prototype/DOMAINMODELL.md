# Fachliches Domainmodell

## Annahmen

- Studierende reservieren Arbeitsräume für gemeinsames Arbeiten an Projekten.
- Eine Reservierung gilt für einen Raum und einen zusammenhängenden Zeitraum.
- In einem leeren Raum kann eine Reservierung angelegt werden.
- Die ersten Person, die reserviert, übernimmt nicht automatisch weitere Verwaltungsfunktionen.
- Mehrere Studierende können gemeinsam an einer Reservierung teilnehmen.
- Diese Phase behandelt keine Zutrittskontrolle, Bezahlung oder Gebäudesperrzeiten.

## Fachliche Begriffe

| Begriff | Art | Definition |
|---|---|---|
| Raum | Entität | Physischer Arbeitsort, der für gemeinsame Projektarbeit reserviert werden kann. |
| Kapazität | Wertobjekt | Maximale Anzahl von Personen, die einen Raum nutzen dürfen. |
| Verfügbarkeit | Wertobjekt | Angabe, ob ein Raum in einem Zeitfenster frei oder reserviert ist. |
| Zeitfenster | Wertobjekt | Beginn und Ende einer Reservierung. |
| Reservierung | Entität | Vorläufige oder bestätigte Buchung eines Raums durch Studierende für einen Zeitraum. |
| Reservierungsstatus | Wertobjekt | Zustände einer Reservierung: Entwurf, bestätigt, storniert. |
| Projektgruppe | Entität | Gruppe Studierender, die gemeinsam an einem Projekt arbeitet. |

## Raum

**Name:** Raum  
**Attribute:** ID, Bezeichnung, Gebäude, Kapazität, Ausstattung, Status  
**Zustände:** verfügbar, aktuell reserviert, gesperrt  
**Fachliche Aktionen:** suchen, Verfügbarkeit prüfen, Details anzeigen  
**Beziehungen:**

- kann viele Reservierungen besitzen
- gehört zu einem Gebäude oder Ort
- darf nur innerhalb seiner Öffnungszeiten reserviert werden

## Reservierung

**Name:** Reservierung  
**Attribute:** ID, Raum, Projektgruppe, Zeitfenster, Status, Erstellzeit  
**Zustände:** Entwurf, bestätigt, storniert  
**Fachliche Aktionen:** erstellen, bestätigen, ändern, stornieren  
**Beziehungen:**

- gehört zu genau einem Raum
- gehört zu genau einer Projektgruppe
- enthält mindestens eine teilnehmende Studierende Person

## Projektgruppe

**Name:** Projektgruppe  
**Attribute:** ID, Name, Mitglieder  
**Zustände:** aktiv, archiviert  
**Fachliche Aktionen:** erstellen, Mitglieder ergänzen  
**Beziehungen:**

- besitzt viele Reservierungen
- besteht aus mindestens einer Studierenden Person

## Fachliche Regeln

- Eine Reservierung benötigt einen Raum, ein Zeitfenster und eine Projektgruppe.
- Der Beginn muss vor dem Ende liegen.
- Überschneidende bestätigte Reservierungen desselben Raums sind unzulässig.
- Das Zeitfenster darf nicht außerhalb der Öffnungszeiten liegen.
- Eine bestätigte Reservierung kann geändert oder storniert werden.
- Eine stornierte Reservierung gibt den Zeitraum wieder frei.
- Die Teilnehmerzahl darf die Raumkapazität nicht überschreiten.

## Beziehungen

```mermaid
erDiagram
    ROOM ||--o{ RESERVATION : receives
    PROJECT_GROUP ||--o{ RESERVATION : creates
    PROJECT_GROUP }o--o{ STUDENT : contains
    ROOM {
        string id
        string name
        string building
        int capacity
        string status
    }
    RESERVATION {
        string id
        string roomId
        string projectGroupId
        datetime start
        datetime end
        string status
    }
    PROJECT_GROUP {
        string id
        string name
    }
```
