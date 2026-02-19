export interface Book {
  key: string; // unique id
  title: string;
  author_name: string[];
  category: string;
  year?: number;
  downloadUrl: string;
  description?: string;
}

const BASE_DOWNLOAD = 'https://www.gutenberg.org/files';

function makeBook(
  id: string,
  title: string,
  author: string,
  category: string,
  year?: number,
  description?: string
): Book {
  return {
    key: id,
    title,
    author_name: [author],
    category,
    year,
    downloadUrl: `${BASE_DOWNLOAD}/${id}/${id}-0.txt`,
    description,
  };
}

export const CATEGORIES = [
  'Clássicos',
  'Aventura',
  'Horror',
  'Romance',
  'Drama',
  'Destaques'
] as const;

export const CATALOG: Book[] = [
  makeBook('2554', 'Crime and Punishment', 'Fyodor Dostoevsky', 'Destaques', 1866),
  makeBook('1342', 'Pride and Prejudice', 'Jane Austen', 'Romance', 1813),
  makeBook('2701', 'Moby Dick', 'Herman Melville', 'Aventura', 1851),
  makeBook('1184', 'The Count of Monte Cristo', 'Alexandre Dumas', 'Destaques', 1844),
  makeBook('84', 'Frankenstein', 'Mary Shelley', 'Horror', 1818),
  makeBook('1661', 'The Adventures of Sherlock Holmes', 'Arthur Conan Doyle', 'Clássicos', 1892),
  makeBook('345', 'Dracula', 'Bram Stoker', 'Horror', 1897),
  makeBook('5200', 'The Metamorphosis', 'Franz Kafka', 'Destaques', 1915),
  makeBook('2600', 'War and Peace', 'Leo Tolstoy', 'Clássicos', 1869),
  makeBook('1727', 'The Odyssey', 'Homer', 'Clássicos'),
  makeBook('1728', 'The Iliad', 'Homer', 'Clássicos'),
  makeBook('98', 'A Tale of Two Cities', 'Charles Dickens', 'Drama', 1859),
  makeBook('2534', 'The Scarlet Letter', 'Nathaniel Hawthorne', 'Clássicos', 1850),
  makeBook('1260', 'Jane Eyre', 'Charlotte Brontë', 'Romance', 1847),
  makeBook('1399', 'Anna Karenina', 'Leo Tolstoy', 'Clássicos', 1877),
  makeBook('768', 'Wuthering Heights', 'Emily Brontë', 'Romance', 1847),
  makeBook('135', 'Les Misérables', 'Victor Hugo', 'Clássicos', 1862),
  makeBook('1257', 'The Three Musketeers', 'Alexandre Dumas', 'Aventura', 1844),
  makeBook('36', 'The War of the Worlds', 'H. G. Wells', 'Clássicos', 1898),
  makeBook('11', "Alice's Adventures in Wonderland", 'Lewis Carroll', 'Destaques', 1865),
  makeBook('74', 'The Adventures of Tom Sawyer', 'Mark Twain', 'Aventura', 1876),
  makeBook('76', 'The Adventures of Huckleberry Finn', 'Mark Twain', 'Aventura', 1884),
  makeBook('523', 'The Invisible Man', 'H. G. Wells', 'Horror', 1897),
  makeBook('103', 'Around the World in Eighty Days', 'Jules Verne', 'Aventura', 1873),
  makeBook('164', 'Twenty Thousand Leagues Under the Seas', 'Jules Verne', 'Aventura', 1870),

  makeBook('43', 'Dr. Jekyll and Mr. Hyde', 'Robert Louis Stevenson', 'Horror', 1886),
  makeBook('16', 'Peter Pan', 'J. M. Barrie', 'Aventura', 1911),
  makeBook('55', 'The Wonderful Wizard of Oz', 'L. Frank Baum', 'Fantasia', 1900),
  makeBook('1080', 'A Modest Proposal', 'Jonathan Swift', 'Clássicos', 1729),
  makeBook('205', 'Walden', 'Henry David Thoreau', 'Filosofia', 1854),
  makeBook('1497', 'The Republic', 'Plato', 'Filosofia'),
  makeBook('2680', 'Meditations', 'Marcus Aurelius', 'Filosofia'),
  makeBook('1400', 'Great Expectations', 'Charles Dickens', 'Drama', 1861),
  makeBook('730', 'Oliver Twist', 'Charles Dickens', 'Drama', 1839),
  makeBook('2814', 'Dubliners', 'James Joyce', 'Clássicos', 1914),
  makeBook('1952', 'The Yellow Wallpaper', 'Charlotte Perkins Gilman', 'Horror', 1892),
  makeBook('2097', 'The Sign of the Four', 'Arthur Conan Doyle', 'Mistério', 1890),
  makeBook('2852', 'The Hound of the Baskervilles', 'Arthur Conan Doyle', 'Mistério', 1902),
  makeBook('244', 'A Study in Scarlet', 'Arthur Conan Doyle', 'Mistério', 1887),
  makeBook('120', 'Treasure Island', 'Robert Louis Stevenson', 'Aventura', 1883),
  makeBook('2148', 'The Call of the Wild', 'Jack London', 'Aventura', 1903),
  makeBook('910', 'White Fang', 'Jack London', 'Aventura', 1906),
  makeBook('514', 'Little Women', 'Louisa May Alcott', 'Drama', 1868),
  makeBook('45', 'Anne of Green Gables', 'L. M. Montgomery', 'Drama', 1908),
  makeBook('27827', 'The Kama Sutra of Vatsyayana', 'Vatsyayana', 'Clássicos'),

  makeBook('46', 'A Christmas Carol', 'Charles Dickens', 'Drama', 1843),
  makeBook('766', 'David Copperfield', 'Charles Dickens', 'Drama', 1850),
  makeBook('3070', 'The Prince', 'Niccolò Machiavelli', 'Filosofia', 1532),
  makeBook('1998', 'Thus Spoke Zarathustra', 'Friedrich Nietzsche', 'Filosofia', 1883),
  makeBook('4363', 'Beyond Good and Evil', 'Friedrich Nietzsche', 'Filosofia', 1886),
  makeBook('3207', 'Leviathan', 'Thomas Hobbes', 'Filosofia', 1651),
  makeBook('28054', 'The Art of War', 'Sun Tzu', 'Filosofia'),
  makeBook('158', 'Emma', 'Jane Austen', 'Romance', 1815),
  makeBook('141', 'Sense and Sensibility', 'Jane Austen', 'Romance', 1811),
  makeBook('121', 'Northanger Abbey', 'Jane Austen', 'Romance', 1817),
  makeBook('946', 'Lady Susan', 'Jane Austen', 'Romance', 1871),
  makeBook('174', 'The Picture of Dorian Gray', 'Oscar Wilde', 'Clássicos', 1890),
  makeBook('902', 'The Happy Prince', 'Oscar Wilde', 'Fantasia', 1888),
  makeBook('35', 'The Time Machine', 'H. G. Wells', 'Ficção Científica', 1895),
  makeBook('159', 'The Island of Dr. Moreau', 'H. G. Wells', 'Ficção Científica', 1896),
  makeBook('42', 'The Strange Case of Dr. Jekyll and Mr. Hyde', 'Robert Louis Stevenson', 'Horror', 1886),
  makeBook('1934', 'The Jungle Book', 'Rudyard Kipling', 'Aventura', 1894),
  makeBook('74', 'The Adventures of Tom Sawyer', 'Mark Twain', 'Aventura', 1876),
  makeBook('61', 'The Prince and the Pauper', 'Mark Twain', 'Aventura', 1881),
  makeBook('10', 'The King James Bible', 'Various Authors', 'Religião', 1611),

  makeBook('16389', 'The Enchanted April', 'Elizabeth von Arnim', 'Romance', 1922),
  makeBook('829', 'Gulliver’s Travels', 'Jonathan Swift', 'Aventura', 1726),
  makeBook('5827', 'The Problems of Philosophy', 'Bertrand Russell', 'Filosofia', 1912),
  makeBook('22381', 'My Man Jeeves', 'P. G. Wodehouse', 'Comédia', 1919),
  makeBook('844', 'The Importance of Being Earnest', 'Oscar Wilde', 'Comédia', 1895),
  makeBook('600', 'Notes from the Underground', 'Fyodor Dostoevsky', 'Clássicos', 1864),
  makeBook('2800', 'The Souls of Black Folk', 'W. E. B. Du Bois', 'História', 1903),
  makeBook('3600', 'The Memoirs of Sherlock Holmes', 'Arthur Conan Doyle', 'Mistério', 1894),
  makeBook('3176', 'The Turn of the Screw', 'Henry James', 'Horror', 1898),
  makeBook('58585', 'The Secret Garden', 'Frances Hodgson Burnett', 'Drama', 1911),
  makeBook('11030', 'The Fall of the House of Usher', 'Edgar Allan Poe', 'Horror', 1839),
  makeBook('1065', 'The Raven', 'Edgar Allan Poe', 'Horror', 1845),
  makeBook('2147', 'The Moonstone', 'Wilkie Collins', 'Mistério', 1868),
  makeBook('3296', 'The Confessions of St. Augustine', 'Saint Augustine', 'Religião', 397),
  makeBook('26184', 'Heart of Darkness', 'Joseph Conrad', 'Clássicos', 1899),
  makeBook('408', 'The Souls of Black Folk', 'W. E. B. Du Bois', 'História', 1903),
  makeBook('5740', 'The Madman', 'Kahlil Gibran', 'Filosofia', 1918),
  makeBook('2397', 'The Awakening', 'Kate Chopin', 'Drama', 1899),
  makeBook('55', 'The Wonderful Wizard of Oz', 'L. Frank Baum', 'Fantasia', 1900),
  makeBook('1232', 'The Prince and the Pauper', 'Mark Twain', 'Aventura', 1881)
];


export function searchCatalog(query: string): Book[] {
  const q = query.toLowerCase().trim();
  if (!q) return CATALOG;
  return CATALOG.filter(
    (b) =>
      b.title.toLowerCase().includes(q) ||
      b.author_name.some((a) => a.toLowerCase().includes(q)) ||
      b.category.toLowerCase().includes(q) ||
      (b.description && b.description.toLowerCase().includes(q))
  );
}

export function getBooksByCategory(category: string): Book[] {
  return CATALOG.filter((b) => b.category === category);
}

export function getFeaturedBooks(): Book[] {
  // Return a curated selection for the home page

  return CATALOG.filter((b) => b.category === 'Destaques');
}
