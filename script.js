function clearScreen() {
    document.getElementById("result").value = "";
}

function deleteLast() {
    let value = document.getElementById("result").value;
    document.getElementById("result").value = value.substr(0, value.length - 1);
}

function insert(num) {
    document.getElementById("result").value += num;
}

function calculate() {
    try {
        let result = eval(document.getElementById("result").value);
        document.getElementById("result").value = result;
    } catch (e) {
        alert("Invalid expression");
    }
}