const book = {

	bookArray: [
		{idKirja: 1, IdHyllypaikka: 101, Tila: "Lainassa", idTeos: 1},
		{idKirja: 2, IdHyllypaikka: 102, Tila: "Hyllyssa", idTeos: 5},
		{idKirja: 3, IdHyllypaikka: 103, Tila: "Kadonnut", idTeos: 78},
],

getAllBooks() {
        console.log(this.bookArray);
},

getOneBook(x) {
        console.log(this.bookArray[x]);
},

addBook(id_book, name, author, isbn) {
        this.bookArray.push({
        	id_book, name, author, isbn
		});
    	}
};
console.log("Kaikki kirjat:");
book.getAllBooks();

console.log("Yksi kirja:");
book.getOneBook(0);

console.log("Lisätään kirja:");
book.addBook(4, "Ensilanttini", "Roope Ankka", "100");

console.log("Kirjat lisäyksen jälkeen:");
book.getAllBooks();