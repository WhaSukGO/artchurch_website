import { create } from 'zustand';
import { Book } from '@/data/types';

interface BookshelfState {
  selectedBook: Book | null;
  setSelectedBook: (book: Book | null) => void;
}

export const useBookshelfStore = create<BookshelfState>((set) => ({
  selectedBook: null,
  setSelectedBook: (book) => set({ selectedBook: book }),
}));
