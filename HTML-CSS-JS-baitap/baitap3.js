let book = prompt ("Enter Name Book");
let bookGenre = prompt("Enter book genre");
let status = prompt("Enter status book");

let genre = bookGenre.trim().toLowerCase();
let statusBook = status.trim().toLowerCase();

console.log("Name book:"+ " " + book);
console.log("Book genre" + " " + bookGenre);



if (genre === "khoa học" || genre === "lịch sử" ){
    if(statusBook == "có sẵn"){
        console.log("Status: This book is available in the library.");
    }else {
        console.log("Status: The book has been borrowed.");
        
    }
}else if (genre === "văn học" || genre === "truyện"){
    console.log("Status: This book can be read for entertainment.");
}else {
    console.log("invalid book");
}

