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
    id: 8,
    date: "2026-09-01T10:00:00",
    title: "What my Software Engineering degree really taught me",
    body: "I graduated in Software Engineering in 2025. Looking back, the most useful things were not one language or framework. They were requirements, design, testing and working in a team across the whole software lifecycle.\n\nThat foundation is why I can talk to developers, designers and business owners in their own language, and why testing came so naturally to me.",
    tags: ["Career", "Thoughtful"],
    isPrivate: false
  },
  {
    id: 1,
    date: "2026-09-14T09:00:00",
    title: "Testing at HOO: thinking like the user",
    body: "My job at HOO is to find the problems before our users do. I test new features on web and mobile, write test cases and report bugs to the developers before each release.\n\nThe biggest lesson: never assume something works because it worked yesterday. Test it again.",
    tags: ["Testing", "HOO"],
    isPrivate: false
  },
  {
    id: 2,
    date: "2026-10-12T17:30:00",
    title: "Helping a business get its website ready to launch",
    body: "Before a website goes live, I go through it like a customer would. Every form, every link, every button, on phones, tablets and desktops.\n\nThe owner does not care about code. They care that a customer can find them, contact them and pay them. That is what I test for.",
    tags: ["Websites", "Testing"],
    isPrivate: false
  },
  {
    id: 3,
    date: "2026-11-02T18:00:00",
    title: "Bugs are cheaper before launch",
    body: "Testing a business's new app this month reminded me why QA matters. A bug found before release takes minutes to fix. The same bug found by customers costs reviews, trust and money.\n\nGood testing is not about slowing a team down. It helps them launch with confidence.",
    tags: ["Apps", "Testing"],
    isPrivate: false
  },
  {
    id: 4,
    date: "2026-11-16T17:45:00",
    title: "Why clear bug reports matter",
    body: "A bug report is only useful if someone else can follow it. Steps to reproduce, what I expected, what actually happened, and a screenshot.\n\nWhen I write it clearly, the developers fix it faster and nobody has to come back and ask me questions.",
    tags: ["Testing", "Thoughtful"],
    isPrivate: false
  },
  {
    id: 5,
    date: "2026-12-07T20:15:00",
    title: "Debugging a stacking context in Tailwind",
    body: "On my portfolio, the text on a featured card vanished. The cause: the grayscale filter on the image creates a new stacking context, so the browser painted the image above the text.\n\nA single z-10 on the text layer fixed it. I approached it the same way I isolate any bug at work: reproduce it, change one variable, confirm the fix.",
    tags: ["Coding", "Debugging"],
    isPrivate: false
  },
  {
    id: 6,
    date: "2026-12-21T12:00:00",
    title: "Going back to vanilla JavaScript",
    body: "Today I built a to-do list, a calculator and an image gallery with no frameworks at all. Sharpening the fundamentals (DOM, state in arrays, events) makes me better at both building and testing.\n\nWhen I know exactly how a page updates its state, I know exactly where it is likely to break.",
    tags: ["Coding", "Websites"],
    isPrivate: false
  },
  {
    id: 7,
    date: "2026-12-21T16:00:00",
    title: "Why I'm moving into AI engineering",
    body: "My degree gave me the engineering foundations. Testing taught me to ask: what could go wrong, and how do we prove it works? AI systems need exactly that thinking. Their output is not fixed, so evaluating and testing them well matters even more.\n\nMy next step is building AI-powered features for businesses: working with LLM APIs, designing how they are evaluated, and shipping them with the same quality bar I hold as a tester.",
    tags: ["AI", "Thoughtful"],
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
