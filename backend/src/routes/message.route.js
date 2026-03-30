import express from "express"


const router = express.Router();


router.get("/send", (req, res) => {
    res.send("message all route")
})


export default router