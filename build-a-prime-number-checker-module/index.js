function isPrime(number){
    if(number <= 1){
        return false;
    }
    let divisibleCount = 0;
    for (let index = 2; index < 10; index++) {
        const divisible = number % index === 0;
        if(divisible && index != number){
            divisibleCount++;
        }
    }
    if(divisibleCount > 0){
        return false;
    }
    return true;
}

for (let index = 0; index < 10; index++) {
    console.log(`Is ${index} prime: ${isPrime(index)}`)
}

module.exports = {
    isPrime
}