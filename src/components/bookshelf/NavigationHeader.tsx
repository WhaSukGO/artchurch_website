'use client';

import { useBookshelfStore } from '@/stores/useBookshelfStore';

export function NavigationHeader() {
  const { viewMode, currentBook, exitChapterView } = useBookshelfStore();

  if (viewMode !== 'chapters' || !currentBook) {
    return null;
  }

  // 한글 제목만 추출 (영문 제목 제거)
  const koreanTitle = currentBook.title.split(' ')[0];

  return (
    <header className="fixed top-0 left-0 right-0 z-[200] bg-background/80 backdrop-blur-sm border-b border-white/10">
      <div className="flex items-center gap-4 px-4 py-3">
        <button
          onClick={exitChapterView}
          className="flex items-center gap-2 text-white/80 hover:text-white transition-colors"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M19 12H5" />
            <path d="M12 19l-7-7 7-7" />
          </svg>
          <span className="text-sm">목록으로</span>
        </button>
        <div className="h-4 w-px bg-white/20" />
        <h1 className="text-sm font-medium text-white">{koreanTitle}</h1>
      </div>
    </header>
  );
}
