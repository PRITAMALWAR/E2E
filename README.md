# E2E - Daily — optimized file-based version

The site reads the actual Markdown lessons from `my file/`.

### Day → primary file
- Monday → 03-Office-and-Workplace.md
- Tuesday → 04-Friends-and-Casual-Talk.md
- Wednesday → Online-Meeting-English.md
- Thursday → 15-Professional-Vocabulary-Spoken-English.md
- Friday → 19-Interview.md
- Saturday → 02-Daily-Conversations.md
- Sunday → 25-Storytelling.md

Every other `.md` file is available under **My Files** with search.

### Important
The browser blocks `fetch()` from a `file://` page. Run the project with a local server:

`python -m http.server 8000`

Then open `http://localhost:8000`.

Or use VS Code Live Server.

To change lesson content, edit files inside `my file/`; JavaScript does not need to be edited.

## My Books
The `books/` folder contains the PDF bookshelf. Each card opens the selected PDF in an in-page responsive reader, with an Open new tab option.
