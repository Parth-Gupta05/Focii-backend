const usermodel=require("../Models/usermodel")
const jwt=require("jsonwebtoken")
const bcrypt=require("bcrypt")

class useroperation {
    constructor(){
        console.log("user")
    }

    createuser=async (username,email,password,userid)=>{
        const hashpass=await bcrypt.hash(password,10)
        const existinguser=await usermodel.find({email:email})
        if (existinguser.length>0){
            console.log("length 0",existinguser)
            return false;//user exists
        }else{
            console.log(existinguser)
            try{
            const newuser=new usermodel({
                username:username,
                email:email,
                password:hashpass,
                userid:userid,
            })
            await newuser.save();
            return this.loginuser(email,password);
            }
            catch(err){
            console.log("useroperation::createuser",err);
            }
        }
    }

    loginuser=async (email,password)=>{
        const user=await usermodel.findOne({email:email})
        
        if(user){
            // console.log(user);
            // console.log(user.password);
            console.log("user found");
            if(await bcrypt.compare(password,user.password)){
                const token=jwt.sign({email:email,userid:user._id},process.env.SECRET_KEY)
                console.log(token)
                return token;
            }
            else{
                return false;
            }
        }
        else{
            console.log(user)
            // console.log("user not found");
            return false;
        }
    }

    deleteuser=async (email)=>{
        try{
            return await usermodel.findOneAndDelete({email:email});
        }
        catch(err){
            console.log("useroperation::deleteuser",err);
        }
    }
}

const userOperation=new useroperation();

module.exports=userOperation;