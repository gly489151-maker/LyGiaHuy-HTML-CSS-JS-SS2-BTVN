// Tạo biến lưu trữ giá trị của người nhập

let name = prompt("Nhap ten sach").toLowerCase().trim();
let person = prompt("Nhap ten nguoi muon").toUpperCase().trim();
let status = prompt("Tinh trang sach (co san , da muon , khong co san)").toLowerCase().trim();
let libarary = prompt ("Co the thu vien khong ? (co , khong)")
let number = Number(prompt("So ngay muon"));

// check điều kiện nếu người dùng nhập lỗi 

if (status != "co san" && status != "da muon" && status != "khong co san"){
    console.log("Gia tri khong hop le");
}

if (libarary != "co" && libarary != "khong"){
    console.log("Gia tri khong hop le");
}

if (number <= 0 || isNaN(number)){
    console.log("Gia tri khong hop le");
}

// thực hiện yêu cầu đề bài 

if (status === "co san" && libarary === "co" ){
    console.log("Chúc mừng, bạn có thể mượn sách này");
}else if (status === "da muon" && number < 30){
    if (libarary === "co"){
        console.log("Sách đang được mượn, vui lòng đợi đến khi trả lại");
    }else {
        console.log( "Bạn không thể mượn sách nếu không có thẻ thư viện");
    }
}else if(status === "khong co san"){
    console.log( "Sách này hiện tại không có sẵn trong thư viện, bạn có thể đăng ký mượn sau");
}else {
    console.log("Thông tin không hợp lệ, vui lòng nhập lại");
}

