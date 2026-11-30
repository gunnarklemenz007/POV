# HTW-Raumfinder für Projektarbeit

Ein interaktiver Prototyp, mit dem Studierende ausgewählte Räume an den HTW-Campi Treskowallee und Wilhelminenhof sowie am separaten TGS-Standort finden und vergleichen können. Die Gebäudeauswahl in Wilhelminenhof umfasst A–H, Hallen 1–7 und das Haus der Transformation. TGS Haus 1a/b ist als Standort auswählbar; das LSF führt dort 88 Räume. Filter für Campus/Standort, Gebäude, Raumtyp, Kapazität und Suchbegriff erleichtern die Orientierung. Raumdetails verlinken auf die offiziellen Campus-, Lageplan-, LSF- und Buchungsinformationen.

Besonders berücksichtigt ist der IDiA Co-Working Space in Gebäude C am Campus Wilhelminenhof: Der offene Bereich kann laut HTW spontan und nicht exklusiv genutzt werden; für den abgeschlossenen Arbeitsbereich gelten eigene Zugangs- und Buchungsregeln. Außerdem enthält der Prototyp ausgewählte Seminarräume und Veranstaltungsräume, darunter das AStA-Angebot Café Kopfbau.

## Lokal starten

`prototype/index.html` direkt im Browser öffnen oder einen lokalen Webserver verwenden:

```bash
cd prototype
python3 -m http.server 4173
```

Danach `http://127.0.0.1:4173/` aufrufen.

## Grenzen des Prototyps

- Die Raumliste enthält ausgewählte, öffentlich belegte Beispiele und ist kein vollständiger HTW-Raumkatalog.
- Es gibt keine Live-Verfügbarkeitsabfrage. Der LSF-Raumplan ist ein Belegungsplan und keine Buchungsbestätigung.
- Echte Buchungen und Anfragen laufen über die jeweils verlinkten HTW- oder AStA-Verfahren.
- Demo-Vormerkungen bleiben nur bis zum Neuladen im Browser und werden nicht an Dritte übermittelt.

## Verwendete öffentliche Quellen

- [HTW-Campus Treskowallee](https://www.htw-berlin.de/campus/campus-treskowallee) und [Lageplan](https://www.htw-berlin.de/files/Presse/Lageplaene/Lageplan_TA_DE.pdf)
- [HTW-Campus Wilhelminenhof](https://www.htw-berlin.de/campus/campus-wilhelminenhof) und [Lageplan](https://www.htw-berlin.de/files/Presse/Lageplaene/Lageplan_WH_DE.pdf)
- [LSF-Gebäude TGS Haus 1a/b](https://lsf.htw-berlin.de/qisserver/rds?state=verpublish&publishContainer=buildingContainer&k_gebaeude.gebid=3125) (Ostendstraße 25; 88 Räume im Verzeichnis)
- [HTW-Seminarräume](https://www.htw-berlin.de/campus/veranstaltungssupport/raumvermietung/seminarraeume)
- [HTW-Veranstaltungsräume Treskowallee](https://www.htw-berlin.de/campus/veranstaltungssupport/veranstaltungsraeume-treskowallee)
- [HTW-IDiA Co-Working Space: Nutzung und Buchung](https://entrepreneurship.htw-berlin.de/stipendien-unterstuetzung/idia-spaces-1/co-working-space)
- [LSF-Raumsuche](https://lsf.htw-berlin.de/qisserver/rds?state=change&type=5&moduleParameter=raumSearch&nextdir=change&next=search.vm&subdir=raum&_form=display&clean=y&category=raum.search&function=nologgedin&navigationPosition=facilities%2Csearch&breadcrumb=searchFacilities&topitem=facilities&subitem=search) und [Raumplan](https://lsf.htw-berlin.de/qisserver/rds?state=change&type=5&moduleParameter=raumPlanSearch&nextdir=change&next=search.vm&subdir=raum)
- [AStA-Raumbuchung Café Kopfbau](https://www.students-htw.de/services/raumbuchung/)