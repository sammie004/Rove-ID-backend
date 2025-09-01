const mysql = require('mysql');
const dotenv = require(`dotenv`)
dotenv.config()

const db = mysql.createConnection({
    host:process.env.DB_HOST || 'localhost',
    user:process.env.DB_USER || 'root',
    password:process.env.DB_PASSWORD || '',
    database:process.env.DB_NAME || 'rove'
})
db.connect((error)=>{
    if(error){
        console.log(error)
    }else{
        console.log(`mysql connected`)
    }
})

module.exports = db