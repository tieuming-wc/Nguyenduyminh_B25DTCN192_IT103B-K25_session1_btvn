// cach khai bao bien: var(dc ra doi tu trc nam 2005), let,const(tu 3025 den nay)
//cac kieu dat ten bien: camel case(username), snack case(user_name), pascal case(Usernm)
//1 tu khoa var
var username = " Nguyen Van A";

console.log("Gia tri cua user:", username);

// Tieu chi khai bao lai
var username = "le Van B";
console.log(" Gia tri cua usename sau khi bao lai: ",username);

// Tieu chi gan lai gia tri 
username = "Nguyen Van C";
console.log(" Gia tri cua usernam sau khi gan lai:" usernam);

//Pham Vi cua bien( global - toan cuc)

//co che hoising - co th su dung bien trc khi khai bao 
age = 10;
console.log("age:"   age);//su dungmmmmmm

var age = 20
    
//2.tu khoa let
let address = "Thanh xuan, HN";
console.log("Gia tri cua bien address = ", address);

//2.1khai bao lai(khong)
//let address = "ncnc"

//2.2 gán lại giá trị(có)
address = "Cầu Giấy, HN";
console.log("Giá trị của address sau khi gán lại là: ",address);

//2.3 phạm của biến(block)

//2.4. Cơ chế hoising( có - tuy nhiên biến ddc lưu trữ trong TDZ)
// console.log("email: ", email);
// let email = "nva@gmail.com";

//3.từ khóa const
const gender = "nam";

//3.1 Khai báo lại (khong)

//3.2 Gán lại giá trị (khong)

//3.3 Phạm vi của biến(block)

//3.4 cơ chế hoisting ( có - tương tự như let)

// các kiểu dữ liệu cơ bản trong jv
// number, string, boolean, null, unuderfined, NaN( Not a number)\
 
let firstNumber = 10;
let secondNumber = 20;

console.log(firstNumber + "+" + secondNumber + "=", firstNumber + secondNumber);
console.log(firstNumber + "-" + secondNumber + "=", firstNumber - secondNumber);
console.log(firstNumber + "*" + secondNumber + "=", firstNumber * secondNumber);
console.log(firstNumber + "/" + secondNumber + "=", firstNumber / secondNumber);
console.log(firstNumber + "%" + secondNumber + "=", firstNumber % secondNumber);

//2. Kiểu dữ liệu chuỗi
let positionName = "Giám đốc";
let departmentname = "Phòng marketing";

// output: vị trí : giám đốc - phòng ban: phòng marketing
console.log("vị trí: " + positionName + "-" + "phòng ban: " + departmentname);

// Template string:kí tự
console.log(`Vi trí: ${positionName} - phòng ban: ${departmentname.toLowerCase()}`);

//3. Kiểu dữ liệu boolean(true\false)

//4. Kiểu dữ liệu null(được sử dụng khi 1 biến được khai báo nhưng chưa xác định được giá trị của nó là gì nên gán là null)

//5. Kiểu dữ liệu underfined
let email
console.log("email: ", email);

//6. Kiểu dữ liệu NaN(Not a Number)
console.log("Result: ", 10 / "abc");

// Nhập dữ liệu( lấy dữ liệu từ người dùng)
// let phoneNumber = prompt("vui lòng nhập số điện thoại");

// xuất dữ liệu theo dạng hộp thoại
//alert("xin chào các bannj");

// lấy xác nhận từ người dùng
let isConfirm = confirm("bạn có chắc chắn muốn đăng xuất không?");

console.log("isconfirm: ",isConfirm);

// chuyển đổi dữ liệu tường minh
let thirdNumber = 20
// console.log("Kiểu dữ liệu: ",string(thirdNumber));
console.log("Kiểu dữ liệu: ",thirdNumber.toString);

//chuỗi đối từ chuỗi sang số
let numbeString = "1234"
console.log("kq sau khi chuyển đổi: " Number(numbeString)
);









    

