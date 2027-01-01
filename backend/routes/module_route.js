import express from "express";
import {htmlLessons} from "../lesson_data/html_lessons.js";
import {cssLessons} from "../lesson_data/css_lessons.js";
import {jsLessons} from "../lesson_data/js_lessons.js";

const moduleRouter = express.Router();

moduleRouter.post("/api/get-module" , (req, res) => {
    // if(!req.session) return res.status(401).json({});
    if(!req.body.name) return res.status(400).json({});

    const name = req.body.name;

    if(name === "html"){
        return res.status(200).json({moduleData: htmlLessons, accessKeys:Object.keys(htmlLessons), maxLesson: Object.keys(htmlLessons).length});
    }
    else if(name === "css"){
        return res.status(200).json({moduleData: cssLessons , accessKeys:Object.keys(cssLessons) , maxLesson: Object.keys(cssLessons).length});
    }
    else if(name ==="js"){
        return res.status(200).json({moduleData: jsLessons , accessKeys:Object.keys(jsLessons), maxLesson: Object.keys(jsLessons).length});
    }


});

export default moduleRouter;
