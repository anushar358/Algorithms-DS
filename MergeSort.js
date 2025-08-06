function MergeSort (arr){
if(arr.length<2){
    return arr
}
const mid=Math.floor(arr.length/2);
const leftarr =arr.slice(0,mid)
const rightarr=arr.slice(mid)
return merge (MergeSort(leftarr),MergeSort(rightarr))

function merge(leftarr,rightarr){
    const sortedarr=[]
    while(leftarr.length & rightarr.length){
   if(leftarr[0]<rightarr[0]){
    sortedarr.push(leftarr.shift())
   }
   else{
    sortedarr.push(rightarr.shift())
   }
    }
    return [...sortedarr,...leftarr,...rightarr]
}
}
const arr=[-6,20,-2,4,8]
console.log(MergeSort(arr))

//big o =o(nlogn)