const campuses = [
  {
    id: "ta",
    name: "Campus Treskowallee",
    address: "Treskowallee 8, 10318 Berlin",
    hours: "Mo–Fr 6:30–22:00, Sa 6:30–18:00",
    accessNote: "Für einzelne Gebäude ist samstags und in der vorlesungs- und prüfungsfreien Zeit eine Zugangskarte nötig.",
    pageUrl: "https://www.htw-berlin.de/campus/campus-treskowallee",
    mapUrl: "https://www.htw-berlin.de/files/Presse/Lageplaene/Lageplan_TA_DE.pdf"
  },
  {
    id: "wh",
    name: "Campus Wilhelminenhof",
    address: "Wilhelminenhofstraße 75A, 12459 Berlin",
    hours: "Mo–Fr 6:30–22:00, Sa 6:30–18:00",
    accessNote: "Einzelne Gebäude sind länger geöffnet. Für bestimmte Gebäude ist samstags und in der vorlesungs- und prüfungsfreien Zeit eine Zugangskarte nötig.",
    pageUrl: "https://www.htw-berlin.de/campus/campus-wilhelminenhof",
    mapUrl: "https://www.htw-berlin.de/files/Presse/Lageplaene/Lageplan_WH_DE.pdf"
  },
  {
    id: "tgs",
    name: "TGS – Technologie- und Gründerzentrum Schöneweide (Spreeknie)",
    address: "Ostendstraße 25, 12459 Berlin",
    hours: "Keine allgemeinen Öffnungszeiten in der LSF-Quelle angegeben.",
    accessNote: "Separater Standort; im LSF unter Campus-Kürzel N geführt. Zugang und Raumnutzung für den konkreten Raum prüfen.",
    pageUrl: "https://lsf.htw-berlin.de/qisserver/rds?state=verpublish&publishContainer=buildingContainer&k_gebaeude.gebid=3125",
    mapUrl: "https://www.openstreetmap.org/?mlat=52.45743&mlon=13.53368&zoom=17"
  }
];

const buildings = [
  ...["A", "B", "C", "D", "E", "F", "G", "H"].map((code) => ({
    campusId: "wh",
    code,
    label: `Gebäude ${code}`,
    directoryUrl: "https://www.htw-berlin.de/campus/campus-wilhelminenhof"
  })),
  ...["1", "2", "3", "4", "5", "6", "7"].map((number) => ({
    campusId: "wh",
    code: `Halle ${number}`,
    label: `Halle ${number}`,
    directoryUrl: "https://www.htw-berlin.de/campus/campus-wilhelminenhof"
  })),
  {
    campusId: "wh",
    code: "Haus der Transformation",
    label: "Haus der Transformation",
    directoryUrl: "https://www.htw-berlin.de/campus/campus-wilhelminenhof"
  },
  {
    campusId: "tgs",
    code: "TGS Haus 1a/b",
    label: "TGS Haus 1a/b · 88 Räume im LSF",
    roomCount: 88,
    directoryUrl: "https://lsf.htw-berlin.de/qisserver/rds?state=verpublish&status=init&vmfile=no&moduleCall=webInfo&publishConfFile=webInfoGeb&publishSubDir=gebaeude&k_gebaeude.gebid=3125&menuid=&topitem=facilities&subitem=&expand=Räume#Räume"
  }
];

const sources = {
  roomSearch: {
    label: "LSF-Suche nach Räumen",
    url: "https://lsf.htw-berlin.de/qisserver/rds?state=change&type=5&moduleParameter=raumSearch&nextdir=change&next=search.vm&subdir=raum&_form=display&clean=y&category=raum.search&function=nologgedin&navigationPosition=facilities%2Csearch&breadcrumb=searchFacilities&topitem=facilities&subitem=search"
  },
  roomPlan: {
    label: "LSF-Raumplan",
    url: "https://lsf.htw-berlin.de/qisserver/rds?state=change&type=5&moduleParameter=raumPlanSearch&nextdir=change&next=search.vm&subdir=raum"
  },
  seminars: {
    label: "HTW-Seminarräume",
    url: "https://www.htw-berlin.de/campus/veranstaltungssupport/raumvermietung/seminarraeume"
  },
  eventsTA: {
    label: "HTW-Veranstaltungsräume Treskowallee",
    url: "https://www.htw-berlin.de/campus/veranstaltungssupport/veranstaltungsraeume-treskowallee"
  },
  coworking: {
    label: "IDiA Co-Working Space: Nutzung und Buchung",
    url: "https://entrepreneurship.htw-berlin.de/stipendien-unterstuetzung/idia-spaces-1/co-working-space"
  },
  coworkingStory: {
    label: "HTW: IDiA Co-Working Space",
    url: "https://campus-stories.htw-berlin.de/jahr/2025/schoener-zusammenarbeiten-im-neuen-idia-co-working-space"
  },
  asta: {
    label: "AStA-Raumbuchung Café Kopfbau",
    url: "https://www.students-htw.de/services/raumbuchung/"
  },
  tgsBuilding: {
    label: "LSF-Gebäude: TGS Haus 1a/b (88 Räume)",
    url: "https://lsf.htw-berlin.de/qisserver/rds?state=verpublish&status=init&vmfile=no&moduleCall=webInfo&publishConfFile=webInfoGeb&publishSubDir=gebaeude&k_gebaeude.gebid=3125&menuid=&topitem=facilities&subitem=&expand=Räume#Räume"
  }
};

