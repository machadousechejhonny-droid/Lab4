import { useEffect, useState } from "react";
import BookService from "../services/BookService";

function BookForm({ refreshBooks, selectedBook, clearSelection }) {

    const [book, setBook] = useState({
        name: "",
        isbnNumber: "",
        publishDate: "",
        price: "",
        bookType: "EBOOK"
    });

    useEffect(() => {
        if (selectedBook) {
            setBook(selectedBook);
        }
    }, [selectedBook]);

    const handleChange = (e) => {
        setBook({
            ...book,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {

            if (book.id) {
                await BookService.updateBook(book.id, book);
            } else {
                await BookService.createBook(book);
            }

            refreshBooks();

            setBook({
                name: "",
                isbnNumber: "",
                publishDate: "",
                price: "",
                bookType: "EBOOK"
            });

            clearSelection();

        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className="card p-4 mb-4">

            <h3>
                {book.id ? "Editar Libro" : "Agregar Libro"}
            </h3>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    name="name"
                    placeholder="Nombre del libro"
                    className="form-control mb-2"
                    value={book.name}
                    onChange={handleChange}
                />

                <input
                    type="text"
                    name="isbnNumber"
                    placeholder="ISBN"
                    className="form-control mb-2"
                    value={book.isbnNumber}
                    onChange={handleChange}
                />

                <input
                    type="date"
                    name="publishDate"
                    className="form-control mb-2"
                    value={book.publishDate}
                    onChange={handleChange}
                />

                <input
                    type="number"
                    step="0.01"
                    name="price"
                    placeholder="Precio"
                    className="form-control mb-2"
                    value={book.price}
                    onChange={handleChange}
                />

                <select
                    name="bookType"
                    className="form-control mb-3"
                    value={book.bookType}
                    onChange={handleChange}
                >
                    <option value="EBOOK">EBOOK</option>
                    <option value="SOFTCOPY">SOFTCOPY</option>
                    <option value="HARDCOVER">HARDCOVER</option>
                </select>

                <button className="btn btn-primary">
                    Guardar
                </button>

            </form>

        </div>
    );
}

export default BookForm;