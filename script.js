const card = document.getElementById("holidayCard");
const hint = document.getElementById("hint");

card.addEventListener("click", () => {
  const isOpen = card.classList.toggle("is-open");
  card.setAttribute("aria-expanded", String(isOpen));
  card.setAttribute(
    "aria-label",
    isOpen ? "Close the Happy Holidays card" : "Open the Happy Holidays card"
  );
  hint.textContent = isOpen
    ? "A warm wish, just for you. Tap the card to close it."
    : "Tap the card to open your holiday wish.";
});
