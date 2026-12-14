(() => {
  "use strict";
  const STORAGE_KEY = "flex-fusion-bookings:v1";
  const form = document.getElementById("bookingForm");
  const dateInput = document.getElementById("joiningDate");
  const list = document.getElementById("bookingList");
  const emptyState = document.getElementById("emptyBookings");
  const status = document.getElementById("bookingStatus");
  let bookings = [];

  function localDateValue(date) {
    return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  }

  function loadBookings() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      bookings = Array.isArray(saved) ? saved.filter((item) =>
        item && typeof item.id === "string" && typeof item.date === "string" &&
        typeof item.name === "string" && typeof item.session === "string") : [];
    } catch (error) {
      bookings = [];
      status.textContent = "Saved bookings could not be read. You can still create a new booking.";
      console.warn("Could not load local bookings.", error);
    }
  }

  function persistBookings() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
      return true;
    } catch (error) {
      status.textContent = "This browser could not save the booking. Check available site storage.";
      console.error("Could not save booking.", error);
      return false;
    }
  }

  function renderBookings() {
    list.replaceChildren();
    emptyState.hidden = bookings.length > 0;
    bookings.forEach((booking) => {
      const item = document.createElement("li");
      const details = document.createElement("span");
      details.textContent = `${booking.name} — ${booking.date}, ${booking.session}, ${booking.duration} hour(s)`;
      const cancel = document.createElement("button");
      cancel.type = "button";
      cancel.className = "cancel-booking";
      cancel.textContent = "Cancel";
      cancel.dataset.bookingId = booking.id;
      cancel.setAttribute("aria-label", `Cancel booking for ${booking.name} on ${booking.date}`);
      item.append(details, cancel);
      list.appendChild(item);
    });
  }

  dateInput.min = localDateValue(new Date());
  list.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-booking-id]");
    if (!button) return;
    bookings = bookings.filter((booking) => booking.id !== button.dataset.bookingId);
    if (persistBookings()) {
      status.textContent = "Booking cancelled on this device.";
      renderBookings();
    }
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    status.textContent = "";
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const date = String(data.get("date"));
    if (date < localDateValue(new Date())) {
      status.textContent = "Choose today or a future date.";
      dateInput.focus();
      return;
    }

    const name = String(data.get("name")).trim();
    const email = String(data.get("email")).trim();
    const phone = String(data.get("phone")).trim();
    const session = String(data.get("session"));
    const duration = Number(data.get("duration"));

    const duplicate = bookings.some((booking) =>
      booking.date === date && booking.session === session);
    if (duplicate) {
      status.textContent = "A booking for this date and session already exists in this browser. Cancel it first or choose another session/date.";
      return;
    }

    const id = window.crypto && crypto.randomUUID ? crypto.randomUUID() :
      `${Date.now()}-${Math.random().toString(16).slice(2)}`;
    bookings.push({id, name, email, phone, date, session, duration, createdAt: new Date().toISOString()});
    if (!persistBookings()) {
      bookings = bookings.filter((booking) => booking.id !== id);
      return;
    }
    renderBookings();
    form.reset();
    dateInput.min = localDateValue(new Date());
    status.textContent = "Booking saved successfully in this browser.";
  });

  loadBookings();
  renderBookings();
})();
