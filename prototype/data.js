const rooms = [
  {
    id: "bibliothek-a",
    name: "Bibliotheksraum A",
    building: "Bibliothek",
    capacity: 6,
    equipment: ["Tafel", "Großer Tisch", "WLAN"],
    quiet: true
  },
  {
    id: "labor-b",
    name: "Projektlabor B",
    building: "Gebäude 4",
    capacity: 10,
    equipment: ["Bildschirm", "Whiteboard", "Steckdosen"],
    quiet: false
  },
  {
    id: "seminar-c",
    name: "Seminarraum C",
    building: "Gebäude 2",
    capacity: 4,
    equipment: ["Beamer", "Whiteboard"],
    quiet: true
  }
];

let reservations = [];
