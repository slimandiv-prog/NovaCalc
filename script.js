let display = document.getElementById("display");
let historyList = document.getElementById("historyList");
let historyEmpty = document.getElementById("historyEmpty");
let clearHistoryBtn = document.getElementById("clearHistory");
let themeBtn = document.getElementById("themeBtn");

let history = [];

function addValue(value) {

    if (display.value === "Error") {
        display.value = "";
    }

    display.value += value;

}

function clearDisplay() {

    display.value = "";

}

function deleteOne() {

    if (display.value === "Error") {
        display.value = "";
    } else {
        display.value = display.value.slice(0, -1);
    }

}

function isNumberText(text) {

    return text !== undefined && /^[0-9.]/.test(text);

}
function formatNumber(value) {

    if (!isFinite(value) || Math.abs(value) >= 1e15) {
        throw new Error("Out of range");
    }

    let text = value.toFixed(10).replace(/\.?0+$/, "");

    if (text === "-0") {
        text = "0";
    }

    return text;

}
function solveSimple(text) {

    let pieces = text.match(/[0-9.]+|[-+*/%]/g);

    if (pieces === null || pieces.join("") !== text) {
        throw new Error("Bad input");
    }
    let list = [];
    let i = 0;

    while (i < pieces.length) {

        let piece = pieces[i];
        let lastItem = list[list.length - 1];
        let lastIsOperator = list.length > 0 && typeof lastItem === "string";

        let isNegative = piece === "-" && (list.length === 0 || lastIsOperator);

        if (isNegative || isNumberText(piece)) {

            let value;

            if (isNegative) {
                i++;
                if (!isNumberText(pieces[i])) {
                    throw new Error("Number needed");
                }
                value = -Number(pieces[i]);
            } else {
                value = Number(piece);
            }

            if (isNaN(value)) {
                throw new Error("Bad number");
            }

            while (pieces[i + 1] === "%") {
                value = value / 100;
                i++;
            }

            list.push(value);

        } else {

            list.push(piece); 

        }

        i++;

    }

    if (list.length % 2 === 0) {
        throw new Error("Bad order");
    }

    for (let k = 0; k < list.length; k++) {
        let shouldBeNumber = k % 2 === 0;
        let isNumber = typeof list[k] === "number";
        if (shouldBeNumber !== isNumber) {
            throw new Error("Bad order");
        }
    }
    let afterMultiply = [list[0]];

    for (let a = 1; a < list.length; a += 2) {

        let operator = list[a];
        let right = list[a + 1];

        if (operator === "*" || operator === "/") {

            let left = afterMultiply.pop();

            if (operator === "*") {
                afterMultiply.push(left * right);
            } else {
                if (right === 0) {
                    throw new Error("Divide by zero");
                }
                afterMultiply.push(left / right);
            }

        } else {

            afterMultiply.push(operator);
            afterMultiply.push(right);

        }

    }
    let total = afterMultiply[0];

    for (let b = 1; b < afterMultiply.length; b += 2) {
        if (afterMultiply[b] === "+") {
            total = total + afterMultiply[b + 1];
        } else {
            total = total - afterMultiply[b + 1];
        }
    }

    return total;

}

function solve(text) {

    while (/\([^()]*\)/.test(text)) {

        text = text.replace(/\(([^()]*)\)/, function (match, inside, position, whole) {

            let before = whole[position - 1];
            let after = whole[position + match.length];

            if (before !== undefined && /[0-9.%)]/.test(before)) {
                throw new Error("Operator needed");
            }
            if (after !== undefined && /[0-9.(]/.test(after)) {
                throw new Error("Operator needed");
            }

            return formatNumber(solveSimple(inside));

        });

    }
    return solveSimple(text);

}

function calculate() {

    if (display.value === "" || display.value === "Error") {
        return;
    }

    let text = display.value.replace(/[-+*/]+$/, "");

    if (text === "") {
        return;
    }

    try {

        let result = formatNumber(solve(text));

        addHistory(text + " = " + result);
        display.value = result;

    }

    catch {

        display.value = "Error";

    }

}

function addHistory(item) {

    history.unshift(item); 
    if (history.length > 10) {
        history.pop();
    }

    showHistory();

}

function showHistory() {

    historyList.innerHTML = "";

    for (let i = 0; i < history.length; i++) {

        let li = document.createElement("li");
        li.textContent = history[i];

        li.onclick = function () {
            display.value = history[i].split(" = ")[1];
        };

        historyList.appendChild(li);

    }

    historyEmpty.hidden = history.length > 0;
    clearHistoryBtn.hidden = history.length === 0;

}

function clearHistory() {

    history = [];
    showHistory();

}

function changeTheme() {

    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {
        themeBtn.textContent = "🌙";
    } else {
        themeBtn.textContent = "☀️";
    }

}document.addEventListener("keydown", function (event) {

    if (event.ctrlKey || event.metaKey || event.altKey) {
        return;
    }

    let key = event.key;

    if (key.length === 1 && "0123456789+-*/().%".includes(key)) {

        event.preventDefault();
        addValue(key);

    }

    else if (key === "Enter" || key === "=") {

        event.preventDefault();
        calculate();

    }

    else if (key === "Backspace") {

        deleteOne();

    }

    else if (key === "Delete" || key === "Escape") {

        clearDisplay();

    }

});
