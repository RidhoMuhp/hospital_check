function factorial(n) {
    let hasil = 1;
    for (let i = 1; i <= n; i++) {
        hasil *= i;
    }
    return hasil;
}

// Contoh penggunaan
let N = 3;
console.log("Factorial =", factorial(N));
