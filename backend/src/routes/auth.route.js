import express from "express"

const router = express.Router();

router.get("/signup", (req, res) => {
    console.log("ksdfjkds");
    res.send("Hello World");
});

router.get("/login", (req, res) => {
    res.send("login route");
});

router.get("/logout", (req, res) => {
    res.send("Logout route ");
});

export default router
