const mongoose=require("mongoose");
const savedworkSchema=mongoose.Schema({
    name:{
        type:String,
        required:true,
    },
    url:{
        type:String,
        required:true,
    },
    userid:{
        type:String,
        required:true,
    },
    id:{
        type:String,
        required:true,
        unique:true,
    },
    createdon:{
        type:Date,
        default:Date.now,
    },
    lastupdated:{
        type:Date,
        default:Date.now,
    }
})

const savedworkmodel=mongoose.model("savedwork",savedworkSchema)

module.exports=savedworkmodel;