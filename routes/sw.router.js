const express=require("express");
const router=express.Router();
const swoperation=require("../savedworksoperation/swoperation");
const auth=require("../Middleware/authenticator");

router.post("/createsw",auth,async (req,res)=>{
    try{
        console.log("createsw");
        const {name,url,userid,id,createdon,lastupdated}=req.body;
        const result=await swoperation.createsw(name,url,userid,id,createdon,lastupdated);
        res.send(result);
    }
    catch(error){
        console.log("/createsw",error);
        res.status(500).send("internal server error");
    }   
})

router.post("/updatesw",auth,async (req,res)=>{
    try{
        const {id,name,url}=req.body;
        const result=await swoperation.updatesw(id,name,url);
        res.send(result);
    }
    catch(error){
        console.log("/updatesw",error);
        res.status(500).send("internal server error");
    }
})

router.post("deletesw",auth,async (req,res)=>{
    try{
        const {id}=req.body;
        const result=await swoperation.deletesw(id);
        res.send(result);
    }
    catch(error){
        console.log("/deletesw",error);
        res.status(500).send("internal server error");
    }
})

router.post("/getsw",auth,async (req,res)=>{
    try{
        const {userid}=req.body;
        const result=await swoperation.getsw(userid);
        res.send(result);
    }
    catch(error){
        console.log("/getsw",error);
        res.status(500).send("internal server error");
    }
})

module.exports=router;