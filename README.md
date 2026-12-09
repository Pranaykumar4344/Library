# Library Management App

A React app that lets library members borrow and return books. Every withdrawal, due date, return date and fine is saved in `db.json`, which `json-server` serves as a REST API.

## Tech stack

- React 18 (built with Vite)
- json-server 0.17.4 (uses `db.json` as the database)
- Plain CSS

## Features

- Choose a member and see their full loan history (issued, due, returned, status, fine)
- Search the catalogue by title, author or category
- Borrow a book (due in 14 days) and return it
- Status shown as Borrowed, Overdue or Returned
- Fine of Rs 2 per day for late returns
- Rules: maximum 3 books at a time, no borrowing while a book is overdue, one copy of a title per member

## Database design (`db.json`)

| Collection | Fields |
|---|---|
| `users` | id, name, memberId, email |
| `books` | id, title, author, category, total, available |
| `loans` | id, userId, bookId, issueDate, dueDate, returnDate, fine |

A loan with `returnDate: null` is still active. Status (Borrowed or Overdue) is worked out from the due date when the page loads.

## Project structure

```
library-react/
├── db.json
├── package.json
├── index.html
├── vite.config.js
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── api.js
    ├── rules.js
    ├── style.css
    └── components/
        ├── Summary.jsx
        ├── LoanTable.jsx
        └── Catalogue.jsx
```

## Requirements

- Node.js 18 or newer (check with `node -v`)

## How to run

1. Open a terminal in the project folder.
2. Install the packages:
   ```
   npm install
   ```
3. Start the API (terminal 1). Leave it running:
   ```
   npm run api
   ```
4. Start the React app (terminal 2):
   ```
   npm run dev
   ```

## How to access it

| What | URL |
|---|---|
| The app | http://localhost:5173 |
| API: all loans | http://localhost:3000/loans |
| API: all books | http://localhost:3000/books |
| API: all users | http://localhost:3000/users |
| API: one member's loans | http://localhost:3000/loans?userId=1 |

You can open the API links in a browser to see the raw data. Both terminals must be running, or the page shows "Cannot reach the API".

## How to use

1. Pick a member from the **Member** dropdown at the top right.
2. Borrow a book: find it in the **Catalogue** and click **Borrow**.
3. Return a book: click **Return** next to it in **My loans**.
4. Open `db.json` to see the saved history. It updates after each borrow or return.

## Changing the rules

Edit the values at the top of `src/rules.js`:

```js
export const LOAN_DAYS = 14;     // loan period in days
export const MAX_ACTIVE = 3;     // books a member can hold at once
export const FINE_PER_DAY = 2;   // fine in Rs per overdue day
```

## Troubleshooting

- **"Cannot reach the API"**: run `npm run api` and refresh the page.
- **Port already in use**: close the old terminal, or change the port in the `api` script and in `src/api.js`.
- **Reset the data**: stop the API, restore the original `db.json`, and start it again.
