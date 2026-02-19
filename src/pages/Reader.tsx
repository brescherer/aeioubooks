import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, BookOpen } from 'lucide-react';
import { getBook, getProgress, saveProgress, type StoredBook } from '@/lib/bookStorage';
import LoadingSpinner from '@/components/LoadingSpinner';

const ReaderPage = () => {
  const { bookId } = useParams<{ bookId: string }>();
  const navigate = useNavigate();
  const [book, setBook] = useState<StoredBook | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!bookId) return;
    const load = async () => {
      try {
        const stored = await getBook(decodeURIComponent(bookId));
        if (!stored) {
          setError('Livro não encontrado. Baixe-o primeiro.');
          return;
        }
        setBook(stored);

        // Create blob URL from stored PDF data
        const blob = new Blob([stored.pdfData], { type: 'application/pdf' });
        const url = URL.createObjectURL(blob);
        setPdfUrl(url);
      } catch {
        setError('Erro ao carregar o livro.');
      } finally {
        setLoading(false);
      }
    };
    load();

    return () => {
      if (pdfUrl) URL.revokeObjectURL(pdfUrl);
    };
  }, [bookId]);

  if (loading) return <LoadingSpinner />;

  if (error || !book || !pdfUrl) {
    return (
      <main className="container py-16 text-center">
        <BookOpen className="mx-auto mb-4 h-12 w-12 text-muted-foreground/40" />
        <p className="font-heading text-lg text-muted-foreground">{error || 'Livro não encontrado'}</p>
        <button
          onClick={() => navigate(-1)}
          className="mt-4 text-sm text-primary underline"
        >
          Voltar
        </button>
      </main>
    );
  }

  return (
    <div className="flex h-screen flex-col bg-background">
      {/* Top bar */}
      <div className="flex items-center gap-3 border-b px-4 py-2.5">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
          aria-label="Voltar"
        >
          <ArrowLeft className="h-4 w-4" />
          <span className="hidden sm:inline">Voltar</span>
        </button>
        <div className="min-w-0 flex-1">
          <h1 className="truncate font-heading text-sm font-bold text-foreground">
            {book.title}
          </h1>
          {book.author && (
            <p className="truncate text-xs text-muted-foreground">{book.author}</p>
          )}
        </div>
      </div>

      {/* PDF viewer */}
      <iframe
        src={pdfUrl}
        className="flex-1 w-full border-0"
        title={`Leitor: ${book.title}`}
      />
    </div>
  );
};

export default ReaderPage;
