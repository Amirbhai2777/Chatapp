import mongoose  from "mongoose";

const messageSchema=new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    message:{
        type:String,
        required:true
    }
},{
    timestamps:true
})

const MessageModal=mongoose.model("Message",messageSchema)

export default MessageModal