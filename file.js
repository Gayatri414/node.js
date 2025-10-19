const fs=require("fs");
//sync
//fs.writeFileSync('./test.text','Hey There sync',)
fs.writeFile("./test.txt","hello world Async",(err)=>{})