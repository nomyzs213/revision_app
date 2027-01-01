import express from "express";
import {TestCreator} from "../test_creator.js";
const testRouter = express.Router();

testRouter.post("/api/start-test" ,(req, res) => {
    const questionsAmount =  req.body.questionsAmount;
    let timeLimit = req.body.timeLimit;
    const moduleName = req.body.moduleName;

    console.log(req.body);

    if(!questionsAmount || !timeLimit || !moduleName){
        if(!req.session) return res.status(400).json({});
    }
    // if(req.session !== {} ) return res.status(401).json({});

    if(req.session.testData) req.session.testData = {}

    const testCreator = new TestCreator(questionsAmount, moduleName)
    const unfilteredQuestions = testCreator.generate();
    const filteredQuestions = testCreator.filterCorrectAnswerTags();

    timeLimit = timeLimit !== 'false' ? Date.now() + (Number(timeLimit) * 60 * 1000) : false

    req.session.testData = {
        timeLimit:  timeLimit !== false ? Date.now() + (Number(timeLimit) * 60 * 1000) : false,
        questions: unfilteredQuestions,
        questionsAmount:  questionsAmount
    }

    return res.status(200).json({questions: filteredQuestions, timeLimit: timeLimit, questionsAmount: questionsAmount});
});


testRouter.post("/api/submit-test", (req, res) => {
    if(!req.session) return res.status(401).json({});

    // zapewninie ze ktos nie oszukuje - podmienia sobie czas

    if(!req.body.userAnswers || req.session.timeLimit !== req.body.timeLimit)  return res.redirect('/pages/errors/500.html');

    const accuracyToPass = 0.5;
    const questionsAmount =  req.session.questionsAmount;
    const validAnswers = req.session.questions;
    const userAnswers = req.body.userAnswers;
    let points = 0;

    for(let i = 0; i < validAnswers.length; i++){
        const validAnswer = validAnswers[i].answers.find(a => a.isCorrect === true);
        const userAnswer =  userAnswers[i].answers.find(a => a.isCorrect === true);

        if(validAnswer.number === userAnswer) points++;
    }

    // w sposob jak to front otrzymuje po linku mozna se strone wyniku oszukac\
    const userAccuracy = Math.round(points / questionsAmount);
    delete req.session.testData;
    return res.status(200).json({
        passed: userAccuracy > accuracyToPass,
        points: points,
        questionsAmount: questionsAmount
    });


});


export default testRouter;