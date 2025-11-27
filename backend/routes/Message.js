import express from 'express'
import { CreateMessage, GetMessage } from '../controllers/Messages.js'
// import { getUser } from '../controllers/AuthControllers.js'

const MessageRoutes=express.Router()

MessageRoutes.post("/create-message",CreateMessage)
MessageRoutes.post('/get_messages', GetMessage)
// MessageRoutes.get('/getUser', getUser )

export default MessageRoutes