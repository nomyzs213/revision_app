import express from "express";
import {TestCreator} from "../test_creator.js";
const testRouter = express.Router();

testRouter.post("/api/start-test" ,(req, res) => {
    const questionsAmount =  req.body.questionsAmount;
    const timeLimit = req.body.timeLimit;
    const moduleName = req.body.moduleName;
    if(!questionsAmount || !timeLimit || !moduleName){
        res.redirect("/pages/errors/500.html");
    }
    if(req.session !== {} ){
        res.redirect("/pages/errors/401.html");
        return;
    }
    if(req.session.testData){
        req.session.testData = {}
    }
    const testCreator = new TestCreator(questionsAmount, moduleName)
    const unfilteredQuestions = testCreator.generate();
    const filteredQuestions = testCreator.filterCorrectAnswerTags();
    req.session.testData = {
        timeLimit:  timeLimit ? Date.now() + questionsAmount * 60 * 1000 : false,
        questions: unfilteredQuestions,
        questionsAmount:  questionsAmount
    }


    return res.status(200).json({questions: filteredQuestions, timeLimit: timeLimit});
});


testRouter.post("/api/calculate-results", (req, res) => {
    if(!req.session){
        res.redirect("/pages/errors/401.html");
        return;
    }

});