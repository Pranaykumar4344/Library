import { useEffect, useState, useCallback } from "react";
import * as api from "./api.js";
import { LOAN_DAYS, MAX_ACTIVE, today, addDays, loanStatus, fineFor } from "./rules.js";
import Summary from "./components/Summary.jsx";
import LoanTable from "./components/LoanTable.jsx";
import Catalogue from "./components/Catalogue.jsx";

export default function App() {
  const [users, setUsers] = useState([]);
  const [books, setBooks] = useState([]);
  const [loans, setLoans] = useState([]);
  const [userId, setUserId] = useState(null);
  const [error, setError] = useState(false);
  const [toast, setToast] = useState("");

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2600);
  };

  const refresh = useCallback(async (id) => {
    try {
      const [u, b] = await Promise.all([api.getUsers(), api.getBooks()]);
      const uid = id ?? u[0]?.id;
      const l = await api.getLoans(uid);
      setUsers(u); setBooks(b); setLoans(l); setUserId(uid); setError(false);
    } catch {
      setError(true);
    }
  }, []);

  useEffect(() => { refresh(); }, [refresh]);

  async function borrow(book) {
    const active = loans.filter((l) => !l.returnDate);
    if (active.length >= MAX_ACTIVE)
      return showToast(`Limit reached: return a book first (max ${MAX_ACTIVE}).`);
    if (active.some((l) => loanStatus(l) === "overdue"))
      return showToast("Return your overdue books before borrowing.");
    try {
      const due = addDays(today(), LOAN_DAYS);
      await api.createLoan({
        userId, bookId: book.id, issueDate: today(), dueDate: due, returnDate: null, fine: 0,
      });
      await api.updateBook(book.id, { available: book.available - 1 });
      showToast(`Borrowed. Due on ${due}.`);
      refresh(userId);
    } catch {
      showToast("Could not borrow the book. Try again.");
    }
  }

  async function giveBack(loan) {
    const book = books.find((b) => b.id === loan.bookId);
    try {
      const fine = fineFor(loan);
      await api.updateLoan(loan.id, { returnDate: today(), fine });
      await api.updateBook(book.id, { available: book.available + 1 });
      showToast(fine ? `Returned. Fine: Rs ${fine}.` : "Returned on time.");
      refresh(userId);
    } catch {
      showToast("Could not return the book. Try again.");
    }
  }

  if (error) {
    return (
      <main>
        <p className="empty">
          Cannot reach the API. Start it with <code>npm run api</code> and reload.
        </p>
      </main>
    );
  }

  return (
    <>
      <header className="top">
        <h1>Stacks</h1>
        <label className="who">
          Member
          <select value={userId ?? ""} onChange={(e) => refresh(Number(e.target.value))}>
            {users.map((u) => (
              <option key={u.id} value={u.id}>{u.name} ({u.memberId})</option>
            ))}
          </select>
        </label>
      </header>
      <main>
        <Summary loans={loans} />
        <LoanTable loans={loans} books={books} onReturn={giveBack} />
        <Catalogue books={books} loans={loans} onBorrow={borrow} />
      </main>
      <div id="toast" role="status" className={toast ? "show" : ""}>{toast}</div>
    </>
  );
}