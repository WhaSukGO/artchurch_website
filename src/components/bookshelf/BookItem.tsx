'use client';

import { motion } from 'framer-motion';
import { Book } from '@/data/types';
import { useBookshelfStore } from '@/stores/useBookshelfStore';

// Orbit parameters from design.md
const RADIUS = 550; // Distance to virtual pivot point (px)
const MAX_ANGLE = 75; // Maximum rotation from center (degrees)

interface BookItemProps {
  book: Book;
  offsetFromCenter: number; // -1 to 1 (center = 0)
}

export function BookItem({ book, offsetFromCenter }: BookItemProps) {
  const { selectedBook, setSelectedBook, viewMode, enterChapterView } =
    useBookshelfStore();
  const isSelected = selectedBook?.id === book.id;

  // Clamp offset to valid range
  const clampedOffset = Math.max(-1, Math.min(1, offsetFromCenter));

  // Convert offset to rotation angle
  const rotationDeg = clampedOffset * MAX_ANGLE;
  const rotationRad = rotationDeg * (Math.PI / 180);

  // Position on circular arc
  const translateX = RADIUS * Math.sin(rotationRad);
  const translateY = RADIUS * (1 - Math.cos(rotationRad));

  // Dynamic scaling: center = 1.2, edges = 0.8
  const scale = 1.2 - Math.abs(clampedOffset) * 0.4;

  // Z-index: center on top (100), edges lower
  const zIndex = Math.round((1 - Math.abs(clampedOffset)) * 100);

  // Opacity: fully visible at center, fade to 0 at edges (beyond visible range)
  const opacity = Math.max(0, 1 - Math.abs(clampedOffset) * 1.2);

  // Disable pointer events for invisible books
  const pointerEvents = opacity === 0 ? 'none' : 'auto';

  return (
    <motion.div
      className="absolute cursor-pointer"
      style={{
        transformOrigin: '50% 400%',
        zIndex,
        pointerEvents,
      }}
      animate={{
        x: translateX,
        y: translateY,
        rotate: rotationDeg,
        scale,
        opacity,
      }}
      transition={{
        type: 'tween',
        duration: 0.15,
      }}
      whileHover={{
        y: translateY,
        // scale: scale * 1.05, Scaling triggers translation bug
        transition: { duration: 0.2 },
      }}
      onClick={() => {
        if (viewMode === 'books') {
          enterChapterView(book);
        } else {
          setSelectedBook(isSelected ? null : book);
        }
      }}
    >
      <div
        className="relative w-70 h-90 rounded-sm shadow-2xl flex flex-col justify-end overflow-hidden"
        style={{
          backgroundColor: book.coverColor,
          border: '1px solid rgba(255,255,255,0.1)',
        }}
      >
        {/* Book spine highlight */}
        <div
          className="absolute left-0 top-0 bottom-0 w-3"
          style={{
            background: 'linear-gradient(to right, rgba(0,0,0,0.3), transparent)',
          }}
        />

        {/* Book edge */}
        <div
          className="absolute right-0 top-0 bottom-0 w-1"
          style={{
            background: 'linear-gradient(to left, rgba(0,0,0,0.2), transparent)',
          }}
        />

        {/* Title area */}
        <div className="p-3 bg-gradient-to-t from-black/50 to-transparent">
          <h3 className="text-xs font-medium text-white leading-tight line-clamp-2">
            {book.title}
          </h3>
          {book.author && (
            <p className="text-[10px] text-white/70 mt-1 truncate">
              {book.author}
            </p>
          )}
        </div>

        {/* Selection indicator */}
        {isSelected && (
          <motion.div
            className="absolute inset-0 border-2 border-white/50 rounded-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          />
        )}
      </div>
    </motion.div>
  );
}
