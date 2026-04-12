import jwt from "jsonwebtoken"
import User from "../modals/user.model.js"


export const protectRoute = async (req, res, next) => {
    // next funtion is calling the next thing
    try {
        const token = req.cookies.token
        console.log("token form auth middleware", token)
        if (!token) return res.status(401).json({ message: "Unauthorized - No token provided" })
        // now we have to decode the tokena and get the user id from it
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        if (!decoded) return res.status(401).json({ message: "Unauthorized - Invalid token" })
        const user = await User.findById(decoded.userId).select("-password")
        if (!user) return res.status(404).json({ message: "User not found" })

        req.user = user
        next()

    } catch (error) {
        console.log("Error in Protected middleware", error.message)
        res.status(500).json({ message: "Internal server error" })
    }
}