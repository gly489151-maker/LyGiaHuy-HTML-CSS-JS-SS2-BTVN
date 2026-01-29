let nameBook = prompt("Enter Name Book");
let statusBook = prompt("Enter status book (co san hay da muon)");
let numberBook = Number(prompt("Enter year"));

statusBook = statusBook.trim().toLowerCase();

let nowYear = new Date().getFullYear();
let soNam = nowYear - numberBook;


if (statusBook !== "co san" && statusBook !== "da muon") {
    console.log("ERROR: Status must be 'co san' or 'da muon'");
} 
else {
    if (statusBook === "co san" && soNam <= 5) {
        console.log("Sách này mới và có sẵn để mượn");
    } 
    else if (statusBook === "da muon" && soNam <= 10) {
        console.log("Sách này đã mượn nhưng khá mới, có thể mượn lại sau");
    } 
    else if (statusBook === "da muon" && soNam > 10) {
        console.log("Sách này đã mượn và khá cũ");
    } 
    else if (statusBook === "co san" && soNam > 5) {
        console.log("Sách này có sẵn nhưng đã lâu năm");
    }
}

