function displayNumber(number, callBack) {
    let count=1;
    setInterval(()=>{
    callBack(count);
    count++;
   },number)
}

function callBackFn(value) {
    console.log("so thu tu:",value);
    
}

displayNumber(1000, callBackFn);
