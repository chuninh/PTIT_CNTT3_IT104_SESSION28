/*
callback là hàm đc truyền làm đối số của hàm khác 
*/

function askForPhoneNumber(callback){
    let sdt;
    console.log("chu ninh");
    setTimeout(()=>{
        console.log("so dt ninh la:");
        sdt="0332370888"
        callback(sdt)
    },3000);
}

function processPhoneNumber(result){
    console.log(`goi cho ninh:${result}`);
    
}
askForPhoneNumber(processPhoneNumber);