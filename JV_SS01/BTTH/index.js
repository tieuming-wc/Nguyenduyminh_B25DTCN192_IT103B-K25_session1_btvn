let bookName = prompt("Mời nhập tên sách").trim().toUpperCase()

let bookAuthor = prompt("Mời nhập tên tác giả").toUpperCase()

let yaer = prompt("Năm xuất bản")
let bookID = bookAuthor.slice(0, 3).trim() + yaer + "-" + Math.floor(Math.random() * 100 + 1)

let yaerNew = 2026 - yaer
let price = prompt("Giá tiền một cuốn sách")
let quantity = prompt("Số sách trong kho")

let sum = price * quantity
let shelf = Math.floor(Math.random()*10 +1)

console.log(`
--- PHIẾU NHẬP KHO ---
Mã sách : ${bookID}
Tên sách : ${bookName}
Tác giả : ${bookAuthor}
Năm xuất bản : ${yaer}
Tuổi sách : ${yaerNew}
Tổng giá trị : ${sum}
Ngăn kệ gợi ý : ${shelf}
    `)
