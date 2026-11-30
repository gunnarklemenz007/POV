let search = {
  date: new Date().toISOString().slice(0, 10),
  start: "10:00",
  end: "12:00",
  participants: 4
};

let selectedRoomId = null;
const app = document.querySelector("#app");
const toast = document.querySelector("#toast");

function escapeHtml(value) {
  const element = document.createElement("div");
  element.textContent = value;
  return element.innerHTML;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => toast.classList.remove("visible"), 2600);
}

function isValidTime() {
  return search.start < search.end;
}

function overlapping(reservation) {
  return reservations.some((item) => {
    return item.status === "bestätigt"
      && item.date === reservation.date
      && item.start < reservation.end
      && item.end > reservation.start;
  });
}

function renderSearch() {
  app.innerHTML = `
    <header class="page-header">
      <div>
        <h1>Freien Projektarbeitsraum finden</h1>
        <p class="subtitle">Wähle Datum, Zeit und Teilnehmerzahl.</p>
      </div>
      <a class="button secondary" href="#/reservations">Meine Reservierungen</a>
    </header>

    <section class="search-panel">
      <form id="search-form" class="search-grid">
        <div class="field">
          <label for="date">Datum</label>
          <input id="date" name="date" type="date" value="${search.date}" required>
        </div>
        <div class="field">
          <label for="start">Von</label>
          <input id="start" name="start" type="time" value="${search.start}" required>
        </div>
        <div class="field">
          <label for="end">Bis</label>
          <input id="end" name="end" type="time" value="${search.end}" required>
        </div>
        <div class="field">
          <label for="participants">Teilnehmerzahl</label>
          <input id="participants" name="participants" type="number" min="1" max="10" value="${search.participants}" required>
        </div>
        <button class="button" type="submit">Räume anzeigen</button>
      </form>
      <p id="search-error" class="error"></p>
      <div id="room-results"></div>
    </section>
  `;

  document.querySelector("#search-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    search = {
      date: form.elements.date.value,
      start: form.elements.start.value,
      end: form.elements.end.value,
      participants: Number(form.elements.participants.value)
    };

    if (!isValidTime()) {
      document.querySelector("#search-error").textContent =
        "Die Startzeit muss vor der Endzeit liegen.";
      document.querySelector("#room-results").innerHTML = "";
      return;
    }

    renderRoomResults();
  });

  renderRoomResults();
}

function renderRoomResults() {
  const error = document.querySelector("#search-error");
  error.textContent = "";

  if (!isValidTime()) {
    error.textContent = "Die Startzeit muss vor der Endzeit liegen.";
    return;
  }

  const available = rooms.filter((room) => room.capacity >= search.participants);

  const results = document.querySelector("#room-results");
  if (!available.length) {
    results.innerHTML = `
      <div class="empty">
        <p><strong>Keine passenden Räume</strong></p>
        <p>Reduziere die Teilnehmerzahl oder ändere das Zeitfenster.</p>
      </div>
    `;
    return;
  }

  results.innerHTML = `
    <div class="room-list">
      ${available.map((room) => `
        <article class="room-card">
          <div>
            <h2>${escapeHtml(room.name)}</h2>
            <p>${escapeHtml(room.building)} · bis ${room.capacity} Personen</p>
            <div class="tags">
              ${room.equipment.map((item) => `<span class="tag">${escapeHtml(item)}</span>`).join("")}
            </div>
          </div>
          <a class="button" href="#/room/${room.id}">Raum auswählen</a>
        </article>
      `).join("")}
    </div>
  `;
}

