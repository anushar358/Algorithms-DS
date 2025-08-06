function factorial(n){
    var n;
let result =n;
for (i=1;i<n;i++){
    result=result * (n-i);
}
return result;
}

console.log(factorial(5));
console.log(factorial(8));

//Big o=o(n)