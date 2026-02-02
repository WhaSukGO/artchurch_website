import { create } from 'zustand';
import { Book } from '@/data/types';

type ViewMode = 'books' | 'chapters';

interface BookshelfState {
  selectedBook: Book | null;
  setSelectedBook: (book: Book | null) => void;

  // 뷰 모드 상태
  viewMode: ViewMode;
  currentBook: Book | null;
  enterChapterView: (book: Book) => void;
  exitChapterView: () => void;

  // 중앙 아이템 추적
  centeredItem: Book | null;
  setCenteredItem: (item: Book | null) => void;
}

export const useBookshelfStore = create<BookshelfState>((set) => ({
  selectedBook: null,
  setSelectedBook: (book) => set({ selectedBook: book }),

  // 뷰 모드 초기 상태
  viewMode: 'books',
  currentBook: null,

  enterChapterView: (book) =>
    set({
      viewMode: 'chapters',
      currentBook: book,
      selectedBook: null,
    }),

  exitChapterView: () =>
    set({
      viewMode: 'books',
      currentBook: null,
      selectedBook: null,
    }),

  // 중앙 아이템 초기 상태
  centeredItem: null,
  setCenteredItem: (item) => set({ centeredItem: item }),
}));
