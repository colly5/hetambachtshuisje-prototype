const MONTHS = [
  "Januari", "Februari", "Maart", "April", "Mei", "Juni",
  "Juli", "Augustus", "September", "Oktober", "November", "December"
];

const events = [
  { year: 2026, month: 1, day: 3, title: "Cursusdag te Beilen", description: "Handmatig klompen maken — cursusdag" },
];

const calendarGrid = document.getElementById("calendar-grid");
const calendarTitle = document.getElementById("calendar-title");
const calendarPrev = document.getElementById("calendar-prev");
const calendarNext = document.getElementById("calendar-next");
const eventList = document.getElementById("event-list");
const noEvents = document.getElementById("no-events");

if (calendarGrid) {
  let currentYear = 2026;
  let currentMonth = 4; // May (0-indexed)

  function getEventsForMonth(year, month) {
    return events.filter((e) => e.year === year && e.month === month);
  }

  function renderCalendar() {
    const monthEvents = getEventsForMonth(currentYear, currentMonth);
    const eventDays = new Set(monthEvents.map((e) => e.day));

    calendarTitle.textContent = `${MONTHS[currentMonth]} ${currentYear}`;

    const weekdays = calendarGrid.querySelectorAll(".calendar-weekday");
    calendarGrid.innerHTML = "";
    weekdays.forEach((el) => calendarGrid.appendChild(el));

    const firstDay = new Date(currentYear, currentMonth, 1);
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    let startOffset = firstDay.getDay() - 1;
    if (startOffset < 0) startOffset = 6;

    const today = new Date();
    const isCurrentMonth =
      today.getFullYear() === currentYear && today.getMonth() === currentMonth;

    for (let i = 0; i < startOffset; i++) {
      const empty = document.createElement("span");
      empty.className = "calendar-day calendar-day--empty";
      empty.setAttribute("aria-hidden", "true");
      calendarGrid.appendChild(empty);
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const cell = document.createElement("span");
      cell.className = "calendar-day";
      cell.textContent = day;
      cell.setAttribute("role", "gridcell");

      if (isCurrentMonth && day === today.getDate()) {
        cell.classList.add("calendar-day--today");
      }

      if (eventDays.has(day)) {
        cell.classList.add("calendar-day--event");
        cell.setAttribute("title", monthEvents.find((e) => e.day === day).title);
      }

      calendarGrid.appendChild(cell);
    }

    renderEventList(monthEvents);
  }

  function renderEventList(monthEvents) {
    eventList.innerHTML = "";

    if (monthEvents.length === 0) {
      noEvents.hidden = false;
      return;
    }

    noEvents.hidden = true;

    monthEvents
      .sort((a, b) => a.day - b.day)
      .forEach((event) => {
        const li = document.createElement("li");
        li.innerHTML = `
          <div class="event-date">
            <span class="event-date-day">${event.day}</span>
            <span class="event-date-month">${MONTHS[event.month].slice(0, 3)}</span>
          </div>
          <div class="event-details">
            <h4>${event.title}</h4>
            <p>${event.description}</p>
          </div>
        `;
        eventList.appendChild(li);
      });
  }

  calendarPrev.addEventListener("click", () => {
    currentMonth--;
    if (currentMonth < 0) {
      currentMonth = 11;
      currentYear--;
    }
    renderCalendar();
  });

  calendarNext.addEventListener("click", () => {
    currentMonth++;
    if (currentMonth > 11) {
      currentMonth = 0;
      currentYear++;
    }
    renderCalendar();
  });

  renderCalendar();
}
