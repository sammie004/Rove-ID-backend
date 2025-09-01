const db = require('../connections/connections');
const jwt = require('../jwt/jwt');
const bcrypt = require('bcrypt');
const bodyParser = require('body-parser');
const express = require('express');
const app = express();
app.use(express.json());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended:true}));


const SignUp = (req,res) =>{
    const {name,email,password,role,Matric_number,university_id} = req.body
    if(!name || !email || !password || !role || !university_id){
        return res.status(400).json({message:"All fields are required"})
    }
    const query = `select * from users where email = ?`
    db.query(query,[email],(error,results)=>{
        if(error){
            return res.status(500).json({message:"Database error",error:error})
        }
        if(results.length > 0){
            return res.status(400).json({message:"User already exists"})
        }
        const password_hashed = bcrypt.hashSync(password,10)
        const insertQuery = `insert into users (name,email,password,role,Matric_number,university_id) values (?,?,?,?,?,?)`
        db.query(insertQuery,[name,email,password_hashed,role,Matric_number,university_id],(error,results)=>{
            if(error){
                return res.status(500).json({message:"Database error",error:error})
            }
            return res.status(201).json({message:"User registered successfully"})
        })
    })
};
const Login = (req,res)=>{
    const {email,password} = req.body
    if(!email || !password){
        console.log(`these fields cant be left empty`)
    }
    const search_query = `select * from users where email =?`
    db.query(search_query,[email],(err,results)=>{
        if(err){
            console.log(`there was an error fetching user information`)
            return res.status(500).json({message:`internal server error`})
        }
        if(results.length === 0){
            console.log(`this user does not exist`)
            return res.status(404).json({message:`this user does not exist`})
        }else{
            const user = results[0]
            const isMatch = bcrypt.compareSync(password,user.password)
            if(!isMatch){
                console.log(`incorrect username or password`)
                return res.status(400).json({message:`incorrect email or password \n\n please try again`})
            }else{
                const token = jwt.generateToken(user)
                console.log(`welcome user${user.name} `)
                return res.status(200).json({message:`welcome!`,username:user.name,token:token})
            }
        }
    })
}
module.exports={
    SignUp,
    Login
}