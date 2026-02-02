'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useBookshelfStore } from '@/stores/useBookshelfStore';

export function BackgroundImage() {
  const { centeredItem } = useBookshelfStore();

  if (!centeredItem?.imageUrl) return null;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={centeredItem.id}
        className="absolute inset-0 z-0 overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={centeredItem.imageUrl}
          alt=""
          className="w-full h-2/3 object-cover"
          style={{
            maskImage: 'linear-gradient(to bottom, black 50%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to bottom, black 50%, transparent 100%)',
          }}
        />
      </motion.div>
    </AnimatePresence>
  );
}
