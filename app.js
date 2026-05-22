console.log('Welcome to the Node.js application!');
for(let num = 2; num <= 100; num++) {
    let isPrime = true;
    for(let divisor = 2; divisor <= Math.sqrt(num); divisor++) {
        if(num % divisor === 0) {
            isPrime = false;
            break;
        }
    }
    if(isPrime) {
        console.log(num);
    }  
}    