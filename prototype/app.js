const app = document.querySelector("#app");
const toast = document.querySelector("#toast");
const searchState = {
  campusId: "all",
  building: "all",
  category: "all",
  participants: 4,
  query: "",
  date: new Date().toISOString().slice(0, 10),
  start: "10:00",
  end: "12:00"
};

function escapeHtml(value) {
  const element = document.createElement("div");
  element.textContent = String(value ?? "");
  return element.innerHTML;
}

function externalLink(url, label, className = "") {
  return `<a class="${className}" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)}</a>`;
}

function campusFor(room) {
  return campuses.find((campus) => campus.id === room.campusId);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => toast.classList.remove("visible"), 2600);
}

function buildingOptions(campusId) {
  const catalogBuildings = buildings
    .filter((building) => campusId === "all" || building.campusId === campusId)
    .map((building) => building.code);
  const roomBuildings = rooms
    .filter((room) => campusId === "all" || room.campusId === campusId)
    .map((room) => room.building);
  return [...new Set([...catalogBuildings, ...roomBuildings])].sort((a, b) => a.localeCompare(b, "de"));
}

function buildingLabel(campusId, code) {
  return buildings.find((building) => building.code === code
    && (campusId === "all" || building.campusId === campusId))?.label
    || `Gebäude ${code}`;
}

function updateBuildingOptions(select, campusId, selected = "all") {
  const buildings = buildingOptions(campusId);
  select.innerHTML = `
    <option value="all">Alle Gebäude</option>
    ${buildings.map((building) => `<option value="${escapeHtml(building)}">${escapeHtml(buildingLabel(campusId, building))}</option>`).join("")}
  `;
  select.value = buildings.includes(selected) ? selected : "all";
}

function roomMatches(room) {
  const campus = campusFor(room);
  const query = searchState.query.trim().toLocaleLowerCase("de");
  const searchable = [
    room.name,
    room.building,
    room.room,
    room.category,
    campus?.name,
    ...room.equipment
  ].join(" ").toLocaleLowerCase("de");

  return (searchState.campusId === "all" || room.campusId === searchState.campusId)
    && (searchState.building === "all" || room.building === searchState.building)
    && (searchState.category === "all" || room.category.toLocaleLowerCase("de").includes(searchState.category))
    && (room.maxCapacity === null || room.maxCapacity >= searchState.participants)
    && (!query || searchable.includes(query));
}

function hasDemoConflict(roomId) {
  return reservations.some((reservation) => (
    reservation.roomId === roomId
    && reservation.date === searchState.date
    && reservation.start < searchState.end
    && reservation.end > searchState.start
  ));
}

function availabilityLabel(room) {
  if (room.mode === "walk-in") return "Offener Bereich · keine Live-Belegung";
  if (room.mode === "idia-request") return "Zugang/Exklusivnutzung prüfen";
  if (room.mode === "asta-request") return "Manuelle AStA-Anfrage";
  return "Separate Anfrage nötig";
}

function renderRoomCard(room) {
  const campus = campusFor(room);
  const conflict = hasDemoConflict(room.id);
  return `
    <article class="room-card">
      <div class="room-card-content">
        <p class="eyebrow">${escapeHtml(campus.name)} · Gebäude ${escapeHtml(room.building)}${room.room ? ` · ${escapeHtml(room.room)}` : ""}</p>
        <h2>${escapeHtml(room.name)}</h2>
        <p class="room-category">${escapeHtml(room.category)}</p>
        <p>${escapeHtml(room.capacityLabel)}</p>
        <div class="tags">
          ${room.equipment.map((item) => `<span class="tag">${escapeHtml(item)}</span>`).join("")}
        </div>
        <p class="availability">${escapeHtml(availabilityLabel(room))}</p>
        ${conflict ? '<p class="local-conflict">Überschneidung mit einer eigenen Demo-Vormerkung</p>' : ""}
      </div>
      <a class="button" href="#/room/${encodeURIComponent(room.id)}">Details und Anfrageweg</a>
    </article>
  `;
}

