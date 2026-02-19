import { Heart, Download, BookOpen, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { type Book } from '@/lib/dominioPublico';
import { isFavorite, addFavorite, removeFavorite } from '@/lib/favorites';
import { fetchBookPdf, saveBook, isBookDownloaded } from '@/lib/bookStorage';
import { useState, useEffect } from 'react';
import { useToast } from '@/components/ui/use-toast';

interface BookCardProps {
  book: Book;
  onFavoriteChange?: () => void;
}

const BookCard = ({ book, onFavoriteChange }: BookCardProps) => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [fav, setFav] = useState(() => isFavorite(book.key));
  const [downloaded, setDownloaded] = useState(false);
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    isBookDownloaded(book.key).then(setDownloaded);
  }, [book.key]);

  const toggleFavorite = () => {
    if (fav) {
      removeFavorite(book.key);
    } else {
      addFavorite(book);
    }
    setFav(!fav);
    onFavoriteChange?.();
  };



  const handleDownload = async () => {
    setDownloading(true);
    try {
      console.log(book)
      const pdfData = await fetchBookPdf(book.downloadUrl);
      await saveBook({
        id: book.key,
        title: book.title,
        author: book.author_name.join(', '),
        pdfData,
        downloadedAt: Date.now(),
        sizeBytes: pdfData.byteLength,
      });
      setDownloaded(true);
      toast({ title: 'Livro baixado!', description: 'Disponível na sua biblioteca offline.' });
    } catch (err: any) {
      toast({
        title: 'Erro ao baixar',
        description: JSON.stringify(err) ,
        variant: 'destructive',
      });
    } finally {
      setDownloading(false);
    }
  };

  const handleRead = () => {
    navigate(`/ler/${encodeURIComponent(book.key)}`);
  };

  return (
    <article
      className="group relative flex flex-col overflow-hidden rounded-xl border bg-card shadow-soft transition-all duration-300 hover:shadow-card hover:-translate-y-0.5 animate-fade-in"
      aria-label={`Livro: ${book.title}`}
    >
      {/* Cover placeholder */}
      <div className="relative aspect-[2/3] w-full overflow-hidden bg-secondary">
        <div className="flex h-full w-full flex-col items-center justify-center p-4 text-center">
          <BookOpen className="mb-2 h-8 w-8 text-muted-foreground/40" />
          <span className="font-heading text-xs font-bold text-muted-foreground leading-tight line-clamp-3">
            {book.title}
          </span>
          <span className="mt-1 text-[10px] text-muted-foreground/60">
            {book.author_name[0]}
          </span>
        </div>

        {/* Favorite button */}
        <button
          onClick={toggleFavorite}
          className="absolute right-2 top-2 flex h-9 w-9 items-center justify-center rounded-full bg-background/80 backdrop-blur-sm shadow-soft transition-all hover:scale-110 focus:outline-none focus:ring-2 focus:ring-primary/50"
          aria-label={fav ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
        >
          <Heart
            className={`h-4 w-4 transition-colors ${
              fav ? 'fill-primary text-primary' : 'text-muted-foreground'
            }`}
          />
        </button>

        {/* Downloaded badge */}
        {downloaded && (
          <div className="absolute left-2 top-2 flex h-7 items-center gap-1 rounded-full bg-primary/90 px-2 text-[10px] font-semibold text-primary-foreground">
            <Download className="h-3 w-3" />
            Offline
          </div>
        )}
      </div>

      {/* Info */}
      <div className="flex flex-1 flex-col gap-1.5 p-3.5">
        <h3 className="font-heading text-sm font-bold text-foreground leading-snug line-clamp-2">
          {book.title}
        </h3>
        <p className="text-xs text-muted-foreground line-clamp-1">
          {book.author_name.join(', ')}
        </p>
        {book.year && (
          <p className="text-xs text-muted-foreground">{book.year}</p>
        )}
        <span className="mt-0.5 inline-flex w-fit rounded-full bg-secondary px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
          {book.category}
        </span>

        {/* Action buttons */}
        <div className="mt-auto flex flex-col gap-1.5 pt-2">
          {downloaded ? (
            <button
              onClick={handleRead}
              className="flex items-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary/50 justify-center"
              aria-label={`Ler ${book.title}`}
            >
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              Ler agora
            </button>
          ) : (
            <button
              onClick={handleDownload}
              disabled={downloading}
              className="flex items-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary/50 justify-center disabled:opacity-60"
              aria-label={`Baixar ${book.title}`}
            >
              {downloading ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
              ) : (
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              {downloading ? 'Baixando...' : 'Baixar'}
            </button>
          )}
        </div>
      </div>
    </article>
  );
};

export default BookCard;
