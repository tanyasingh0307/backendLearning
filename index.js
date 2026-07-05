// console.log("Tanya aur Backend");
require('dotenv').config()
const express = require('express');
const app = express()
const port = 4000

app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.get("/linkdin",(req,res)=>{
    res.send('Its ur linkdin')
})
app.get("/login",(req,res)=>{
    res.send('<h1> please login at tanya aur backend</h1>')
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})