import { Bookshelf } from '@/components/bookshelf/Bookshelf';
import { books } from '@/data/bookData';

export default function Home() {
  return (
    <main className="w-full h-screen bg-background">
      <Bookshelf books={books} />
    </main>
  );
}
