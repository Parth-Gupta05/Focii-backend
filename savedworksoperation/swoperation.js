const savedworkmodel=require("../Models/savedworks");

class savedworks{
    constructor(){
        console.log("savedworks");
    }

    createsw=async (name,url,userid,id,createdon,lastupdated)=>{
        try{
            const newsw=new savedworkmodel({
                name:name,
                url:url,
                userid:userid,
                id:id,
                createdon:createdon,
                lastupdated:lastupdated
            })
            return await newsw.save();
        }
        catch(error){
            console.log("savedworks::createsw",error);
        }
    }

    updatesw=async (id,name,url)=>{
        try{
            const result=await savedworkmodel.findOneAndUpdate({id:id},
                {
                    name:name,
                    url:url
                },
                {new:true},
            )
        }
        catch(error){
            console.log("savedworks::updatesw",error);
        }
    }

    deletesw=async (id)=>{
        try{
            return await savedworkmodel.findOneAndDelete({id:id},
                {new:true},
            );
        }
        catch(error){
            console.log("savedworks::deletesw",error);
        }
    }

    getsw=async (userid)=>{
        try{
            return await savedworkmodel.find({userid:userid});
        }
        catch(error){
            console.log("savedworks::getsw",error);
        }
    }
}

const swmodel=new savedworks();

module.exports=swmodel;