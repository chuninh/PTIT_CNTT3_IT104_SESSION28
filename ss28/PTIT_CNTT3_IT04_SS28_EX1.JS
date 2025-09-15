function calculate(a,b,callBackFn){
    let result=a+b;
    callBackFn(result);

}

function callBackFn(print){
    console.log(`ket qua :${print}`);
    
}

calculate(4,5,callBackFn);