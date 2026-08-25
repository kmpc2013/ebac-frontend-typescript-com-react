import { useEffect, useState } from 'react';
import type { Book, NewBook } from './types/Book';
import { createBook, deleteBook, getBooks, updateBookStatus } from './services/booksApi';
import BookForm from './components/BookForm';
import BookList from './components/BookList';
import './App.css';

function App() {
    const [books, setBooks] = useState<Book[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function loadBooks() {
            try {
                const data = await getBooks();
                setBooks(data);
            } catch {
                setError('Não foi possível carregar os livros.');
            } finally {
                setIsLoading(false);
            }
        }

        loadBooks();
    }, []);

    async function handleAdd(newBook: NewBook) {
        try {
            const createdBook = await createBook(newBook);
            setBooks((prevBooks) => [...prevBooks, createdBook]);
        } catch {
            setError('Não foi possível adicionar o livro.');
        }
    }

    async function handleRemove(id: string) {
        try {
            await deleteBook(id);
            setBooks((prevBooks) => prevBooks.filter((book) => book._id !== id));
        } catch {
            setError('Não foi possível remover o livro.');
        }
    }

    async function handleToggleStatus(book: Book) {
        const updatedStatus = book.status === 'Lido' ? 'Não lido' : 'Lido';

        try {
            await updateBookStatus(book._id, { title: book.title, author: book.author, status: updatedStatus });
            setBooks((prevBooks) =>
                prevBooks.map((prevBook) =>
                    prevBook._id === book._id ? { ...prevBook, status: updatedStatus } : prevBook
                )
            );
        } catch {
            setError('Não foi possível atualizar o status do livro.');
        }
    }

    return (
        <section className="app">
            <h1>Catálogo de Livros</h1>
            {error && <p className="app-error">{error}</p>}
            <BookForm onAdd={handleAdd} />
            {isLoading ? (
                <p>Carregando livros...</p>
            ) : (
                <BookList books={books} onRemove={handleRemove} onToggleStatus={handleToggleStatus} />
            )}
        </section>
    );
}

export default App;
