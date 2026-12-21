// ===============================
// storage.js
// Shared code used by every page.
// localStorage is shared across all pages on the same site,
// so the home page, the editor and the vault all read the same data.
// ===============================

// The key our entries are saved under in localStorage
const STORAGE_KEY = "entries";

// A few starter entries about my own journey, shown the very first
// time the app is opened so the vault is not empty.
// They are listed oldest first, because new entries are added to the end with push().
const starterEntries = [
  {
    id: 1,
    date: "2026-10-06T09:00:00",
    title: "First week as a tester at HOO",
    body: "Everything was new: the app, the team, the tools. I spent the first days just using the app like a normal user, then started writing my first test cases.\n\nThe biggest lesson so far: never assume something works because it worked yesterday. Test it again.",
    tags: ["Testing", "HOO"],
    isPrivate: false
  },
  {
    id: 2,
    date: "2026-10-27T18:30:00",
    title: "My first web page from scratch",
    body: "I built my personal profile page with forms and an iframe. It was simple, but every line was mine.\n\nIt felt strange to be on the other side. I usually look for what is broken. Today I was the one who could break things.",
    tags: ["Coding", "ITOL"],
    isPrivate: false
  },
  {
    id: 3,
    date: "2026-11-16T17:45:00",
    title: "Why clear bug reports matter",
    body: "A bug report is only useful if someone else can follow it. Steps to reproduce, what I expected, what actually happened, and a screenshot.\n\nWhen I write it clearly, the developers fix it faster and nobody has to come back and ask me questions.",
    tags: ["Testing", "Thoughtful"],
    isPrivate: false
  },
  {
    id: 4,
    date: "2026-12-07T20:15:00",
    title: "Learning Tailwind the hard way",
    body: "On my portfolio, the text on my featured card disappeared. The grayscale filter on the image made the browser paint it above the text.\n\nAdding z-10 to the text fixed it. One class, two hours of searching. I tested it the way I would test anything at work: change one thing, check again.",
    tags: ["Coding", "Challenge"],
    isPrivate: false
  },
  {
    id: 5,
    date: "2026-12-21T12:00:00",
    title: "Today JavaScript finally clicked",
    body: "I built a to-do list, a calculator and an image gallery in one day. Arrays stopped feeling like magic once I could see them change on the page.\n\npush() adds, splice() removes, and a loop draws everything again. That is most of an app.",
    tags: ["Coding", "Win"],
    isPrivate: false
  },
  {
    id: 6,
    date: "2026-12-21T16:00:00",
    title: "Thinking like a tester while I code",
    body: "When I write code now, I already think about how to break it. What if the input is empty? What if someone clicks twice?\n\nTesting has made me a more careful developer. I want to keep both skills.",
    tags: ["Thoughtful", "Testing"],
    isPrivate: false
  }
];

// -------------------------------
// Get all entries from localStorage
// -------------------------------
function getEntries() {
  const saved = localStorage.getItem(STORAGE_KEY);

  // Nothing saved yet (first visit): save the starter entries
  if (saved === null) {
    saveEntries(starterEntries);
    return starterEntries.slice();
  }

  // localStorage only stores strings, so turn the string back into an array
  return JSON.parse(saved);
}

// -------------------------------
// Save the whole entries array to localStorage
// -------------------------------
function saveEntries(entries) {
  // localStorage only stores strings, so turn the array into a string first
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}

// -------------------------------
// Get entries with the newest first
// -------------------------------
function getNewestFirst() {
  // .slice() makes a copy so the saved order is not changed,
  // then .reverse() puts the last one pushed (the newest) at the start
  return getEntries().slice().reverse();
}

// -------------------------------
// Turn a saved date into "December 21, 2026"
// -------------------------------
function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric"
  });
}

// -------------------------------
// Shorten long text and add "..."
// -------------------------------
function shortenText(text, maxLength) {
  if (text.length <= maxLength) {
    return text;
  }
  return text.slice(0, maxLength).trim() + "...";
}

// -------------------------------
// Build a group of tag elements
// -------------------------------
function createTags(entry) {
  const tagBox = document.createElement("div");
  tagBox.className = "tags";

  for (let i = 0; i < entry.tags.length; i++) {
    const tag = document.createElement("span");
    tag.className = "tag";
    tag.textContent = entry.tags[i];
    tagBox.appendChild(tag);
  }

  if (entry.isPrivate) {
    const lock = document.createElement("span");
    lock.className = "tag";
    lock.textContent = "🔒 Private";
    tagBox.appendChild(lock);
  }

  return tagBox;
}
