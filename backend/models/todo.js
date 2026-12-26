import mongoose from "mongoose";

const todoschema=new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    createdBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user",
        required:true
    }

},
{
    timestamps:true
})
const todo=mongoose.model("todo",todoschema)
export default todo;