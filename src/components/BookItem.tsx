import type { Book } from '../types/Book';

interface BookItemProps {
    book: Book;
    onRemove: (id: string) => void;
    onToggleStatus: (book: Book) => void;
}

function BookItem({ book, onRemove, onToggleStatus }: BookItemProps) {
    const isRead = book.status === 'Lido';

    return (
        <li className={`book-item${isRead ? ' read' : ''}`}>
            <div className="book-item-info">
                <span className="book-item-title">{book.title}</span>
                <span className="book-item-author">{book.author}</span>
            </div>
            <div className="book-item-actions">
                <button type="button" onClick={() => onToggleStatus(book)}>
                    {isRead ? 'Marcar como não lido' : 'Marcar como lido'}
                </button>
                <button type="button" onClick={() => onRemove(book._id)}>Remover</button>
            </div>
        </li>
    );
}

export default BookItem;
