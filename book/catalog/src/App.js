import { useEffect, useState } from "react";
import BookService from "./services/BookService";
import BookForm from "./components/BookForm";
import BookList from "./components/BookList";

function App() {

  const [books, setBooks] = useState([]);
    const [allBooks, setAllBooks] = useState([]);
  const [selectedBook, setSelectedBook] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadBooks();
  }, []);

    const loadBooks = async () => {

        const response = await BookService.getAllBooks();

        setBooks(response.data);
        setAllBooks(response.data);
    };

  const deleteBook = async (id) => {
    await BookService.deleteBook(id);
    loadBooks();
  };

  const editBook = (book) => {
    setSelectedBook(book);
  };

  const clearSelection = () => {
    setSelectedBook(null);
  };

    const searchBook = () => {

        if (search.trim() === "") {
            setBooks(allBooks);
            return;
        }

        const filtered = allBooks.filter(book =>
            book.name &&
            book.name.toLowerCase().includes(search.toLowerCase())
        );

        setBooks(filtered);
    };

  return (
      <div className="container mt-5">

        <h1 className="mb-4">
          Gestión de Libros
        </h1>

        <BookForm
            refreshBooks={loadBooks}
            selectedBook={selectedBook}
            clearSelection={clearSelection}
        />

        <div className="mb-3 d-flex">

          <input
              type="text"
              placeholder="Buscar libro"
              className="form-control me-2"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
          />

          <button
              className="btn btn-success"
              onClick={searchBook}
          >
            Buscar
          </button>

        </div>

        <BookList
            books={books}
            deleteBook={deleteBook}
            editBook={editBook}
        />

      </div>
  );
}

export default App;