import { extrairAno } from "../BookItem/BookItem";
import "./BookDetails.css";

function BookDetails({ book, onClearSelection }) {
  if (!book) {
    return (
      <p className="details-placeholder">
        Selecione um livro para visualizar os detalhes.
      </p>
    );
  }

  const year = extrairAno(book.releaseDate);
  const description = book.description?.trim()
    ? book.description
    : "Descrição indisponível.";
  const pages =
    typeof book.pages === "number" || book.pages
      ? book.pages
      : "Não informado";

  return (
    <article className="book-card">
      <div className="book-card-header">
        <button
          type="button"
          className="clear-selection-button"
          onClick={onClearSelection}
        >
          Limpar seleção
        </button>
      </div>

      <div className="book-cover-wrapper">
        {book.cover ? (
          <img
            src={book.cover}
            alt={`Capa do livro ${book.title}`}
            className="book-cover"
          />
        ) : (
          <div className="book-cover-fallback">Sem capa disponível</div>
        )}
      </div>

      <div className="book-info">
        <h3 className="book-title">{book.title}</h3>
        <p className="book-meta">
          <strong>Ano de publicação:</strong> {year}
        </p>
        <p className="book-meta">
          <strong>Número de páginas:</strong> {pages}
        </p>
        <p className="book-description">{description}</p>
      </div>
    </article>
  );
}

export default BookDetails;