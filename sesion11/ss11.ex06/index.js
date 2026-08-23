let a = Number(prompt("Mời bạn nhập vào số a"));

let b = Number(prompt("Mời bạn nhập vào số b"));

let calculator = prompt("Mời bạn nhập vào phép tính (+, -, *, /)");

let result;

if (calculator === "+") {
    result = a + b;
} else if (calculator === "-") {
    result = a - b;
} else if (calculator === "*") {
    result = a * b;
} else if (calculator === "/") {
    result = a / b;
} else {
    result = "Phép tính không hợp lệ";
}

alert("Kết quả của phép tính trên: " + a + " " + calculator + " " + b + " = " + result);