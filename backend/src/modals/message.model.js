import mongoose from "mongoose"

const messageSchema = new mongoose.Schema({
    senderId: {
        // "type" basically tells the mongo db receiver/sender Id will be reference the user modal
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    receiverId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    text: {
        type: String,

    },
    image: {
        type: String
    }


}, { timestamps: true })

const Message = mongoose.model("Message", messageSchema)

export default Message

