const express = require('express')
require('dotenv').config()

const app  = express()
const PORT = process.env.PORT || 3000


app.get('/',(req,res)=>{
    res.send('Hello World!')
})

app.get('/twitter',(req,res)=>{
    res.send('This is twitter')
})
app.get('/login',(req,res)=>{
    res.send('<h1>This is login page</h1>')
})

app.get('/youtube',(req,res)=>{
    res.send('This is youtube') 
})

app.listen(PORT,()=>{
    console.log(`Example app listening on port ${PORT}`)
})