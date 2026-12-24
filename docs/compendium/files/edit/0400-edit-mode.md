---
title: Edit mode
summary: Adding a chore, saving the Assigned to name as it's typed, and the ✏️ button.
shots: 390-light-4-edit
---
See [[editing-and-settings|Edit mode, names and settings]].

@@ ^
**Adding a chore.** The Add box is a `<form>`, so pressing Add or Enter submits it. One listener on the page catches every submit and checks it came from an Add form (`data-add`). It stops the browser's own submit (which would reload the page), ignores an empty or all-spaces entry, and adds `{ id: newId(), t: text }` to the end of that list in the open zone. After redrawing, it puts the cursor back in the new Add box, so the next chore can be typed straight away.

@@ "document.addEventListener('input', e => {"
**Assigned to.** Every keystroke in the name box saves it under the open zone's id. It doesn't redraw, because redrawing would replace the box and lose the cursor.

@@ "$('#editBtn').onclick = () => {"
**The ✏️ button** flips `editing`, darkens the button while it's on (`on`), says so in a toast, and redraws so the ✕ buttons and Add boxes appear or go. *Edits saved* on the way out is reassurance only: every add and remove was already saved as it happened.
