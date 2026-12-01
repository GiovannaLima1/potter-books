import BookItem from "../BookItem/BookItem";
import "./BookList.css";

function BookList({ books, selectedBook, onSelectBook }) {
  if (!books || books.length === 0) {
    return null;
  }

  return (
    <ul className="book-list">
      {books.map((book, idx) => {
        const stableKey = book.number ?? book.index ?? `${book.title}-${idx}`;
        const isSelected =
          selectedBook &&
          (selectedBook.number ?? selectedBook.title) ===
            (book.number ?? book.title);

        return (
          <BookItem
            key={stableKey}
            book={book}
            isSelected={Boolean(isSelected)}
            onSelect={onSelectBook}
          />
        );
      })}
    </ul>
  );
}

export default BookList;