function renderRoomResults() {
  const results = document.querySelector("#room-results");
  if (!results) return;

  if (!searchState.date || !searchState.start || !searchState.end || searchState.start >= searchState.end) {
    results.innerHTML = `
      <p class="error" role="alert">Bitte Datum sowie ein gültiges Zeitfenster mit Start vor Ende eingeben.</p>
    `;
    return;
  }

  if (!Number.isInteger(searchState.participants) || searchState.participants < 1) {
    results.innerHTML = '<p class="error" role="alert">Bitte eine Gruppengröße von mindestens einer Person eingeben.</p>';
    return;
  }

  const filtered = rooms.filter(roomMatches);
  const selectedBuilding = buildings.find((building) => (
    building.campusId === searchState.campusId && building.code === searchState.building
  ));
  const hasCuratedRooms = rooms.some((room) => (
    room.campusId === searchState.campusId && room.building === searchState.building
  ));

  if (!filtered.length && selectedBuilding && !hasCuratedRooms) {
    const countNote = selectedBuilding.roomCount
      ? `Im LSF sind ${selectedBuilding.roomCount} Räume für dieses Gebäude aufgeführt.`
      : "Dieses Gebäude ist in der vollständigen HTW-Raumsuche erfasst; im Prototyp sind dafür noch keine einzelnen Räume hinterlegt.";
    results.innerHTML = `
      <article class="directory-card">
        <p class="eyebrow">${escapeHtml(campusFor({ campusId: searchState.campusId }).name)}</p>
        <h2>${escapeHtml(selectedBuilding.label)}</h2>
        <p>${countNote}</p>
        <p>Raumdetails und aktuelle Belegungen bitte in den offiziellen Verzeichnissen prüfen.</p>
        <div class="actions">
          ${externalLink(selectedBuilding.directoryUrl, selectedBuilding.roomCount ? "Räume im LSF ansehen" : "Campusinformationen öffnen", "button secondary")}
          ${externalLink(sources.roomSearch.url, "HTW-Raumsuche öffnen", "button secondary")}
        </div>
      </article>
    `;
    return;
  }

  results.innerHTML = filtered.length
    ? `<p class="result-count">${filtered.length} Raum${filtered.length === 1 ? "" : "e"} passend für ${searchState.participants} Personen · Demo-Zeitraum ${escapeHtml(searchState.date)}, ${escapeHtml(searchState.start)}–${escapeHtml(searchState.end)}</p>
       <div class="room-list">${filtered.map(renderRoomCard).join("")}</div>`
    : `<div class="empty">
         <h2>Keine passenden Räume gefunden</h2>
         <p>Ändere die Filter oder öffne die offizielle Raumübersicht.</p>
         ${externalLink(sources.roomSearch.url, "HTW-Raumsuche im LSF öffnen", "button secondary")}
       </div>`;
}

