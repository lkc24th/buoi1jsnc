// 1 lấy ptu cụ theer hoặc lấy nguyên drum
let nutW = document.querySelector(".w");
let nutA = document.querySelector(".a");
let nutS = document.querySelector(".s");
let nutD = document.querySelector(".d");
let nutJ = document.querySelector(".j");
let nutK = document.querySelector(".k");
let nutL = document.querySelector(".l");

// 2 hàm thực hiện
function phatNhac(phim) {
    switch (phim) {
        case "w":
            let tom1 = new Audio("sounds/tom-1.mp3");
            tom1.play();
            break;
        case "a":
            let tom2 = new Audio("sounds/tom-2.mp3");
            tom2.play();
            break;
        case "s":
            let tom3 = new Audio("sounds/tom-3.mp3");
            tom3.play();
            break;
        case "d":
            let tom4 = new Audio("sounds/tom-4.mp3");
            tom4.play();
            break;
        case "j":
            let snare = new Audio("sounds/snare.mp3");
            snare.play();
            break;
        case "k":
            let crash = new Audio("sounds/crash.mp3");
            crash.play();
            break;
        case "l":
            let kick = new Audio("sounds/kick-bass.mp3");
            kick.play();
            break;
    }
}

function xuLiW(){
    phatNhac("w");
}
function xuLiA(){
    phatNhac("a");
}
function xuLiS(){
    phatNhac("s");
}
function xuLiD(){
    phatNhac("d");
}
function xuLiJ(){
    phatNhac("j");
}
function xuLiK(){
    phatNhac("k");
}
function xuLiL(){
    phatNhac("l");
}

//3 Gán trực tiếp skien cho từng nút
nutW.addEventListener("click", xuLiW);
nutA.addEventListener("click", xuLiA);
nutS.addEventListener("click", xuLiS);
nutD.addEventListener("click", xuLiD);
nutJ.addEventListener("click", xuLiJ);
nutK.addEventListener("click", xuLiK);
nutL.addEventListener("click", xuLiL);

// 4. XỬ LÝ SỰ KIỆN NHẤN PHÍM BÀN PHÍM (Giống hệt cấu trúc trong ảnh)
function nhanPhim(event) {
    // Truyền giá trị phím vào hàm phatNhac
    phatNhac(event.key);
}

// Truyền tên hàm vào sự kiện keydown của cả tài liệu, keypress sẽ lâu hơn, lỗi thười nên dùng keydown
document.addEventListener("keydown", nhanPhim);