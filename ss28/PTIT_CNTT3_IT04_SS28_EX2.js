function delayedCallBack(a,callBack){
    setTimeout(()=>{
        callBack();
        
    },a)
}

function callBackFn(){
    console.log("ninh");
    
}
delayedCallBack(2000,callBackFn);