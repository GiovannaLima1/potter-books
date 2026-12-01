import { useState } from "react";
import BookList from "./components/BookList/BookList";
import BookDetails from "./components/BookDetails/BookDetails";
import "./App.css";

const API_URL = "https://potterapi-fedeperin.vercel.app/en/books";

function App() {
  const [books, setBooks] = useState([]);
  const [selectedBook, setSelectedBook] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searched, setSearched] = useState(false);

  async function buscarLivros() {
    setLoading(true);
    setError("");
    setSearched(true);
    setSelectedBook(null);

    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Não foi possível consultar os livros.");
      }

      const data = await response.json();
      setBooks(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || "Ocorreu um erro ao buscar os livros.");
      setBooks([]);
    } finally {
      setLoading(false);
    }
  }

  function limparSelecao() {
    setSelectedBook(null);
  }

  return (
    <main className="app-container">
      <header className="app-header">
        <h1>Catálogo de Livros - Harry Potter</h1>
        <button
          type="button"
          className="search-button"
          onClick={buscarLivros}
          disabled={loading}
        >
          Buscar Livros
        </button>
      </header>

      <section className="status-area" aria-live="polite">
        {loading && <p className="status-loading">Carregando livros...</p>}
        {!loading && error && <p className="status-error">{error}</p>}
      </section>

      <div className="content-grid">
        <section className="list-section" aria-label="Lista de livros">
          <h2>Livros</h2>
          {!loading && !error && searched && books.length === 0 && (
            <p className="empty-message">Nenhum livro encontrado.</p>
          )}
          <BookList
            books={books}
            selectedBook={selectedBook}
            onSelectBook={setSelectedBook}
          />
        </section>

        <section className="details-section" aria-label="Detalhes do livro">
          <h2>Detalhes</h2>
          <BookDetails
            book={selectedBook}
            onClearSelection={limparSelecao}
          />
        </section>
      </div>
    </main>
  );
}

export default App;