function renderSearch() {
  const query = new URLSearchParams(location.hash.split("?")[1] || "");
  const requestedCampus = query.get("campus");
  if (campuses.some((campus) => campus.id === requestedCampus)) {
    searchState.campusId = requestedCampus;
  }

  app.innerHTML = `
    <header class="page-header">
      <div>
        <p class="eyebrow">HTW Berlin · Treskowallee, Wilhelminenhof und TGS</p>
        <h1>Räume für Projektarbeit finden</h1>
        <p class="subtitle">Finde passende Orte, prüfe die offiziellen Hinweise und erfahre, wie du Zugang oder eine Anfrage erhältst.</p>
      </div>
      <a class="button secondary" href="#/reservations">Meine Demo-Vormerkungen</a>
    </header>

    <aside class="notice" role="note">
      <strong>Hinweis zur Verfügbarkeit:</strong>
      Dies ist eine ausgewählte Raumübersicht, keine Live-Buchung. Der LSF-Raumplan zeigt Belegungen, bestätigt aber nicht, dass ein Raum frei oder reservierbar ist. Vormerkungen hier sind nur lokal im Browser.
      <div class="notice-links">
        ${externalLink(sources.roomSearch.url, "Vollständige HTW-Raumsuche")}
        ${externalLink(sources.roomPlan.url, "LSF-Raumplan")}
      </div>
    </aside>

    <form id="search-form" class="search-panel" aria-label="Räume filtern">
      <div class="search-grid">
        <div class="field">
          <label for="campus-filter">Campus / Standort</label>
          <select id="campus-filter">
            <option value="all">Alle Standorte</option>
            ${campuses.map((campus) => `<option value="${campus.id}">${escapeHtml(campus.name)}</option>`).join("")}
          </select>
        </div>
        <div class="field">
          <label for="building-filter">Gebäude</label>
          <select id="building-filter"></select>
        </div>
        <div class="field">
          <label for="category-filter">Raumtyp</label>
          <select id="category-filter">
            <option value="all">Alle Raumtypen</option>
            <option value="co-working">Co-Working</option>
            <option value="seminarraum">Seminarräume</option>
            <option value="veranstaltungsraum">Veranstaltungsräume</option>
            <option value="asta">AStA-Räume</option>
          </select>
        </div>
        <div class="field">
          <label for="capacity-filter">Mindestkapazität</label>
          <input id="capacity-filter" type="number" min="1" value="${searchState.participants}" required>
          <small>Räume ohne veröffentlichte Kapazität bleiben sichtbar; Kapazität vor Ort prüfen.</small>
        </div>
        <div class="field search-field">
          <label for="text-filter">Suchbegriff</label>
          <input id="text-filter" type="search" placeholder="Raum, Gebäude oder Ausstattung">
        </div>
        <div class="field">
          <label for="date-filter">Gewünschtes Datum</label>
          <input id="date-filter" type="date" min="${new Date().toISOString().slice(0, 10)}" value="${searchState.date}" required>
        </div>
        <div class="field">
          <label for="start-filter">Von</label>
          <input id="start-filter" type="time" value="${searchState.start}" required>
        </div>
        <div class="field">
          <label for="end-filter">Bis</label>
          <input id="end-filter" type="time" value="${searchState.end}" required>
        </div>
      </div>
      <p class="search-helper">Datum und Uhrzeit dienen der Orientierung und dem Abgleich mit deinen eigenen Demo-Vormerkungen. Es wird keine Live-Verfügbarkeit abgefragt.</p>
      <button class="button" type="submit">Räume anzeigen</button>
      <div id="room-results" aria-live="polite"></div>
    </form>

    <section class="campus-cards" aria-label="Campusinformationen">
      ${campuses.map((campus) => `
        <article class="campus-card">
          <h2>${escapeHtml(campus.name)}</h2>
          <p>${escapeHtml(campus.address)}</p>
          <p>          <strong>Öffnungszeiten / Zugang:</strong> ${escapeHtml(campus.hours)}</p>
          <p>${escapeHtml(campus.accessNote)}</p>
          <div class="actions">
            ${externalLink(campus.pageUrl, "Campusinfos")}
            ${externalLink(campus.mapUrl, "Lageplan")}
          </div>
        </article>
      `).join("")}
    </section>
  `;

  const campusFilter = document.querySelector("#campus-filter");
  const buildingFilter = document.querySelector("#building-filter");
  campusFilter.value = searchState.campusId;
  updateBuildingOptions(buildingFilter, searchState.campusId, searchState.building);
  document.querySelector("#category-filter").value = searchState.category;
  document.querySelector("#capacity-filter").value = searchState.participants;
  document.querySelector("#text-filter").value = searchState.query;
  document.querySelector("#date-filter").value = searchState.date;
  document.querySelector("#start-filter").value = searchState.start;
  document.querySelector("#end-filter").value = searchState.end;

  campusFilter.addEventListener("change", () => {
    searchState.campusId = campusFilter.value;
    searchState.building = "all";
    updateBuildingOptions(buildingFilter, searchState.campusId);
    renderRoomResults();
  });
  buildingFilter.addEventListener("change", () => {
    searchState.building = buildingFilter.value;
    renderRoomResults();
  });
  document.querySelector("#category-filter").addEventListener("change", (event) => {
    const category = event.target.value;
    searchState.category = category === "all" ? "all" : category;
    renderRoomResults();
  });
  document.querySelector("#capacity-filter").addEventListener("change", (event) => {
    searchState.participants = Number(event.target.value);
    renderRoomResults();
  });
  document.querySelector("#text-filter").addEventListener("input", (event) => {
    searchState.query = event.target.value;
    renderRoomResults();
  });
  document.querySelector("#date-filter").addEventListener("change", (event) => {
    searchState.date = event.target.value;
    renderRoomResults();
  });
  document.querySelector("#start-filter").addEventListener("change", (event) => {
    searchState.start = event.target.value;
    renderRoomResults();
  });
  document.querySelector("#end-filter").addEventListener("change", (event) => {
    searchState.end = event.target.value;
    renderRoomResults();
  });
  document.querySelector("#search-form").addEventListener("submit", (event) => {
    event.preventDefault();
    renderRoomResults();
  });

  renderRoomResults();
}

