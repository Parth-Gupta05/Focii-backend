const express = require("express");
const dotenv = require("dotenv");
const app = express();
const userrouter=require("./routes/user.router");
const todorouter=require("./routes/todo.router");
const swrouter=require("./routes/sw.router")
const cors = require('cors');
const jwt =require("jsonwebtoken");
const cookieParser = require("cookie-parser");
// const todooperation=require("./todooperation/todo");
dotenv.config();


const connect=require("./MongoDB/dbConnection");

// app.get("/", async (req, res) => {
//     console.log("get request");
//     // usermodel.find().then((result) => {res.send(result)}).catch((err) => {res.send(err)});
//     // await todooperation.createtodo("1","1","title","content","pending",new Date(),new Date()).then((result) => {res.send(result)}).catch((err) => {res.send(err)});
//     console.log("get request end");
//     // console.log(todooperation);
//     res.send(todooperation);
//     // res.send("hello");
// });

const corsOptions = {
    origin: process.env.FRONTEND_URL, // Allow specific origin
    methods: ['GET', 'POST'], // Allow specific methods
    credentials: true, 
    allowedHeaders: ['Content-Type', 'Authorization'], // Allow specific headers
  };
  
app.use(cors(corsOptions));
app.use(cookieParser());
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', 'http://localhost:5173');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
    res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    
    next();
  });
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use('/',userrouter)
app.use('/todo',todorouter)
app.use("/sw",swrouter)

app.get("/auth/check",(req,res)=>{
  const token=req.cookies.token
  
  if (!token) return res.json({loggedin:false})
  try {
      const verified=jwt.verify(token,process.env.SECRET_KEY)
      // console.log(verified)
      return res.json({loggedin:true,user:verified})
  } catch (error) {
      return res.json({loggedin:false})
  }
})

app.listen(process.env.PORT, () => {
    console.log("server listening on port ",process.env.PORT);
});