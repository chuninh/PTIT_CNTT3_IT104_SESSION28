function task1(){
    return new Promise((resolve, reject) => {
        setTimeout(()=>{
            console.log("task1 dc thuc thi");
            resolve()
        },1000)
    })
}

function task2(){
    return new Promise((resolve, reject) => {
        setTimeout(()=>{
            console.log("task2 dc thuc thi");
            resolve()
        },500)
    })
}

function task3(){
    return new Promise((resolve, reject) => {
        setTimeout(()=>{
            console.log("task3 dc thuc thi");
            resolve()
        },500)
    })
}


function runAllTask() {
    task1()
        .then(() => task2())
        .then(() => task3())
        .then(() => {
            console.log("hoàn thành");
        })
        .catch(err => console.log("lỗi", err));
}

runAllTask();