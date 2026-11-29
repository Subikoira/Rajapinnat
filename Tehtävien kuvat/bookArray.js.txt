const bookArray = [
	{idKirja: 1, IdHyllypaikka: 101, Tila: "Lainassa", idTeos: 1},
	{idKirja: 2, IdHyllypaikka: 102, Tila: "Hyllyssa", idTeos: 5},
	{idKirja: 3, IdHyllypaikka: 103, Tila: "Kadonnut", idTeos: 78},
];
console.log("Tietotyyppi:", typeof bookArray);

console.log("Koko taulukko:");
console.log(bookArray);

console.log("Ensimmäinen rivi:");
console.log(bookArray[0]);

console.log("Ensimmäisen kirjan nimi:");
console.log(bookArray[0].idTeos);

console.log("Rivien määrä:");
console.log(bookArray.length);

console.log("Kaikki kirjat:");
bookArray.forEach(book => {
    console.log(book.idTeos);
});