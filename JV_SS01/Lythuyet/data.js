/*
kiểu dữ liệu
trong js chia thành 2 nhóm kiểu dữ liệu
Nhóm I: nguyên thủy ,đơn giản,primitive type, tham trị
1.number
2.string
3.boolean
4.null
5.undefined
6.NaN(not a number)
7.symbol
NhómII: phức tạp, reference type, tham chiếu
1.function
2.array
3.object
 */
//number
let quantity = 5;
let price=5000;
//kiểu dữ liệu string
let email ="hoa@gmail.com"
//kiểu dữ liệu boolean,true|false
let isLogin=true;
//undefiend: 1 biến khai báo không gán giá trị
let age;
// null:
// ví dụ người dùng nhập promt mà nhấn cancel giá trị sẽ là null
//NaN: không phải là số
let result="minh thu"/3;
console.log("result",result);
//cách kiểm tra dữ liệu typeof
//cách kiểm tra kiểu dữ liệu NaN(number.isNaN())