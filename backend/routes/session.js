import express from "express";
const sessionRouter = express.Router();

sessionRouter.get("/api/logged-in", (req , res) => {
    if(req.session && req.session.user) {
        return res.status(201).json({loggedIn: true});
    }
    return res.status(201).json({loggedIn: false});
});

export default sessionRouter;