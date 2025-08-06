function CartesianProduct(arrA,arrB){
    const CartesianArr=[]
    for(let i=0;i<arrA.length;i++){
    for(let j=0;j<arrB.length;j++){
        CartesianArr.push([arrA[i],arrB[j]])
    }
    }
    return CartesianArr;
}

const arrA=[1,2]
const arrB=[3,4,5]

console.log(CartesianProduct(arrA,arrB))

//big o=o(mn)