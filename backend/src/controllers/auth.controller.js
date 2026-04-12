import { generateToken } from "../lib/utils.js"
import User from "../modals/user.model.js"
import bcrypt from "bcryptjs"
import cloudinary from "../lib/cloudinary.js"

export const signup = async (req, res) => {
    const { fullName, email, password, profilePic } = req.body
    try {
        if (!fullName || !email || !password) return res.status(400).json({ message: "All fields are required" })
        if (password.length < 0) {
            return res.status(400).json({ message: "Password must be at least 6 character" })
        }
        const user = await User.findOne({ email })
        if (user) return res.status(400).json({ message: "Email already exists" })

        const salt = await bcrypt.genSalt(10)
        const hashedPass = await bcrypt.hash(password, salt)

        const newUser = new User({
            fullName: fullName,
            email: email,
            password: hashedPass,
            profilePic: profilePic
        })

        if (newUser) {
            // generte jwt token
            generateToken(newUser._id, res)
            await newUser.save()
            res.status(201).json({
                _id: newUser._id,
                profilePic,
                fullName,
                email,

            })
        } else {
            res.status(400).json({ message: "Invalid user data" })
        }

    } catch (error) {

        console.log("Error in signup controller", error.message)
        res.status(500).json({ message: "Internal server error" })
    }
}

export const login = async (req, res) => {
    const { email, password } = req.body
    try {
        const user = await User.findOne({ email })
        if (!user) return res.status(400).json({ message: "Invalid credentials" })
        if (!email || !password) return res.status(400).json({ message: "All fields are required" })
        const isPasswordCorrect = await bcrypt.compare(password, user.password)
        if (!isPasswordCorrect) return res.status(400).json({ message: "Invalid credentials" })
        generateToken(user._id, res)
        res.status(200).json({
            _id: user._id,
            fullName: user.fullName,
            email: user.email,
            profilePic: user.profilePic
        })

    } catch (error) {
        res.status(500).json({ message: "Internal server error" })
    }
}

export const logout = async (req, res) => {
    try {
        res.cookie("token", "", { maxAge: 0 })
        res.status(200).json({ message: "Logged out successfull" })
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "Internal server error" })
    }
}

export const updateProfile = async (req, res) => {
    try {
        const { profilePic } = req.body
        console.log("profilePic", profilePic)
        const userId = req.user._id
        if (!profilePic) {
            res.status(404).json({ message: "Profile pic is provided" })
        }
        const cloudinaryRes = await cloudinary.uploader.upload(profilePic)
        res.send(cloudinaryRes)
    } catch (error) {
        console.log("error in update profile controller", error.message)
        res.status(500).json({ message: "Internal server error" })

    }
}

export const checkAuth = (req, res) => {
    // this will send back the user to the client this is will give us the authenticated user
    try {
        res.status(200).json(req.user)
    } catch (error) {
        console.log("error in checkAuth controller", error.message)
        res.status(500).json({ message: "Internal server error" })
    }
}