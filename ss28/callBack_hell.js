/*
callBack la gi: nhieu ham long vao nhau va tac vu truoc doi tac vu sau hoan thanh .gay tinh trang code kho doc==roi
*/

function getDataFromAPI1(callBack){
    setTimeout(()=>{
        console.log("lay data tu api1 render du lieu ra  trinh duyet");
        callBack
    },2000)
}

function getDataFromAPI2(callBack){
    setTimeout(()=>{
        console.log("lay data tu api2 render du lieu ra  trinh duyet");
        callBack()
    },2000)
}

function getDataFromAPI3(callBack){
    setTimeout(()=>{
        console.log("lay data tu api3 render du lieu ra  trinh duyet");
        callBack()
    },2000)
}

function getDataFromAPI4(callBack){
    setTimeout(()=>{
        console.log("lay data tu api4 render du lieu ra  trinh duyet");
        console.log("hoaùn thanh");
        
    },2000)
}

function runAllTask(){
    getDataFromAPI1(()=>{
        getDataFromAPI2(()=>{
            getDataFromAPI3(()=>{
                getDataFromAPI4();
            })
        })
    })
}

runAllTask();