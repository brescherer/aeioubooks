import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen } from 'lucide-react';
import SearchBar from '@/components/SearchBar';
import BookGrid from '@/components/BookGrid';
import { getFeaturedBooks, CATEGORIES, getBooksByCategory } from '@/lib/dominioPublico';

const Index = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const handleSearch = (query: string) => {
    navigate(`/busca?q=${encodeURIComponent(query)}`);
  };

  const books = selectedCategory
    ? getBooksByCategory(selectedCategory)
    : getFeaturedBooks();

  return (
    <main className="container py-8 md:py-12">
      {/* Hero */}
      <section className="mx-auto mb-12 max-w-2xl text-center animate-fade-in">
        <div className="mb-6 flex justify-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
            <BookOpen className="h-8 w-8 text-primary" strokeWidth={2} />
          </div>
        </div>
        <h1 className="font-heading text-3xl font-bold text-foreground md:text-4xl">
          AEIOUBooks
        </h1>
        <p className="mt-3 text-base text-muted-foreground md:text-lg">
          Obras clássicas da literatura, gratuitas e em domínio público, disponíveis para download com leitura offline.
        </p>
        <div className="mt-8">
          <SearchBar onSearch={handleSearch} />
        </div>
      </section>

      {/* Categories */}
      <section className="mb-8 animate-fade-in">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedCategory(null)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              !selectedCategory
                ? 'bg-primary text-primary-foreground'
                : 'bg-secondary text-muted-foreground hover:bg-secondary/80'
            }`}
          >
            Destaques
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                selectedCategory === cat
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary text-muted-foreground hover:bg-secondary/80'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Books */}
      <section aria-label="Livros" className="animate-slide-up">
        <h2 className="mb-6 font-heading text-xl font-bold text-foreground">
          {selectedCategory || 'Destaques'}
        </h2>
        <BookGrid books={books} />
      </section>
    </main>
  );
};

export default Index;
