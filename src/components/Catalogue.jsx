import { useState } from "react";

export default function Catalogue({ books, loans, onBorrow }) {
  const [query, setQuery] = useState("");
  const held = new Set(loans.filter((l) => !l.returnDate).map((l) => l.bookId));
  const q = query.trim().toLowerCase();

  const visible = books.filter((b) =>
    (b.title + b.author + b.category).toLowerCase().includes(q)
  );

  return (
    <section>
      <div className="row">
        <h2>Catalogue</h2>
        <input
          type="search"
          placeholder="Search title, author or category"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <div className="scroll">
        <table>
          <thead>
            <tr><th>Title</th><th>Author</th><th>Category</th><th>Available</th><th></th></tr>
          </thead>
          <tbody>
            {visible.map((b) => {
              const has = held.has(b.id);
              const label = has ? "Already borrowed" : b.available < 1 ? "Unavailable" : "Borrow";
              return (
                <tr key={b.id}>
                  <td>{b.title}</td>
                  <td>{b.author}</td>
                  <td>{b.category}</td>
                  <td>{b.available} of {b.total}</td>
                  <td>
                    <button disabled={has || b.available < 1} onClick={() => onBorrow(b)}>
                      {label}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}