function sourceLinks(room) {
  const campus = campusFor(room);
  const keys = new Set([...room.sourceKeys]);
  return `
    <ul class="source-list">
      <li>${externalLink(campus.pageUrl, `HTW-Campusinfos: ${campus.name}`)}</li>
      <li>${externalLink(campus.mapUrl, `Lageplan: ${campus.name}`)}</li>
      ${[...keys].map((key) => `<li>${externalLink(sources[key].url, sources[key].label)}</li>`).join("")}
      <li>${externalLink(sources.roomPlan.url, sources.roomPlan.label)}</li>
    </ul>
  `;
}

function roomBookingInformation(room) {
  if (room.mode === "walk-in") {
    return `
      <div class="notice">
        <strong>Spontane Nutzung:</strong> Der offene Bereich ist für Studierende zugänglich und wird nach dem First-come-first-served-Prinzip genutzt. Der Prototyp kann nicht prüfen, ob gerade Plätze frei sind.
        <p>${externalLink(sources.coworking.url, "Nutzungsinfos bei der HTW lesen")}</p>
      </div>
    `;
  }
  if (room.mode === "idia-request") {
    return `
      <div class="notice">
        <strong>Geschlossener Arbeitsraum:</strong> Schlüssel über die Wache WH zu den HTW-Öffnungszeiten. Für exklusive Nutzung führt die HTW den Kalender „WH C Foyer“ an; Studierende buchen laut HTW über eine Professorin oder einen Professor.
        <p>${externalLink(sources.coworking.url, "Aktuelle Nutzungs- und Buchungsregeln öffnen")}</p>
      </div>
    `;
  }
  if (room.mode === "asta-request") {
    return `
      <div class="notice">
        <strong>Keine Sofortbuchung:</strong> Der AStA bearbeitet Anfragen manuell. Laut AStA-Seite sind mindestens 5 Tage Vorlauf und ein Leihvertrag erforderlich. Die dort angezeigte Verfügbarkeit kann unvollständig sein.
        <p>${externalLink(sources.asta.url, "AStA-Buchungsablauf und Bedingungen öffnen")}</p>
      </div>
    `;
  }
  return `
    <div class="notice">
      <strong>Separate Anfrage:</strong> Die HTW nennt diese Räume zur Vermietung oder für Veranstaltungen. Der Prototyp prüft keine Verfügbarkeit und übermittelt keine Anfrage.
      <p>${externalLink(sources.seminars.url, "HTW-Informationen zu Seminarräumen öffnen")}</p>
    </div>
  `;
}

