"use strict";
function getLastSymbol(x) {
    if (typeof x === 'number') {
        return Math.abs(x % 10);
    }
    else if (typeof x === 'string') {
        return x.trim().at(-1).toString();
    }
    throw new Error("Невірний тип даних");
}
let a = 10543;
let b = '10543';
document.write("Остання цифра 10543: " + getLastSymbol(a) + "<br>");
document.write("Останній символ '10543': " + getLastSymbol(b));
