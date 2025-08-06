function TowerOfHanoi(n,fromRod,toRod,usinRod){
if(n===1){
    console.log(`Move disk from ${fromRod} to ${toRod}`)
        return
}
        TowerOfHanoi(n-1,fromRod,usinRod,toRod)
        console.log(`Move disk ${n} from ${fromRod} to ${toRod}`)
        TowerOfHanoi(n-1,usinRod,toRod,fromRod)
}
TowerOfHanoi(3,'A','B','C')

//Big o=O(2*n)