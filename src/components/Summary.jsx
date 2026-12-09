import { MAX_ACTIVE, FINE_PER_DAY, loanStatus, fineFor } from "../rules.js";

export default function Summary({ loans }) {
  const active = loans.filter((l) => !l.returnDate);
  const overdue = active.filter((l) => loanStatus(l) === "overdue");
  const fines = loans.reduce((sum, l) => sum + fineFor(l), 0);

  return (
    <section className="summary">
      <div className="stat">
        <b>{active.length}/{MAX_ACTIVE}</b>
        <span>Books on loan</span>
      </div>
      <div className={"stat " + (overdue.length ? "bad" : "")}>
        <b>{overdue.length}</b>
        <span>Overdue</span>
      </div>
      <div className={"stat " + (fines ? "bad" : "")}>
        <b>Rs {fines}</b>
        <span>Fines (Rs {FINE_PER_DAY}/day late)</span>
      </div>
      <div className="stat">
        <b>{loans.length}</b>
        <span>Total borrowed</span>
      </div>
    </section>
  );
}   