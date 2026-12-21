// ===============================
// vault.js
// Shows EVERY entry as a full-width row (no slice)
// ===============================

const vaultList = document.querySelector("#vaultList");
const entryCount = document.querySelector("#entryCount");

// -------------------------------
// Build one row
// -------------------------------
function createRow(entry) {
  const row = document.createElement("article");
  row.className = "vault-row";
  row.id = "entry-" + entry.id;

  // --- Top line: date, tags and the "..." menu ---
  const top = document.createElement("div");
  top.className = "row-top";

  const meta = document.createElement("div");
  meta.className = "row-meta";

  const date = document.createElement("span");
  date.className = "date";
  date.textContent = formatDate(entry.date);

  meta.appendChild(date);
  meta.appendChild(createTags(entry));

  // The "..." button opens a small menu with "Delete"
  const menu = document.createElement("div");
  menu.className = "row-menu";

  const menuBtn = document.createElement("button");
  menuBtn.type = "button";
  menuBtn.className = "menu-btn";
  menuBtn.textContent = "···";
  menuBtn.setAttribute("aria-label", "Options for " + entry.title);

  const options = document.createElement("div");
  options.className = "menu-options";

  const deleteBtn = document.createElement("button");
  deleteBtn.type = "button";
  deleteBtn.textContent = "Delete entry";

  menuBtn.addEventListener("click", function () {
    menu.classList.toggle("show");
  });

  deleteBtn.addEventListener("click", function () {
    deleteEntry(entry.id);
  });

  options.appendChild(deleteBtn);
  menu.appendChild(menuBtn);
  menu.appendChild(options);

  top.appendChild(meta);
  top.appendChild(menu);

  // --- Title, short preview and full text ---
  const title = document.createElement("h2");
  title.textContent = entry.title;

  const excerpt = document.createElement("p");
  excerpt.className = "excerpt";
  excerpt.textContent = shortenText(entry.body, 200);

  const fullText = document.createElement("p");
  fullText.className = "full-text";
  fullText.textContent = entry.body;

  row.appendChild(top);
  row.appendChild(title);
  row.appendChild(excerpt);
  row.appendChild(fullText);

  // Only show "Read full entry" if the text was actually shortened
  if (entry.body.length > 200) {
    const readMore = document.createElement("button");
    readMore.type = "button";
    readMore.className = "read-more";
    readMore.textContent = "Read full entry";

    readMore.addEventListener("click", function () {
      row.classList.toggle("open");
      readMore.textContent = row.classList.contains("open") ? "Show less" : "Read full entry";
    });

    row.appendChild(readMore);
  }

  return row;
}

// -------------------------------
// Show every entry
// -------------------------------
function displayAllEntries() {
  // Clear out anything already in the list
  vaultList.innerHTML = "";

  // Newest first, but NOT sliced: every entry is shown
  const allEntries = getNewestFirst();

  // Show how many entries there are
  entryCount.textContent = allEntries.length + (allEntries.length === 1 ? " entry" : " entries");

  // Show a message if the vault is empty
  if (allEntries.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-message";
    empty.innerHTML = 'Your vault is empty. <a href="new-entry.html">Write your first entry</a>';
    vaultList.appendChild(empty);
    return;
  }

  // Loop through every entry and add a row for each one
  for (let i = 0; i < allEntries.length; i++) {
    vaultList.appendChild(createRow(allEntries[i]));
  }
}

// -------------------------------
// Delete an entry
// -------------------------------
function deleteEntry(id) {
  if (!confirm("Delete this entry? This cannot be undone.")) {
    return;
  }

  // Keep every entry except the one with this id, then save
  const entries = getEntries().filter(function (entry) {
    return entry.id !== id;
  });
  saveEntries(entries);

  // Update the list on the page
  displayAllEntries();
}

// -------------------------------
// Open the entry clicked on the home page (e.g. vault.html#entry-5)
// -------------------------------
function openLinkedEntry() {
  if (location.hash === "") {
    return;
  }

  const row = document.querySelector(location.hash);

  if (row !== null) {
    row.classList.add("open", "highlight");
    const readMore = row.querySelector(".read-more");
    if (readMore !== null) {
      readMore.textContent = "Show less";
    }
    row.scrollIntoView({ behavior: "smooth" });
  }
}

// Close any open "..." menu when clicking somewhere else
document.addEventListener("click", function (event) {
  const openMenus = document.querySelectorAll(".row-menu.show");

  for (let i = 0; i < openMenus.length; i++) {
    if (!openMenus[i].contains(event.target)) {
      openMenus[i].classList.remove("show");
    }
  }
});

// Show the entries when the page loads
displayAllEntries();
openLinkedEntry();
