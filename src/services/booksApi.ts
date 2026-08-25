import axios from 'axios';
import type { Book, NewBook } from '../types/Book';

// Gere seu endpoint gratuito em https://crudcrud.com (válido por 30 dias / 100 requisições)
// e substitua SEU_ENDPOINT abaixo antes de rodar a aplicação.
const API_URL = 'https://crudcrud.com/api/bcfbc5edf553453394ec4b3f8a713fa1/livros';

export async function getBooks(): Promise<Book[]> {
    const { data } = await axios.get<Book[]>(API_URL);
    return data;
}

export async function createBook(book: NewBook): Promise<Book> {
    const { data } = await axios.post<Book>(API_URL, book);
    return data;
}

export async function deleteBook(id: string): Promise<void> {
    await axios.delete(`${API_URL}/${id}`);
}

export async function updateBookStatus(id: string, book: NewBook): Promise<void> {
    await axios.put(`${API_URL}/${id}`, book);
}
