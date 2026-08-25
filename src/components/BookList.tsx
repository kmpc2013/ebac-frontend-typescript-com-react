import type { Book } from '../types/Book';
import BookItem from './BookItem';

interface BookListProps {
    books: Book[];
    onRemove: (id: string) => void;
    onToggleStatus: (book: Book) => void;
}

function BookList({ books, onRemove, onToggleStatus }: BookListProps) {
    if (books.length === 0) {
        return <p className="book-list-empty">Nenhum livro cadastrado.</p>;
    }

    return (
        <ul className="book-list">
            {books.map((book) => (
                <BookItem key={book._id} book={book} onRemove={onRemove} onToggleStatus={onToggleStatus} />
            ))}
        </ul>
    );
}

export default BookList;
