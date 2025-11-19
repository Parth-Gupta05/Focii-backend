const mongoose=require("mongoose")

const todoSchema=mongoose.Schema({
    // {
    //   id: "1",
    //   title: "Meeting Notes",
    //   content: "Discussed quarterly goals and KPIs for the next phase.",
    //   createdAt: "2025-05-01T10:15:00Z",
    //   UpdatedAt: "2025-05-01T12:00:00Z",
    //   sharable: true,
    //   sharedMailid: ["john@example.com", "teamlead@company.com"],
    // }
    userid:String,
    id:{
        type:String,
        required:true,
        unique:true,
        trim:true,
    },
    title:{
        type:String,
        required:true,
        trim:true,
        minlength:3
    },
    content:{
        type:String,
        required:true,
        trim:true,
        minlength:3,
    },
    status:{
        type:String,
        enum:['pending','completed'],
        default:'pending',
    },
    createdAt:{
        type:Date,
        // default:Date.now
    },
    updatedAt:{
        type:Date,
        // default:Date.now
    },
    sharable:Boolean,
    sharedMailId:{
        type:[String]
    }
})

const todomodel=mongoose.model("todo",todoSchema);

module.exports=todomodel;