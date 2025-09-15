function processArray(arr, callBack) {
    for (let i = 0; i < arr.length; i++) {
        callBack(arr[i], i);
    }
}

function callBackFn(value, index) {
    setTimeout(() => {
        console.log("phan tu thu:", value);
    }, 1000);
}

processArray([1, 2, 3, 4, 5], callBackFn);
