class Book {
  title: string;
  author: string;
  constructor(title: string, author: string) {
    this.title = title;
    this.author = author;
  }
}

class BookCollection {
  collection: Book[] = [];
  addBook(book: Book) {
    this.collection.push(book);
  }
  createIterator() {
    return new BookIterator(this);
  }
}

class BookIterator {
  private position: number = 0;
  bookCollection: BookCollection;
  constructor(collection: BookCollection) {
    this.bookCollection = collection;
  }
  next() {
    return this.bookCollection.collection[this.position++];
  }
  hasNext() {
    return this.bookCollection.collection.length > this.position;
  }
}

const collection = new BookCollection();

const book1 = new Book("title1", "author1");
const book2 = new Book("title2", "author2");
const book3 = new Book("title3", "author3");

collection.addBook(book1);
collection.addBook(book2);
collection.addBook(book3);

const iterator = collection.createIterator();
while (iterator.hasNext()) {
  const book = iterator.next();
  console.log(`"${book.title}" - ${book.author}`);
}
