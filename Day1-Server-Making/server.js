const express = require("express");
const app = express();

app.get('/',(req,res)=>{
    res.send("This Is Default Page");
})

app.get('/about',(req,res)=>{
    res.send("This Is About Page");
})

app.listen(3000);