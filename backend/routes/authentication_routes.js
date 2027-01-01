import express from "express";

const authenticationRouter = express.Router();


authenticationRouter.post("/api/register" , async(req, res) => {
    if(req.session) return res.status(401).json({});
    if(!req.body.password || !req.body.email) return res.status(400).json({});

    try{
        const response = await fetch(`${process.env.GO_URL}/register`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                password: req.body.password,
                email: req.body.email
            })
        });

        if(response.status === 401) return res.redirect("/pages/errors/401.html");
        if(response.status === 500) return res.redirect("/pages/errors/500.html");

        if(response.ok) return res.redirect("/pages/confirm_register");
    }
    catch{
        return res.redirect("/pages/errors/500.html");
    }
});

authenticationRouter.post("/api/register/verify" , async(req, res) => {
    if(!req.session) return res.status(401).json({});
    if(!req.body.email || !req.body.code || !req.body.actionType !== "REGISTER" ) return res.status(401).json({});

    try{
        const response = await fetch(`${process.env.GO_URL}/register/verify`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email: req.body.email,
                code: req.body.code,
                actionType: req.body.actionType
            })
        });

        if(!response.ok){
            const status = response.status;
            const err  = await response.json();
            return res.status(status).json({...err});
        }

        const data = await response.json();
        req.session.token = data.token;
        return res.status(200).json({success: true});
    }
    catch{
        return res.status(500).json({});
    }

});

authenticationRouter.post("/api/register/verify/resend" , async (req, res) => {
    if(!req.session) return res.status(401).json({});
    if(!req.body.email) return res.status(400).json({});

    try{
        const response = await fetch(`${process.env.GO_URL}/register/verify/resend` , {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email: req.body.email
            })
        });

        if(!response.ok){
            const status = response.status;
            const err = await response.json;
            return res.status(status).json({...err});
        }
    }
    catch{
        return res.status(500).json({message: "błąd serwera!"})
    }

    return res.status(200);
});

authenticationRouter.post("/api/login" , async(req , res) => {
    if(!req.session) return res.status(401).json({});
    if(!req.body.email || !req.body.password) return res.status(400).json({});

    try{
        const response = await fetch(`${process.env.GO_URL}/login` , {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email: req.body.email,
                password: req.body.password
            })
        });

        if(!response.ok){
            const status = response.status;
            const err = await response.json;
            if(err?.message.includes("perm banned")) return res.status(401).json({permBanned: true});
            return res.status(status).json({...err});
        }
    }
    catch{
        return res.status(500).json({message: "błąd serwera!"})
    }

    return res.status(200);
});


authenticationRouter.get("/api/logout" , async (req, res) => {
    if(!req.session) return res.status(401).json({});

    req.session.destroy((err) =>{
        if(err){
            console.log(err.message);
            return res.status(500).json({message: err.message, status: 500});
        }
        res.clearCookie("connect.sid", {sameSite: 'lax' , secure: false, httpOnly: true, maxAge: 1000 * 60 * 60 * 24 * 30});
    });

    try {
        const response = await fetch(`${process.env.GO_URL}/login`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json"
            }
        });

        if(!response.ok){
            const status = response.status;
            const err = await response.json();
            return res.status(status).json({...err});
        }

    }
    catch{
        return res.status(500).json({message: "błąd serwera!"})
    }

    return res.status(200);
});

