---
title: A JavaScript primer for this app
summary: The handful of JavaScript ideas the app leans on, each shown with a line of its own code.
---
You don't need to know JavaScript well to follow this book, but a few patterns come up on almost every page.

## Short functions

```js
const $ = s => document.querySelector(s);
```

`s => …` is an **arrow function**: it takes `s` and returns what's after the arrow. `$('#dayNum')` finds the element with `id="dayNum"`; `$('.toast')` would find the first element with that class. In this app `$` takes a CSS selector, so ids are written with `#`.

## Building HTML from strings

The zone and its lists are drawn by building a string of HTML and putting it into the page:

```js
$('#main').innerHTML = `<div class="zonehead"> … ${listHTML(z, 'daily', 'Daily', 'Resets each morning')} …`;
```

Strings in backticks are **template literals**: `${…}` inside them is replaced by the value of what's between the braces. Anything you type (a chore's name, a name in Assigned to) goes through [[esc]] first, which turns `<` into `&lt;` and so on, so a chore called `Wipe <stove>` can never break the page.

## Lists of things

```js
const leaves = list => list.flatMap(t => (t.sub && t.sub.length ? t.sub : [t]));
```

Arrays have methods that take a function and apply it to each item: `map` (make a new list from each item), `filter` (keep the items that pass), `find` (the first that passes), `every` (do all pass?), `forEach` (do something with each), and `flatMap`, which is `map` and then flattening one level. Here, each chore becomes either its sub-chores or itself, and the result is one flat list. See [[counting-progress|Counting what's done]].

## Saving

```js
localStorage.setItem(LS, JSON.stringify(state));
```

`localStorage` is a small store the browser keeps for each website, on this phone only. It holds text, so the app turns its data into text with `JSON.stringify` to save it, and back with `JSON.parse` to load it. Both are wrapped in `try { … } catch (e) {}` because a phone in private browsing, or one that's full, can refuse; the app keeps working either way.

## Answering taps

```js
$('#editBtn').onclick = () => { … };
document.addEventListener('click', e => { const tab = e.target.closest('[data-tab]'); … });
```

The first sets what one button does. The second listens once on the whole page and uses `closest()` to find what was tapped: a tab, a chore, a group, or a ✕. Because the lists are redrawn after every tap, a listener on each chore would be thrown away each time; one listener on the page never is. Each drawn element carries what the handler needs in `data-` attributes (`data-leaf="z1d3" data-freq="daily"`), read back as `el.dataset.leaf`.

## Choices in one line

```js
const cls = a.total && a.done === a.total ? 'full' : a.done ? 'some' : '';
```

`a ? b : c` means "if a then b, else c". Chained, it reads top to bottom like a list of cases: all done, some done, none.

## Objects as sets

```js
if (done[id]) delete done[id];
else done[id] = true;
```

The checked chores are kept as an object whose keys are chore ids: `{ z1d0: true, z1d3: true }`. Looking one up is instant, adding is `done[id] = true`, and removing is `delete done[id]`.
