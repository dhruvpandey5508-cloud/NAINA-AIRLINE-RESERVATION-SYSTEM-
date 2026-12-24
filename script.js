const flightForm = document.getElementById("flightForm");
const from = document.getElementById("from");
const to = document.getElementById("to");
const date = document.getElementById("date");
const searchResult = document.getElementById("searchResult");
const today = new Date();
const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
date.min = localToday;
document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("swapBtn").addEventListener("click", () => {
  const oldFrom = from.value;
  from.value = to.value;
  to.value = oldFrom;
});

flightForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (from.value === to.value) {
    searchResult.textContent = "Departure and destination must be different.";
    searchResult.style.color = "#b42318";
    return;
  }
  searchResult.style.color = "#075b37";
  searchResult.textContent = `Search preview: ${from.value} → ${to.value} on ${date.value}. This student demo does not connect to a live airline booking service.`;
});

document.getElementById("manageForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const reference = document.getElementById("bookingRef").value.trim();
  document.getElementById("manageResult").textContent =
    `Demo mode: booking reference "${reference}" was entered. Live booking records are not connected.`;
});

const dialog = document.getElementById("loginDialog");
document.getElementById("loginBtn").addEventListener("click", () => dialog.showModal());
document.getElementById("loginForm").addEventListener("submit", (event) => {
  event.preventDefault();
  document.getElementById("loginResult").textContent = "Demo interface only — login is not connected to an account system.";
});
document.querySelector(".close-dialog").addEventListener("click", () => dialog.close());

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));
