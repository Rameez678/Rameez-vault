// ===============================
// storage.js
// Shared code used by every page.
// localStorage is shared across all pages on the same site,
// so the home page, the editor and the vault all read the same data.
// ===============================

// The key our entries are saved under in localStorage
const STORAGE_KEY = "entries";

// The version of the starter entries below.
// When I change the starter entries, I add 1 to this number so that
// browsers which saved the old ones get the new ones automatically.
const STARTER_VERSION = 4;

// A few starter entries about my own journey, shown the first
// time the app is opened so the vault is not empty.
// They are listed oldest first, because new entries are added to the end with push().
// Starter entries have small ids (1, 2, 3...). Entries I write myself use
// Date.now() as the id, which is a very big number.
const starterEntries = [
  {
    id: 1,
    date: "2026-09-01T10:00:00",
    title: "What my Software Engineering degree really taught me",
    body: "Looking back on my Software Engineering degree, the most useful things were not one language or framework. They were requirements, design, testing and working in a team across the whole software lifecycle.\n\nThat foundation is why I can talk to developers, designers and business owners in their own language, and why I can move between building software and breaking it.",
    tags: ["Career", "Thoughtful"],
    isPrivate: false
  },
  {
    id: 2,
    date: "2026-09-14T09:00:00",
    title: "Testing at HOO: thinking like the user",
    body: "My job at HOO is to find the problems before our users do. I test new features on web and mobile, write test cases and report bugs to the developers before each release.\n\nThe rule I work by: never assume something works because it worked yesterday. Test it again.",
    tags: ["Testing", "HOO"],
    isPrivate: false
  },
  {
    id: 3,
    date: "2026-10-05T19:00:00",
    title: "Inside my e-commerce recommendation engine",
    body: "One of the projects I am proudest of is an e-commerce website I built with its own recommendation system. The site tracks how users behave (what they view, click, add to basket and buy) and uses that data to suggest products.\n\nIt uses a hybrid approach. Content-based filtering recommends products similar to the ones a user has already shown interest in. Collaborative filtering recommends what similar users liked. Combining the two covers each one's weak spots: content-based works for brand-new products with no history, and collaborative finds the less obvious picks that a user would never search for.\n\nThe biggest lesson: the algorithm is only as good as the data and the testing behind it. That project is a big part of why I am moving into AI engineering.",
    tags: ["Projects", "AI"],
    isPrivate: false
  },
  {
    id: 4,
    date: "2026-10-12T17:30:00",
    title: "Getting a business website launch-ready",
    body: "I have built and tested plenty of websites for businesses, and before any of them goes live I go through it like a customer would. Every form, every link, every button, on phones, tablets and desktops.\n\nThe owner does not care about code. They care that a customer can find them, contact them and pay them. That is what I build and test for.",
    tags: ["Websites", "Testing"],
    isPrivate: false
  },
  {
    id: 5,
    date: "2026-11-02T18:00:00",
    title: "Bugs are cheaper before launch",
    body: "Testing a business's new app this month reminded me why QA matters. A bug found before release takes minutes to fix. The same bug found by customers costs reviews, trust and money.\n\nGood testing is not about slowing a team down. It helps them launch with confidence.",
    tags: ["Apps", "Testing"],
    isPrivate: false
  },
  {
    id: 6,
    date: "2026-11-16T17:45:00",
    title: "Why clear bug reports matter",
    body: "A bug report is only useful if someone else can follow it. Steps to reproduce, what I expected, what actually happened, and a screenshot.\n\nWhen I write it clearly, the developers fix it faster and nobody has to come back and ask me questions.",
    tags: ["Testing", "Thoughtful"],
    isPrivate: false
  },
  {
    id: 7,
    date: "2026-12-07T20:15:00",
    title: "Building a full networking app end to end",
    body: "I developed a full networking app, from the database design and backend logic through to the interface people actually use. Projects like this are where everything has to connect: relationships between users and their data, authentication and security, performance as the number of users grows, and an interface that stays simple on top of all that complexity.\n\nBuilding it end to end changed how I test. I know where the risky seams are: between the frontend and backend, between devices, and between what a user expects and what the data actually says.",
    tags: ["Projects", "Apps"],
    isPrivate: false
  },
  {
    id: 8,
    date: "2026-12-21T12:00:00",
    title: "Complex under the hood, simple for the customer",
    body: "The websites and apps I build for businesses are rarely simple underneath. There are user accounts, integrations with other systems, data flowing between services and admin tools for the business itself.\n\nThe goal is that none of that complexity ever reaches the customer. The business owner should see a product that just works, and their customers should never have to think about how it works. Getting there takes careful design, clean engineering and testing everything twice.",
    tags: ["Websites", "Apps"],
    isPrivate: false
  },
  {
    id: 9,
    date: "2026-12-21T16:00:00",
    title: "Why I'm moving into AI engineering",
    body: "My degree gave me the engineering foundations, and building a recommendation engine showed me how much I enjoy working with data and models. Testing taught me to ask: what could go wrong, and how do we prove it works? AI systems need exactly that thinking. Their output is not fixed, so evaluating and testing them well matters even more.\n\nMy next step is building AI-powered features for businesses: working with LLM APIs, designing how they are evaluated, and shipping them with the same quality bar I hold as a tester.",
    tags: ["AI", "Thoughtful"],
    isPrivate: false
  }
];

// -------------------------------
// Is this one of the starter entries?
// -------------------------------
function isStarterEntry(entry) {
  return entry.id < 1000;
}

// -------------------------------
// Get all entries from localStorage
// -------------------------------
function getEntries() {
  const saved = localStorage.getItem(STORAGE_KEY);

  // Nothing saved yet (first visit): save the starter entries
  if (saved === null) {
    localStorage.setItem("starterVersion", STARTER_VERSION);
    saveEntries(starterEntries);
    return starterEntries.slice();
  }

  // localStorage only stores strings, so turn the string back into an array
  let entries = JSON.parse(saved);

  // If the starter entries have been updated since this browser saved them,
  // swap the old starters for the new ones but keep every entry I wrote myself
  if (localStorage.getItem("starterVersion") !== String(STARTER_VERSION)) {
    const myEntries = entries.filter(function (entry) {
      return !isStarterEntry(entry);
    });

    // Put them back in date order (oldest first), like push() would
    entries = starterEntries.concat(myEntries).sort(function (a, b) {
      return new Date(a.date) - new Date(b.date);
    });

    localStorage.setItem("starterVersion", STARTER_VERSION);
    saveEntries(entries);
  }

  return entries;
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
