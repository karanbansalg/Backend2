const express = require("express");

const app = express() // server instance create karna 

app.get('/', (req,res) => {
    res.send("S.A.N.D")
})

app.get('/about', (req,res)=>{
    res.send('this is about page')
})

app.listen(3000) // server start karta hai