const rooms = [
  {
    id: "idia-open",
    name: "IDiA Co-Working Space – offener Bereich",
    campusId: "wh",
    building: "C",
    room: "Foyer",
    category: "Co-Working",
    maxCapacity: null,
    capacityLabel: "Keine Kapazität veröffentlicht",
    equipment: ["Offene Tribüne", "Sitzmöglichkeiten", "Projektionsfläche"],
    access: "Offener Bereich für HTW-Studierende. First come, first served; aktuelle Belegung vor Ort prüfen.",
    booking: "Keine exklusive Buchung erforderlich. Zeitweise können Veranstaltungen stattfinden.",
    sourceKeys: ["coworking", "coworkingStory"],
    mode: "walk-in"
  },
  {
    id: "idia-office",
    name: "IDiA Co-Working Space – geschlossener Arbeitsraum",
    campusId: "wh",
    building: "C",
    room: "Foyer, abgeschlossener Bereich",
    category: "Co-Working",
    maxCapacity: null,
    capacityLabel: "Keine Kapazität veröffentlicht",
    equipment: ["Besprechungsnischen", "Großer Arbeitstisch", "Mobiler Bildschirm"],
    access: "Schlüssel über die Wache WH zu den HTW-Öffnungszeiten; Veranstaltungen können die Verfügbarkeit beeinflussen.",
    booking: "Exklusive Nutzung über den HTW-OX-Kalender „WH C Foyer“. Studierende buchen laut HTW über eine Professorin oder einen Professor.",
    sourceKeys: ["coworking"],
    mode: "idia-request"
  },
  {
    id: "seminar-ta-a",
    name: "Seminarraum",
    campusId: "ta",
    building: "A",
    room: "Raumnummer auf der HTW-Seite nicht angegeben",
    category: "Seminarraum · separate Anfrage",
    maxCapacity: 80,
    capacityLabel: "20–80 Plätze, je nach Bedarf",
    equipment: ["Seminartische", "Beamer", "Visualizer", "Whiteboard"],
    access: "Vermietung bei Verfügbarkeit; die Kapazität richtet sich nach dem konkreten Bedarf.",
    booking: "Über den HTW-Veranstaltungssupport anfragen. Keine Direktbuchung im Prototyp.",
    sourceKeys: ["seminars", "roomSearch"],
    mode: "htw-request"
  },
  {
    id: "seminar-wh-h",
    name: "Seminarraum",
    campusId: "wh",
    building: "H",
    room: "Raumnummer auf der HTW-Seite nicht angegeben",
    category: "Seminarraum · separate Anfrage",
    maxCapacity: 80,
    capacityLabel: "20–80 Plätze, je nach Bedarf",
    equipment: ["Seminartische", "Beamer", "Visualizer", "Whiteboard"],
    access: "Vermietung bei Verfügbarkeit; die Kapazität richtet sich nach dem konkreten Bedarf.",
    booking: "Über den HTW-Veranstaltungssupport anfragen. Keine Direktbuchung im Prototyp.",
    sourceKeys: ["seminars", "roomSearch"],
    mode: "htw-request"
  },
  {
    id: "aula-ta-a238",
    name: "Große Aula",
    campusId: "ta",
    building: "A",
    room: "238",
    category: "Veranstaltungsraum",
    maxCapacity: 162,
    capacityLabel: "162 Plätze",
    equipment: ["Schreibboards", "2 Whiteboards", "2 Beamer", "Visualizer", "Audioanlage"],
    access: "Veranstaltungsraum; nicht als frei verfügbarer Gruppenarbeitsraum ausgewiesen.",
    booking: "Anfrage über den HTW-Veranstaltungssupport.",
    sourceKeys: ["eventsTA", "roomSearch"],
    mode: "htw-request"
  },
  {
    id: "audimax-ta-d",
    name: "Audimax",
    campusId: "ta",
    building: "D",
    room: "Raumnummer auf der HTW-Seite nicht angegeben",
    category: "Veranstaltungsraum",
    maxCapacity: 700,
    capacityLabel: "570 Reihenbestuhlung, 200 Seminarbestuhlung oder 700 stehend",
    equipment: ["Bühne", "Beamer", "Audioanlage", "Dokumentenkamera", "WLAN/LAN"],
    access: "Großer Veranstaltungsraum mit variablem Bestuhlungsplan.",
    booking: "Anfrage über den HTW-Veranstaltungssupport.",
    sourceKeys: ["eventsTA", "roomSearch"],
    mode: "htw-request"
  },
  {
    id: "kopfbau-red",
    name: "Café Kopfbau – Roter Salon",
    campusId: "wh",
    building: "B",
    room: "2. Etage",
    category: "AStA · Veranstaltungsanfrage",
    maxCapacity: 50,
    capacityLabel: "Maximal 50 Personen für den gesamten Kopfbau",
    equipment: ["Ausstattung vor Ort prüfen"],
    access: "Laut AStA für Veranstaltungen. Nicht als spontan exklusiv nutzbarer Arbeitsraum ausgewiesen.",
    booking: "Manuelle Anfrage per E-Mail mit Leihvertrag; mindestens 5 Tage Vorlauf. Die Bestätigung erfolgt nicht automatisch.",
    sourceKeys: ["asta", "roomSearch"],
    mode: "asta-request"
  },
  {
    id: "kopfbau-blue",
    name: "Café Kopfbau – Blauer Salon",
    campusId: "wh",
    building: "B",
    room: "2. Etage",
    category: "AStA · derzeit laut Website in Renovierung",
    maxCapacity: 35,
    capacityLabel: "Bis zu 35 Personen; Kopfbau insgesamt maximal 50",
    equipment: ["Ausstattung vor Ort prüfen"],
    access: "Die AStA-Seite weist derzeit auf eine Renovierung hin. Status vor Planung beim AStA prüfen.",
    booking: "Manuelle Anfrage per E-Mail mit Leihvertrag; mindestens 5 Tage Vorlauf.",
    sourceKeys: ["asta", "roomSearch"],
    mode: "asta-request"
  }
];

let reservations = [];
