import { loanStatus, fineFor } from "../rules.js";

export default function LoanTable({ loans, books, onReturn }) {
  const titleOf = (id) => books.find((b) => b.id === id)?.title ?? "Unknown book";

  return (
    <section>
      <h2>My loans</h2>
      {loans.length === 0 ? (
        <p className="empty">No loans yet. Borrow a book from the catalogue below.</p>
      ) : (
        <div className="scroll">
          <table>
            <thead>
              <tr>
                <th>Book</th><th>Issued</th><th>Due</th><th>Returned</th>
                <th>Status</th><th>Fine</th><th></th>
              </tr>
            </thead>
            <tbody>
              {loans.map((l) => {
                const status = loanStatus(l);
                const fine = fineFor(l);
                return (
                  <tr key={l.id}>
                    <td>{titleOf(l.bookId)}</td>
                    <td>{l.issueDate}</td>
                    <td>{l.dueDate}</td>
                    <td>{l.returnDate || "-"}</td>
                    <td>
                      <span className={"badge " + status}>
                        {status[0].toUpperCase() + status.slice(1)}
                      </span>
                    </td>
                    <td>{fine ? "Rs " + fine : "-"}</td>
                    <td>
                      {!l.returnDate && (
                        <button className="ghost" onClick={() => onReturn(l)}>Return</button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}