let nameBook = prompt ("Enter Name book");
let name = prompt("Enter Name");
let like = Number(prompt("Enter level of liking"));



if (like === 5 || like === 4){
    console.log("This is your favorite book, read it now!");
}else if( like === 3){
    console.log("This book is pretty good, you can borrow it.");
}else if (like === 2 || like === 1 ){
    console.log("You might consider borrowing this book again later.");
}else {
    console.log("ERROR");
}