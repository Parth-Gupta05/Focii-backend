const express=require("express")
const router=express.Router();
const todooperation=require("../todooperation/todo");
const auth=require("../Middleware/authenticator");

router.post("/createtodo",auth,async (req,res)=>{
    try{
        const {userid,id,title,content,status,createdon,lastupdated}=req.body;
        const result=await todooperation.createtodo(userid,id,title,content,status);
        res.send(result);
    }
    catch(error){
        console.log("/createtodo",error);
        res.status(500).send("internal server error");
    }
})

router.post("/updatetodo",auth,async (req,res)=>{
    try{
        const {id,title,content,status,lastupdated}=req.body;
        const result=await todooperation.updatetodo(id,title,content,status,lastupdated);
        console.log(result)
        res.status(200).send(result);
    }
    catch(error){
        console.log("/updatetodo",error);
        res.status(500).send("internal server error");
    }
})

router.post("/deletetodo",auth,async (req,res)=>{
    try{
        const {id}=req.body;
        console.log(id);
        const result=await todooperation.deletetodo(id);
        res.send(result);
    }
    catch(error){
        console.log("/deletetodo",error);
        res.status(500).send("internal server error");
    }
})

router.post("/gettodo",auth,async (req,res)=>{
    try{
        const user=req.user;
        // console.log(user)
        const result=await todooperation.gettodo(user.userid);
        console.log(result)
        res.send(result);
    }
    catch(error){
        console.log("/gettodo",error);
        res.status(500).send("internal server error");
    }
})

module.exports=router;