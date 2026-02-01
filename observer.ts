class Library {
  observers: Observer[] = [];
  books: string[] = [];
  subscribe(observer: Observer) {
    this.observers.push(observer);
  }
  unsubscribe(observer: Observer) {
    const observerIndex = this.observers.indexOf(observer);
    if (observerIndex !== -1) {
      this.observers.splice(observerIndex, 1);
    }
  }
  notify() {
    for (const observer of this.observers) {
      observer.update(this);
    }
  }
  addBook(book: string) {
    this.books.push(book);
    this.notify();
  }
}

interface Observer {
  update(library: Library): void;
}

class EmailSubscriber implements Observer {
  email: string;
  constructor(email: string) {
    this.email = email;
  }
  update(library: Library): void {
    console.log(
      `Book ${library.books[library.books.length - 1]} added! Sended to email ${this.email}`
    );
  }
}

class SMSSubscriber implements Observer {
  phone: string;
  constructor(phone: string) {
    this.phone = phone;
  }
  update(library: Library): void {
    console.log(
      `Book ${library.books[library.books.length - 1]} added! Sended SMS ${this.phone}`
    );
  }
}

const library = new Library();

const emailSubscriber = new EmailSubscriber("user@example.com");
const smsSubscriber = new SMSSubscriber("+1234567890");

library.subscribe(emailSubscriber);
library.subscribe(smsSubscriber);

library.addBook("Book1");

library.unsubscribe(smsSubscriber);

library.addBook("Book2");
