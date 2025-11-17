
function isPrime(n) {
    if (n <= 1) return false;
    if (n <= 3) return true;
    if (n % 2 === 0 || n % 3 === 0) return false;

    for (let i = 5; i * i <= n; i += 6) {
        if (n % i === 0 || n % (i + 2) === 0) return false;
    }
    return true;
}


export default function getNthPrime(n) {
    if (n === 1) return 1; 

    let count = 1; 
    let number = 1;

    while (count < n) {
        number++;
        if (isPrime(number)) {
            count++;
        }
    }

    return number;
}

