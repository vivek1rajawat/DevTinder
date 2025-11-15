const express = require('express')
const app = express();

app.use("/hello",(req,res)=>{
    res.send("hello world hello")
})

app.use("/test",(req,res)=>{
    res.send("hello world test")
})

app.listen(3000, ()=>{
    console.log("Server is running successfully")
})