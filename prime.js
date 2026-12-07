function isPrimeBruteForce(num) {
    if (num <= 1) return false;


    for (let i = 2; i < num; i++) {
        if (num % i === 0) {
            return false;
        }
    }

    return true;
}

console.log(isPrimeBruteForce(2));  // true
console.log(isPrimeBruteForce(17)); // true
console.log(isPrimeBruteForce(18)); // false
