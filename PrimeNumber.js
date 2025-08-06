function PrimeNumber(n){
if (n<2){
    return false;
}
for(let i=2;i<Math.sqrt(n);i++){
    if(n%i===0){
        return false;
    }
}
return true;
}

console.log(PrimeNumber(4))

//Big o=o(sqrt(n))