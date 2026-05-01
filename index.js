const http = require("http")

const server =http.createServer((req,res)=>{
    res.end("hello bhaiya")
})


server.listen(3000)
