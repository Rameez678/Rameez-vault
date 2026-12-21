// ===============================
// new-entry.js
// Reads the form and saves a new entry to localStorage
// ===============================

// Get references to the HTML elements we need
const entryForm = document.querySelector("#entryForm");
const saveBtn = document.querySelector("#saveBtn");
const titleInput = document.querySelector("#entryTitle");
const bodyInput = document.querySelector("#entryBody");
const privateCheck = document.querySelector("#privateCheck");
const tagList = document.querySelector("#tagList");
const addTagBtn = document.querySelector("#addTagBtn");
const insertMemoryBtn = document.querySelector("#insertMemoryBtn");
const discardBtn = document.querySelector("#discardBtn");
const errorMessage = document.querySelector("#errorMessage");
const todayDate = document.querySelector("#todayDate");

// -------------------------------
// Show today's date at the top, e.g. "MONDAY, DECEMBER 21 2026"
// -------------------------------
const now = new Date();
todayDate.textContent = now.toLocaleDateString("en-US", {
  weekday: "long",
  month: "long",
  day: "numeric"
}) + " " + now.getFullYear();

// -------------------------------
// Tags: click a chip to select or unselect it
// -------------------------------
tagList.addEventListener("click", function (event) {
  const chip = event.target.closest(".chip");

  // Ignore clicks that are not on a chip, and the "+ Add Tag" button
  if (chip === null || chip === addTagBtn) {
    return;
  }

  chip.classList.toggle("selected");
});

// "+ Add Tag" asks for a new tag and adds it as a selected chip
addTagBtn.addEventListener("click", function () {
  const newTag = prompt("Name your tag:");

  if (newTag === null || newTag.trim() === "") {
    return;
  }

  const chip = document.createElement("button");
  chip.type = "button";
  chip.className = "chip selected";
  chip.textContent = newTag.trim();

  // Put the new chip just before the "+ Add Tag" button
  tagList.insertBefore(chip, addTagBtn);
});

// Get the text of every selected chip as an array
function getSelectedTags() {
  const selected = tagList.querySelectorAll(".chip.selected");
  const tags = [];

  for (let i = 0; i < selected.length; i++) {
    // Remove the "●" dot from the text if it has one
    tags.push(selected[i].textContent.replace("●", "").trim());
  }

  return tags;
}

// -------------------------------
// "Insert Memory" adds a time stamp to the reflection
// -------------------------------
insertMemoryBtn.addEventListener("click", function () {
  const time = new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
  bodyInput.value = bodyInput.value + "\n[" + time + "] ";
  bodyInput.focus();
});

// -------------------------------
// "Discard" asks before throwing away what was typed
// -------------------------------
discardBtn.addEventListener("click", function (event) {
  const hasText = titleInput.value.trim() !== "" || bodyInput.value.trim() !== "";

  if (hasText && !confirm("Discard this entry? What you wrote will be lost.")) {
    // Stay on the page
    event.preventDefault();
  }
});

// -------------------------------
// Save the entry
// -------------------------------
function saveEntry(event) {
  // Stop the form from reloading the page
  event.preventDefault();

  // Read the values from the inputs
  const title = titleInput.value.trim();
  const body = bodyInput.value.trim();
  const tags = getSelectedTags();

  // Milestone 2: log the values to check they are read correctly
  console.log("Title:", title);
  console.log("Body:", body);
  console.log("Tags:", tags);
  console.log("Private:", privateCheck.checked);

  // Conditional check: the reflection must have some text
  if (body === "") {
    errorMessage.textContent = "Please write something before saving.";
    bodyInput.focus();
    return;
  }

  // Build the entry object
  const newEntry = {
    id: Date.now(),
    date: new Date().toISOString(),
    title: title === "" ? "Untitled Reflection" : title,
    body: body,
    tags: tags,
    isPrivate: privateCheck.checked
  };

  // Get the array we already have, push the new entry and save it again
  const entries = getEntries();
  entries.push(newEntry);
  saveEntries(entries);

  console.log("Saved! Total entries:", entries.length);

  // Go to the home page to see the new entry
  window.location.href = "index.html";
}

// Clear the error message as soon as the user starts typing
bodyInput.addEventListener("input", function () {
  errorMessage.textContent = "";
});

// Save when the "Save Entry" button is clicked
// (pressing Enter in the title also "clicks" the form's submit button)
saveBtn.addEventListener("click", saveEntry);
