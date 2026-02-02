'use client';

import { useMemo } from 'react';
import { Bookshelf } from '@/components/bookshelf/Bookshelf';
import { NavigationHeader } from '@/components/bookshelf/NavigationHeader';
import { BackgroundImage } from '@/components/bookshelf/BackgroundImage';
import { books } from '@/data/bookData';
import { generateChapterItems } from '@/data/chapterData';
import { useBookshelfStore } from '@/stores/useBookshelfStore';

export default function Home() {
  const { viewMode, currentBook } = useBookshelfStore();

  const items = useMemo(() => {
    if (viewMode === 'chapters' && currentBook) {
      return generateChapterItems(currentBook);
    }
    return books;
  }, [viewMode, currentBook]);

  return (
    <main className="w-full h-screen bg-background relative overflow-hidden">
      <BackgroundImage />
      <NavigationHeader />
      <Bookshelf books={items} key={viewMode + (currentBook?.id || '')} />
    </main>
  );
}
