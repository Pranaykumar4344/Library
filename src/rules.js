export const LOAN_DAYS = 14;
export const MAX_ACTIVE = 3;
export const FINE_PER_DAY = 2;

export const today = () => new Date().toISOString().slice(0, 10);

export const addDays = (iso, n) => {
  const d = new Date(iso);
  d.setDate(d.getDate() + n);
  return d.toISOString().slice(0, 10);
};

const daysBetween = (a, b) => Math.floor((new Date(b) - new Date(a)) / 86400000);

export function loanStatus(loan) {
  if (loan.returnDate) return "returned";
  return loan.dueDate < today() ? "overdue" : "borrowed";
}

export function fineFor(loan) {
  if (loan.returnDate) return loan.fine || 0;
  const late = daysBetween(loan.dueDate, today());
  return late > 0 ? late * FINE_PER_DAY : 0;
}