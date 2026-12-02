const library = [
  { title: "To Kill a Mockingbird", author: "Harper Lee", availableCopies: 3 },
  { title: "1984", author: "George Orwell", availableCopies: 2 },
  { title: "Pride and Prejudice", author: "Jane Austen", availableCopies: 4 },
  {
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    availableCopies: 2,
  },
];

const loanQueue = [];

function addNewBook(bookObj) {
  library.push(bookObj);
}

function borrowBook(title) {
  const selectedBook = library.find((bookObj) => bookObj.title === title);

  if (selectedBook.availableCopies <= 0) {
    console.error("${title} has no available copies");
    return;
  }
  selectedBook.availableCopies;
  const newLoan = { book: selectedBook, status: "borrowed" };
  loanQueue.push(newLoan);
  return newLoan;
}
