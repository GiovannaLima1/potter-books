import "./BookItem.css";

export function extrairAno(releaseDate) {
  if (!releaseDate) {
    return "Ano não informado";
  }

  const parsedDate = new Date(releaseDate);
  if (!Number.isNaN(parsedDate.getTime())) {
    return parsedDate.getFullYear();
  }

  const matchYear = String(releaseDate).match(/\b(19|20)\d{2}\b/);
  return matchYear ? matchYear[0] : releaseDate;
}

function BookItem({ book, isSelected, onSelect }) {
  const year = extrairAno(book.releaseDate);

  return (
    <li className="book-item">
      <button
        type="button"
        className={`book-item-button ${isSelected ? "selected" : ""}`}
        onClick={() => onSelect(book)}
      >
        <strong className="book-item-title">{book.title}</strong>
        <span className="book-item-year">{year}</span>
      </button>
    </li>
  );
}

export default BookItem;