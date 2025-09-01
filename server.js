const express = require('express')
const dotenv = require('dotenv')
const routes = require('./routes/routes')
const bodyParser = require('body-parser')
const app = express()
app.use(express.json())
app.use(bodyParser.json())
app.use(bodyParser.urlencoded({extended:true}))
dotenv.config()

app.get('/',(req,res)=>{
    res.send(`this is just a testing route`)
})
app.use('/api',routes)

const port = process.env.PORt || '3000'
app.listen(port,()=>{
    console.log(`app is listening on port ${port}`)
})