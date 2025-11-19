
const todomodel=require("../Models/todomodel");

class todo {
    constructor() {
        console.log("todo")
    }

    createtodo=async (userid,id,title,content,status,createdAt,updatedAt)=>{
        try {
            const newtodo=new todomodel({
                userid:userid,
                id:id,
                title:title,
                content:content,
                status:status,
                createdAt:createdAt,
                updatedAt:updatedAt
            })
            return await newtodo.save();
        } catch (error) {
            console.log("todo::createtodo",error);
        }
    }

    updatetodo=async (id,title,content,status,updatedAt)=>{
        try {
            return await todomodel.findOneAndUpdate({id:id},{
                title:title,
                content:content,
                status:status,
                updatedAt:updatedAt
            },
            { new: true }
        )
        } catch (error) {
            console.log("todo::updatetodo",error);
        }
    }

    deletetodo=async (id)=>{
        try {
            return await todomodel.findOneAndDelete({id:id},
            { new: true },
            );
        } catch (error) {
            console.log("todo::deletetodo",error);
        }
    }

    gettodo=async (id)=>{
        try {
            return await todomodel.find({userid:id});//return array of objects
        } catch (error) {
            console.log("todo::gettodo",error);
        }
    }
}

const todooperation=new todo();

module.exports=todooperation;