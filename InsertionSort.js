function InsertionSort(arr){
const sortedarr =arr[0]
for(i=1;i<arr.length;i++){
    let numberToInsert = arr[i]
    let j=i-1
    while(j>=0 && arr[j]>numberToInsert){
        arr[j+1]=arr[j]
        j=j-1;
    }
    arr[j+1]=numberToInsert
    }
}
const arr =[1, 5, 3, 4, 2]
InsertionSort(arr)
console.log(arr)

//Big o=o(n*n)