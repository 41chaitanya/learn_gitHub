const http = require("http")

const server =http.createServer((req,res)=>{
    res.end("hiii ")
})


server.listen(3000)