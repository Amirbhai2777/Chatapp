import UserModel from "../models/Auth.js"
import bcryptjs from 'bcryptjs'
import jwt from 'jsonwebtoken'


export const Register = async (req, res) => {
  try {
    const { name, email, password } = req.body
    if (!name || !email || !password || !req.file) {
      return res.status(400).json({
        success: false, message: `${!name ? "Name" : !email ? "Email" : !password ? "Password" : !req.file ? 'Profile is required' : ""} is Required`
      })
    }
    console.log('req.file', req.file)

    const existingUser = await UserModel.findOne({ email })
    if (existingUser) {
      return res.status(400).json({ success: false, message: "User already exists" })
    }
    const baseUrl = `${req.protocol}://${req.get('host')}`;

    const imagePath = `${baseUrl}/images/${req.file.filename}`;
    const hashedPassword = await bcryptjs.hash(password, 10)
    const newUser = new UserModel({
      name,
      email,
      password: hashedPassword,
      profile: imagePath
    })
    await newUser.save()
    res.status(200).json({ success: true, message: "User registered successfully", user: newUser })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

export const Login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check if fields are present
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: `${!email ? "Email" : "Password"} is Required`
      })

    }

    const existUser = await UserModel.findOne({ email })
    if (!existUser) {
      return res.status(400).json({ success: false, message: "User not exist" })
    }

    const isMatch = await bcryptjs.compare(password, existUser.password)
    if (!isMatch) {
      return res.status(400).json({ success: false, message: "Invalid Password" })
    }


    // For now, just show the email and password (no DB check yet)
    return res.status(200).json({
      success: true,
      user: existUser,
      message: "User Login Successfully"

    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message,
    });
  }
};


export const GetUser = async (req, res) => {
  try {
    const users = await UserModel.find()
    if (!users) {
      return res.status(400).json({ success: false, message: "User Not Found" })
    }
    return res.status(200).json({ success: true, users, message: "User Found Successfully" })

  } catch (error) {
    console.log('error', error)
    res.status(500).json({ success: false, message: "Internal Server Error" })
  }
}

