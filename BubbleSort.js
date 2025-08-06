function BubbleSort(arr) {
    let swapped
    do {
        swapped = false;
        for (let i = 0; i < arr.length - 1; i++) {
            if (arr[i] > arr[i + 1]) {
                let n = arr[i]
                arr[i] = arr[i + 1]
                arr[i + 1] = n
                swapped = true
            }
        }
    } while (swapped)
}

const arr =[1, 5, 3, 4, 2]
BubbleSort(arr)
console.log(arr)

//Big o=o(n*n)