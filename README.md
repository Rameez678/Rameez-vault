# Rameez's Vault

*Built for the ITOL "My ITOL Vault" JavaScript project brief.*

A multi-page digital diary built with **HTML, CSS and JavaScript**. The layout follows the provided wireframes. The content is my own. I'm a Software Engineering graduate and software tester. This is where I write about testing at HOO, building websites and apps for businesses (including a full networking app and an e-commerce site with a hybrid recommendation engine), and my move into AI engineering. Entries are saved with `localStorage`, so they are still there after the browser is closed.

- `index.html`: **Daily Reflections**, an intro with my profile card, my 5 most recent entries in a grid, and my selected work
- `new-entry.html`: **New Entry**, the editor for writing a reflection
- `vault.html`: **My Vault**, every entry I have written, in full-width rows

## Screenshots

![Home page](screenshots/home.png)

| My Vault | New Entry |
| --- | --- |
| ![Vault page](screenshots/vault.png) | ![New entry page](screenshots/new-entry.png) |

## How it works

### Files

| File | What it does |
| --- | --- |
| `styles.css` | One stylesheet for all three pages. Grid for the home cards and the editor, Flexbox for the header, footer and rows. |
| `storage.js` | Shared code that every page uses: `getEntries()`, `saveEntries()`, `getNewestFirst()` and a few helpers. |
| `new-entry.js` | Reads the form and saves a new entry. |
| `home.js` | Shows the 5 most recent entries. |
| `vault.js` | Shows every entry, and lets me read the full text or delete an entry. |

### Saving an entry (localStorage)

When I click **Save Entry**, `new-entry.js` reads the inputs with `.value`, builds an object and adds it to the array:

```js
const newEntry = {
  id: Date.now(),
  date: new Date().toISOString(),
  title: title,
  body: body,
  tags: tags,
  isPrivate: privateCheck.checked
};

const entries = getEntries();   // the array already saved
entries.push(newEntry);         // add the new one to the end
saveEntries(entries);           // localStorage.setItem('entries', JSON.stringify(entries))
```

`localStorage` can only store strings, so `JSON.stringify` turns the array into a string before saving, and `JSON.parse` turns it back into an array when reading. Because `localStorage` is shared by every page on the same site, the home page and the vault can read what the editor saved.

As a tester, I added some checks too. You can't save an empty reflection. Clicking **Discard** asks before throwing away your text. Every entry is shown with `textContent`, so if you type HTML into a title it appears as plain text and doesn't run.

### The "5 most recent entries" logic

New entries are added to the **end** of the array with `push()`, so the newest entry is the last one. To show the 5 most recent entries on the home page, `home.js` does this:

```js
// storage.js
function getNewestFirst() {
  return getEntries().slice().reverse();
}

// home.js
const recentEntries = getNewestFirst().slice(0, 5);
```

1. `getEntries()` gets the array from `localStorage` with `JSON.parse(localStorage.getItem('entries'))`.
2. `.slice()` with no numbers makes a **copy**, so reversing it doesn't change the saved order.
3. `.reverse()` puts the newest entry first.
4. `.slice(0, 5)` keeps only the first 5 items, which are the 5 newest.
5. `reflectionGrid.innerHTML = ""` clears the grid. Then a `for` loop uses `document.createElement` to build a card for each entry and `appendChild` adds it to the grid.

The card sizes follow a pattern to match the design: large, small, small, large, then the fifth card fills the whole row.

The vault (`vault.js`) does the same thing **without** `.slice(0, 5)`, so every entry is shown and I can scroll through my whole history. Clicking a card on the home page opens that entry in the vault (for example `vault.html#entry-5`).

### Starter entries

The first time the app is opened, `localStorage.getItem('entries')` returns `null`. In that case `storage.js` saves nine starter entries about my journey (my degree, testing at HOO, my e-commerce recommendation engine, the networking app I built, engineering websites and apps for businesses, and why I'm moving into AI engineering), so the vault isn't empty.

The starter entries have a version number (`STARTER_VERSION`). If I update them, browsers that saved the old ones get the new ones automatically. Starter entries have small ids, and entries I write myself use `Date.now()`, so my own entries are always kept.

To start again from the beginning, open the browser console and run `localStorage.removeItem('entries')`.

## Reference

- [MDN Docs: Using the Web Storage API (localStorage)](https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API/Using_the_Web_Storage_API)
- [MDN Docs: Window.localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)
