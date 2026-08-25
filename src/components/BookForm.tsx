import { useState, type ChangeEvent, type FormEvent } from 'react';
import type { BookStatus, NewBook } from '../types/Book';

interface BookFormProps {
    onAdd: (book: NewBook) => void;
}

function BookForm({ onAdd }: BookFormProps) {
    const [title, setTitle] = useState('');
    const [author, setAuthor] = useState('');
    const [status, setStatus] = useState<BookStatus>('Não lido');

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const trimmedTitle = title.trim();
        const trimmedAuthor = author.trim();
        if (!trimmedTitle || !trimmedAuthor) return;

        onAdd({ title: trimmedTitle, author: trimmedAuthor, status });
        setTitle('');
        setAuthor('');
        setStatus('Não lido');
    }

    return (
        <form className="book-form" onSubmit={handleSubmit}>
            <input
                type="text"
                value={title}
                onChange={(event: ChangeEvent<HTMLInputElement>) => setTitle(event.target.value)}
                placeholder="Título do livro"
            />
            <input
                type="text"
                value={author}
                onChange={(event: ChangeEvent<HTMLInputElement>) => setAuthor(event.target.value)}
                placeholder="Autor"
            />
            <select
                value={status}
                onChange={(event: ChangeEvent<HTMLSelectElement>) => setStatus(event.target.value as BookStatus)}
            >
                <option value="Não lido">Não lido</option>
                <option value="Lido">Lido</option>
            </select>
            <button type="submit">Adicionar livro</button>
        </form>
    );
}

export default BookForm;
