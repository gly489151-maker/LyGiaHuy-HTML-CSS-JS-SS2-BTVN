let book = prompt("Name book");
let number = prompt("Number book in libarary");

if (number < 10) {
    console.log("The library has few books.");
}else if(10 < number && number< 20){
    console.log("The library has just the right number of books.");   
}else if (number > 20){
    console.log("The library has many books.");
}else{
    console.log("ERROR");   
}
