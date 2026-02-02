'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, useMotionValue, animate } from 'framer-motion';
import { Book } from '@/data/types';
import { BookItem } from './BookItem';
import { useBookshelfStore } from '@/stores/useBookshelfStore';

// Scroll sensitivity: higher = slower scroll, more precise control
const SENSITIVITY = 600;
// Spacing between book centers in "units" (normalized space)
const ITEM_SPACING = 0.18;

interface BookshelfProps {
  books: Book[];
}

export function Bookshelf({ books }: BookshelfProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollPosition = useMotionValue(0);
  const [currentScroll, setCurrentScroll] = useState(0);
  const { setCenteredItem } = useBookshelfStore();

  // Calculate the center index based on book count
  const centerIndex = Math.floor(books.length / 2);

  // Handle wheel scroll
  const handleWheel = useCallback(
    (e: WheelEvent) => {
      e.preventDefault();

      const delta = e.deltaY / SENSITIVITY;
      const newPosition = scrollPosition.get() + delta;

      // Clamp to valid range (prevent scrolling beyond books)
      const maxScroll = (books.length - 1) * ITEM_SPACING;
      const clampedPosition = Math.max(0, Math.min(maxScroll, newPosition));

      scrollPosition.set(clampedPosition);
    },
    [scrollPosition, books.length]
  );

  // Subscribe to scroll updates and track centered item
  useEffect(() => {
    const unsubscribe = scrollPosition.on('change', (value) => {
      setCurrentScroll(value);

      // Calculate centered item index
      const centeredIndex = Math.round(value / ITEM_SPACING);
      const clampedIndex = Math.max(0, Math.min(books.length - 1, centeredIndex));
      setCenteredItem(books[clampedIndex] || null);
    });
    return unsubscribe;
  }, [scrollPosition, books, setCenteredItem]);

  // Attach wheel listener
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    container.addEventListener('wheel', handleWheel, { passive: false });
    return () => {
      container.removeEventListener('wheel', handleWheel);
    };
  }, [handleWheel]);

  // Initialize to center position and set initial centered item
  useEffect(() => {
    const centerPosition = centerIndex * ITEM_SPACING;
    scrollPosition.set(centerPosition);
    setCenteredItem(books[centerIndex] || null);
  }, [centerIndex, scrollPosition, books, setCenteredItem]);

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
        const direction = e.key === 'ArrowRight' ? 1 : -1;
        const currentPos = scrollPosition.get();
        const newPosition = currentPos + direction * ITEM_SPACING;

        const maxScroll = (books.length - 1) * ITEM_SPACING;
        const clampedPosition = Math.max(0, Math.min(maxScroll, newPosition));

        animate(scrollPosition, clampedPosition, {
          type: 'tween',
          duration: 0.15,
        });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [scrollPosition, books.length]);

  // Calculate offset from center for each book
  const getOffsetFromCenter = (index: number): number => {
    const itemPosition = index * ITEM_SPACING;
    const offset = (itemPosition - currentScroll) / ITEM_SPACING;
    // Normalize to -1 to 1 range (items beyond this will be clamped)
    return offset / 8; // 5 books visible on each side
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full h-screen flex items-end justify-center overflow-hidden pb-32"
    >
      {/* Ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 80% 50% at 50% 60%, rgba(255,255,255,0.03) 0%, transparent 70%)',
        }}
      />

      {/* Book container */}
      <div className="relative w-40 h-60">
        {books.map((book, index) => {
          const offset = getOffsetFromCenter(index);
          return (
            <BookItem
              key={book.id}
              book={book}
              offsetFromCenter={offset}
            />
          );
        })}
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/30 text-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        예술교회
      </motion.div>
    </div>
  );
}
