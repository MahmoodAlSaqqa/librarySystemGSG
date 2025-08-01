class LibraryItem {
  #title
  #author
  #isAvailable

  constructor(title, author) {
    this.#title = title
    this.#author = author
    this.#isAvailable = true
  }

  get title() {
    return this.#title
  }

  get author() {
    return this.#author
  }

  isItemAvailable() {
    return this.#isAvailable
  }

  checkOut() {
    if (this.#isAvailable) {
      this.#isAvailable = false
      return true
    }
    return false
  }

  returnItem() {
    this.#isAvailable = true
  }

  static isLibraryItem(obj) {
    return obj instanceof LibraryItem
  }
}

class Book extends LibraryItem {
  #genre

  constructor(title, author, genre) {
    super(title, author)
    this.#genre = genre
  }

  get genre() {
    return this.#genre
  }
}

const book1 = new Book("1984", "George Orwell", "Dystopian")
const book2 = new Book("Sapiens", "Yuval Noah Harari", "History")

console.log(book1.title)
console.log(book2.genre)
console.log(LibraryItem.isLibraryItem(book1))