function renderRoom(roomId) {
  const room = rooms.find((item) => item.id === roomId);

  if (!room) {
    app.innerHTML = `
      <div class="empty">
        <h1>Raum nicht gefunden</h1>
        <a class="button" href="#/">Zur Raumsuche</a>
      </div>
    `;
    return;
  }

  if (room.capacity < search.participants) {
    location.hash = "#/";
    return;
  }

  selectedRoomId = room.id;

  app.innerHTML = `
    <header class="detail-header">
      <div>
        <h1>${escapeHtml(room.name)}</h1>
        <p class="subtitle">${escapeHtml(room.building)} · bis ${room.capacity} Personen</p>
      </div>
      <a class="button secondary" href="#/">Zurück zur Suche</a>
    </header>

    <section class="panel">
      <h2>Gewähltes Zeitfenster</h2>
      <p>${escapeHtml(search.date)} · ${escapeHtml(search.start)} bis ${escapeHtml(search.end)}</p>
      <div class="tags">
        ${room.equipment.map((item) => `<span class="tag">${escapeHtml(item)}</span>`).join("")}
      </div>
    </section>

    <section class="panel">
      <form id="reservation-form" class="field">
        <label for="group">Projektgruppe</label>
        <input id="group" name="group" maxlength="80" placeholder="Projektgruppe A" required>
        <p class="subtitle">Teilnehmerzahl: ${search.participants}</p>
        <p id="reservation-error" class="error"></p>
        <div class="actions">
          <button class="button" type="submit">Reservierung bestätigen</button>
        </div>
      </form>
    </section>
  `;

  document.querySelector("#reservation-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const group = event.currentTarget.elements.group.value.trim();
    const error = document.querySelector("#reservation-error");

    if (!group) {
      error.textContent = "Bitte eine Projektgruppe eingeben.";
      return;
    }

    const reservation = {
      id: `r${Date.now()}`,
      roomId: room.id,
      roomName: room.name,
      date: search.date,
      start: search.start,
      end: search.end,
      participants: search.participants,
      group,
      status: "bestätigt"
    };

    if (overlapping(reservation)) {
      error.textContent =
        "Dieser Raum ist in diesem Zeitfenster bereits reserviert. Bitte wähle ein anderes Zeitfenster.";
      return;
    }

    reservations.push(reservation);
    showToast("Reservierung wurde bestätigt.");
    location.hash = "#/reservations";
  });
}

function renderReservations() {
  app.innerHTML = `
    <header class="page-header">
      <div>
        <h1>Meine Reservierungen</h1>
        <p class="subtitle">Bestätigte Projektarbeitsräume</p>
      </div>
      <a class="button" href="#/">Neue Suche</a>
    </header>
    <div id="reservation-results"></div>
  `;

  const results = document.querySelector("#reservation-results");
  if (!reservations.length) {
    results.innerHTML = `
      <div class="empty">
        <p><strong>Noch keine Reservierungen</strong></p>
        <a class="button" href="#/">Ersten Raum suchen</a>
      </div>
    `;
    return;
  }

  results.innerHTML = `
    <div class="reservation-list">
      ${reservations.map((reservation) => `
        <article class="reservation-card">
          <h2>${escapeHtml(reservation.roomName)}</h2>
          <p>${escapeHtml(reservation.date)} · ${escapeHtml(reservation.start)} bis ${escapeHtml(reservation.end)}</p>
          <p>${escapeHtml(reservation.group)} · ${reservation.participants} Teilnehmer</p>
          <button class="button danger" type="button" data-cancel="${reservation.id}">
            Reservierung stornieren
          </button>
        </article>
      `).join("")}
    </div>
  `;

  results.querySelectorAll("[data-cancel]").forEach((button) => {
    button.addEventListener("click", () => {
      const reservation = reservations.find((item) => item.id === button.dataset.cancel);
      if (!reservation) return;
      reservation.status = "storniert";
      reservations = reservations.filter((item) => item.id !== reservation.id);
      showToast("Reservierung wurde storniert.");
      renderReservations();
    });
  });
}

function renderRoute() {
  const hash = location.hash || "#/";

  if (hash === "#/reservations") {
    renderReservations();
  } else if (hash.startsWith("#/room/")) {
    renderRoom(hash.replace("#/room/", ""));
  } else {
    renderSearch();
  }
}

window.addEventListener("hashchange", renderRoute);
renderRoute();
