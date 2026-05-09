function BookList({ books, deleteBook, editBook }) {

    return (

        <table className="table table-bordered">

            <thead>
            <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>ISBN</th>
                <th>Fecha</th>
                <th>Precio</th>
                <th>Tipo</th>
                <th>Acciones</th>
            </tr>
            </thead>

            <tbody>

            {books.map(book => (

                <tr key={book.id}>

                    <td>{book.id}</td>
                    <td>{book.name}</td>
                    <td>{book.isbnNumber}</td>
                    <td>{book.publishDate}</td>
                    <td>{book.price}</td>
                    <td>{book.bookType}</td>

                    <td>

                        <button
                            className="btn btn-warning me-2"
                            onClick={() => editBook(book)}
                        >
                            Editar
                        </button>

                        <button
                            className="btn btn-danger"
                            onClick={() => deleteBook(book.id)}
                        >
                            Eliminar
                        </button>

                    </td>

                </tr>

            ))}

            </tbody>

        </table>

    );
}

export default BookList;