let book = prompt("Name book");
let name = prompt("Name Author");
let year = prompt ("Year book");

console.log("Name book:" + " "+ book);
console.log("Name Author:" + " " + name );


if (year == 2026){
    console.log("This is new boook");
}else if (2021<year<2026){
    console.log("The book is quite new");
}else { 
    console.log("This is old book");
}
