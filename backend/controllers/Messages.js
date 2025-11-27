import ConverstionModal from "../models/Converstion.js";
import MessageModal from "../models/Message.js";

export const CreateMessage = async (req, res) => {
    try {
        const { senderId, receiverId, message } = req.body
        if (!senderId || !receiverId || !message) {
            return res.status(400).json({
                success: false,
                message: `${!senderId ? "Sender Id" : !receiverId ? "Receiver Id" : "Message"} is required.`,

            });
        }

        const newMessage = new MessageModal({
            userId: senderId,
            message
        })
        const savemessage = await newMessage.save()
        let converstion = await ConverstionModal.findOne({
            members: {
                $all: [senderId, receiverId],
                $size: 2
            }
        })

        if (converstion) {
            converstion = await ConverstionModal.findByIdAndUpdate(
                converstion._id,
                {
                    $push: {
                        messages: [savemessage._id]
                    }
                }, { new: true })

        } else {
            converstion = new ConverstionModal({
                members: [senderId, receiverId],
                messages: [savemessage._id]
            })
            await converstion.save()
        }
        return res.status(200).json({
            success: true,
            message: "Message sent successfully",
            data: {
                newMessage: savemessage,
                converstion: converstion,
            },
        })
    } catch (error) {
        console.log('error')
        res.status(500).json({
            success: false,
            message: "Internal server error"
        })
    }
}

export const GetMessage = async (req, res) => {
    try {
        const { senderId, receiverId } = req.body
        if (!senderId || !receiverId) {
            return res.status(400).json({
                success: false,
                message: `${!senderId ? "Sender Id" : !receiverId ? "Receiver Id" : "Message"} is required.`,

            });
        }
        const converstion = await ConverstionModal.findOne({
            members: {
                $all: [senderId, receiverId],
                $size: 2
            }
        }).populate("messages")



        if (!converstion) {
            const newConversation = await ConverstionModal.create({
                members: [senderId, receiverId],
                message: []

            })
            await newConversation.save()
            return res.status(200).json({
                success: true,
                message: "Conversation created successfully",
                data: newConversation
            });
        }

        res.status(200).json({
            success: true,
            message: "Messages retrieved successfully",
            data: converstion.messages,
        });

    } catch (error) {
        console.log('er', error)
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        })
    }
}