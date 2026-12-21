// ===============================
// home.js
// Shows the 5 most recent entries on the home page
// ===============================

const reflectionGrid = document.querySelector("#reflectionGrid");

// The card sizes repeat in this pattern to match the design:
// large, small, small, large, then the 5th card fills the whole row
const cardSizes = ["large", "small", "small", "large", "full"];

// -------------------------------
// Build one card
// -------------------------------
function createCard(entry, position) {
  const size = cardSizes[position];

  // The whole card is a link to that entry in the vault
  const card = document.createElement("a");
  card.href = "vault.html#entry-" + entry.id;

  if (size === "small") {
    card.className = "card card-small";
  } else if (size === "full") {
    card.className = "card card-large card-full";
  } else {
    card.className = "card card-large";
  }

  const date = document.createElement("p");
  date.className = "date";
  date.textContent = formatDate(entry.date);

  const title = document.createElement("h2");
  title.textContent = entry.title;

  // Small cards get a shorter preview than large cards
  const preview = document.createElement("p");
  const maxLength = size === "small" ? 110 : 230;
  preview.textContent = shortenText(entry.body, maxLength);

  card.appendChild(date);
  card.appendChild(title);
  card.appendChild(preview);
  card.appendChild(createTags(entry));

  return card;
}

// -------------------------------
// Show the 5 most recent entries
// -------------------------------
function displayRecentEntries() {
  // Clear out anything already in the grid
  reflectionGrid.innerHTML = "";

  // Newest first, then .slice(0, 5) keeps only the first 5
  const recentEntries = getNewestFirst().slice(0, 5);

  // Hide the grid if there are no entries yet
  // (the "Feeling inspired?" box below is still shown)
  if (recentEntries.length === 0) {
    reflectionGrid.style.display = "none";
    return;
  }

  // Loop through the 5 entries and add a card for each one
  for (let i = 0; i < recentEntries.length; i++) {
    reflectionGrid.appendChild(createCard(recentEntries[i], i));
  }
}

// Show the entries when the page loads
displayRecentEntries();
