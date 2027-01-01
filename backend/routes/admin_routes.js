import express from "express";

const adminActions = express.Router();


adminActions.put("/api/permban-user", (req, res) => {
    if(!req.session) return res.status(401).json({});
    if(!req.body.id) return res.status(401).json({message: "prosze podać id użytkownika poprawnie!"});


});


adminActions.post("/api/admin-list" ,async(req, res) => {
    if(!req.session) return res.status(401).json({});

    try{
        const response = await fetch(`${process.env.GO_URL}/searchUsers` , {
            method: "GET",
            headers: {
                "Authorization": req.session.token
            }
        });
        if(!response.ok){
            const status = response.status;
            const err = await response.json();
            return res.status(status).json({...err});
        }
        const data = await response.json();
        return res.status(200).json({...data});
    }
    catch{
        res.status(500).json({});
    }
})

adminActions.post("/api/permban-user" , async(req , res) => {
    if(!req.session) return res.status(401).json({});
    if(!req.body.id) return res.status(400).json({});
    try{
        const response = await fetch(`${process.env.GO_URL}/ban`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "Authorization": req.session.token
            },
            body: JSON.stringify({id: req.body.id})
        });

        if(!response.ok){
            const status = response.status;
            const err = await response.json();
            return res.status(status).json({...err});
        }

        res.status(200).json({});
    }
    catch{
        res.status(500).json({});
    }
});

adminActions.post("/api/delete-user" , async (req, res) => {
    if(!req.session) return res.status(401).json({});
    if(!req.body.id) return res.status(400).json({});

    try{
        const response = await fetch(`${process.env.GO_URL}/deleteuser`, {
            method: "DELETE",
            headers: {
                "Authorization": req.session.token,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({id: req.body.id})
        });

        if(!response.ok){
            const status = response.status;
            const err = await response.json();
            return res.status(status).json({...err});
        }
        res.status(200).json({});
    }
    catch{
        res.status(500).json({});
    }
});

adminActions.post("/api/revoke-ban" , async(req , res) => {
    if(!req.session) return res.status(401).json({});
    if(!req.body.id) return res.status(400).json({});

    try{
        const response = await fetch(`${process.env.GO_URL}/revokeban` ,{
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "Authorization": req.session.token
            },
            body: JSON.stringify({id: req.body.id})
        });

        if(!response.ok){
            const status = response.status;
            const err = await response.json();
            return res.status(status).json({...err});
        }
    }
    catch{
        res.status(500).json({});
    }
})