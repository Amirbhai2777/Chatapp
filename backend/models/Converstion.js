import mongoose from "mongoose";

const ConverstionSchema = new mongoose.Schema({
    members: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        }
    ],
     messages: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Message",
            required: true
        }
    ]
},{
    timestamps:true
})

const ConverstionModal=mongoose.model("Converstion", ConverstionSchema)

export default ConverstionModal