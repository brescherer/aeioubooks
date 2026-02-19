import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import SearchBar from '@/components/SearchBar';
import BookGrid from '@/components/BookGrid';
import { searchCatalog } from '@/lib/dominioPublico';

const SearchPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') || '';

  const handleSearch = (newQuery: string) => {
    setSearchParams({ q: newQuery });
  };

  const results = query ? searchCatalog(query) : [];

  return (
    <main className="container py-8">
      <div className="mb-8">
        <SearchBar onSearch={handleSearch} initialQuery={query} />
      </div>

      {query && (
        <p className="mb-6 text-sm text-muted-foreground">
          {results.length} resultado{results.length !== 1 ? 's' : ''} para "{query}"
        </p>
      )}

      <BookGrid books={results} />
    </main>
  );
};

export default SearchPage;
