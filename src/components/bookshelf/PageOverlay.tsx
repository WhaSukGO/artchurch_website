'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useBookshelfStore } from '@/stores/useBookshelfStore';

export function PageOverlay() {
  const { viewMode, currentChapter, currentBook, exitPageView } =
    useBookshelfStore();

  if (viewMode !== 'pages' || !currentChapter) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/85 z-[100] flex items-center justify-center"
        onClick={exitPageView}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-center text-white"
          onClick={(e) => e.stopPropagation()}
        >
          <h1 className="text-4xl font-bold mb-4">{currentBook?.title}</h1>
          <h2 className="text-2xl text-white/80">{currentChapter.title}</h2>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