function renderRoom(roomId) {
  const room = rooms.find((item) => item.id === roomId);
  if (!room) {
    app.innerHTML = `
      <div class="empty">
        <h1>Raum nicht gefunden</h1>
        <p>Suche im offiziellen HTW-Raumverzeichnis nach weiteren Räumen.</p>
        ${externalLink(sources.roomSearch.url, "HTW-Raumsuche im LSF öffnen", "button")}
        <a class="button secondary" href="#/">Zurück zum Raumfinder</a>
      </div>
    `;
    return;
  }

  const campus = campusFor(room);
  app.innerHTML = `
    <header class="detail-header">
      <div>
        <p class="eyebrow">${escapeHtml(campus.name)} · Gebäude ${escapeHtml(room.building)}${room.room ? ` · ${escapeHtml(room.room)}` : ""}</p>
        <h1>${escapeHtml(room.name)}</h1>
        <p class="subtitle">${escapeHtml(room.category)}</p>
      </div>
      <a class="button secondary" href="#/">Zurück zur Suche</a>
    </header>

    ${roomBookingInformation(room)}

    <section class="detail-grid">
      <article class="panel">
        <h2>Rauminformationen</h2>
        <dl class="room-facts">
          <dt>Campus</dt><dd>${escapeHtml(campus.name)}</dd>
          <dt>Adresse</dt><dd>${escapeHtml(campus.address)}</dd>
          <dt>Gebäude</dt><dd>${escapeHtml(room.building)}</dd>
          <dt>Raum</dt><dd>${escapeHtml(room.room || "Keine Angabe in der Quelle")}</dd>
          <dt>Kapazität</dt><dd>${escapeHtml(room.capacityLabel)}</dd>
          <dt>Bekannte Ausstattung</dt>
          <dd><div class="tags">${room.equipment.map((item) => `<span class="tag">${escapeHtml(item)}</span>`).join("")}</div></dd>
          <dt>Zugang und Verfügbarkeit</dt><dd>${escapeHtml(room.access)}</dd>
          <dt>Buchungsweg</dt><dd>${escapeHtml(room.booking)}</dd>
        </dl>
      </article>

      <article class="panel">
        <h2>Quellen und Orientierung</h2>
        <p>Prüfe Lage, aktuelle Bedingungen und Verfügbarkeit immer bei der offiziellen Stelle.</p>
        ${sourceLinks(room)}
      </article>
    </section>

    <section class="panel demo-panel">
      <h2>Nur für den Prototyp vormerken</h2>
      <p>Diese Vormerkung wird nur in dieser Browser-Sitzung gespeichert. Sie ist keine Anfrage an die HTW oder den AStA und reserviert den Raum nicht.</p>
      <form id="demo-form" class="demo-form">
        <div class="field">
          <label for="demo-date">Datum</label>
          <input id="demo-date" name="date" type="date" min="${new Date().toISOString().slice(0, 10)}" required>
        </div>
        <div class="field">
          <label for="demo-start">Von</label>
          <input id="demo-start" name="start" type="time" value="10:00" required>
        </div>
        <div class="field">
          <label for="demo-end">Bis</label>
          <input id="demo-end" name="end" type="time" value="12:00" required>
        </div>
        <div class="field">
          <label for="demo-group">Projektgruppe</label>
          <input id="demo-group" name="group" maxlength="80" placeholder="z. B. Projektgruppe A" required>
        </div>
        <div class="field">
          <label for="demo-participants">Personen</label>
          <input id="demo-participants" name="participants" type="number" min="1" value="4" required>
        </div>
        <p id="demo-error" class="error" role="alert"></p>
        <button class="button" type="submit">Demo-Vormerkung speichern</button>
      </form>
    </section>
  `;

  document.querySelector("#demo-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const date = form.elements.date.value;
    const start = form.elements.start.value;
    const end = form.elements.end.value;
    const group = form.elements.group.value.trim();
    const participants = Number(form.elements.participants.value);
    const error = document.querySelector("#demo-error");

    if (!date || !start || !end || !group || !Number.isInteger(participants) || participants < 1) {
      error.textContent = "Bitte alle Angaben gültig ausfüllen.";
      return;
    }
    if (start >= end) {
      error.textContent = "Die Startzeit muss vor der Endzeit liegen.";
      return;
    }
    if (room.maxCapacity && participants > room.maxCapacity) {
      error.textContent = `Die angegebene Kapazität liegt bei ${room.capacityLabel}. Bitte passe die Personenzahl an und prüfe die genaue Konfiguration bei der Quelle.`;
      return;
    }

    const conflict = reservations.some((reservation) => (
      reservation.roomId === room.id
      && reservation.date === date
      && reservation.start < end
      && reservation.end > start
    ));
    if (conflict) {
      error.textContent = "Für diesen Raum besteht in deiner Demo-Liste bereits eine zeitliche Überschneidung.";
      return;
    }

    reservations.push({
      id: `demo-${Date.now()}`,
      roomId: room.id,
      roomName: room.name,
      campusName: campus.name,
      building: room.building,
      date,
      start,
      end,
      group,
      participants,
      mode: room.mode
    });
    showToast("Demo-Vormerkung nur lokal gespeichert.");
    location.hash = "#/reservations";
  });
}

