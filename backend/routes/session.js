import express from "express";
const sessionRouter = express.Router();

sessionRouter.get("/api/logged-in", (req , res) => {
    if(req.session && req.session.user) {
        return res.status(201).json({loggedIn: true});
    }
    return res.status(201).json({loggedIn: false});
});

sessionRouter.get("/api/logout" , (req, res) => {
    if(!req.session || !req.session.user) return res.status(401);

    req.session.destroy((err) =>{
        if(err){
            console.log(err.message);
            return res.status(500).json({message: err.message, status: 500});
        }
        res.clearCookie("connect.sid", {sameSite: 'lax' , secure: false, httpOnly: true, maxAge: 1000 * 60 * 60 * 24 * 30});
    });
});

export default sessionRouter;