function renderReservations() {
  app.innerHTML = `
    <header class="page-header">
      <div>
        <p class="eyebrow">Nur in dieser Sitzung</p>
        <h1>Meine Demo-Vormerkungen</h1>
        <p class="subtitle">Diese Liste ist kein offizieller Buchungskalender.</p>
      </div>
      <a class="button" href="#/">Weitere Räume finden</a>
    </header>
    <div class="notice">
      Lokale Demo-Daten werden nicht mit HTW, LSF oder AStA geteilt und nach einem Neuladen verworfen.
    </div>
    <div id="reservation-results"></div>
  `;

  const results = document.querySelector("#reservation-results");
  if (!reservations.length) {
    results.innerHTML = `
      <div class="empty">
        <h2>Noch keine Demo-Vormerkungen</h2>
        <p>Wähle einen Raum aus, um einen lokalen Testeintrag anzulegen.</p>
        <a class="button" href="#/">Raumfinder öffnen</a>
      </div>
    `;
    return;
  }

  results.innerHTML = `
    <div class="reservation-list">
      ${reservations.map((reservation) => `
        <article class="reservation-card">
          <p class="eyebrow">${escapeHtml(reservation.campusName)} · Gebäude ${escapeHtml(reservation.building)}</p>
          <h2>${escapeHtml(reservation.roomName)}</h2>
          <p>${escapeHtml(reservation.date)} · ${escapeHtml(reservation.start)}–${escapeHtml(reservation.end)}</p>
          <p>${escapeHtml(reservation.group)} · ${reservation.participants} Personen</p>
          <span class="demo-badge">Nur Demo · keine Buchung</span>
          <button class="button danger" type="button" data-cancel="${escapeHtml(reservation.id)}">Eintrag entfernen</button>
        </article>
      `).join("")}
    </div>
  `;

  results.querySelectorAll("[data-cancel]").forEach((button) => {
    button.addEventListener("click", () => {
      reservations = reservations.filter((reservation) => reservation.id !== button.dataset.cancel);
      showToast("Demo-Eintrag entfernt.");
      renderReservations();
    });
  });
}

function renderRoute() {
  const hash = location.hash || "#/";
  if (hash === "#/reservations") {
    renderReservations();
  } else if (hash.startsWith("#/room/")) {
    const roomId = decodeURIComponent(hash.replace("#/room/", ""));
    renderRoom(roomId);
  } else {
    renderSearch();
  }
}

window.addEventListener("hashchange", renderRoute);
renderRoute();
