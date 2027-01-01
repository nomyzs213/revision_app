import {useEffect, useState} from "react";

export function useTestData(isLoadingLoginStatus ,isLoadingRedirect, setTestData , setLoadingData){
    // timeLimit w unixie Date.now() + minuty na ms
    const [timeLimit, setTimeLimit] = useState(null);
    const [questionsAmount, setQuestionsAmount] = useState(null);
    const [moduleName , setModuleName] = useState(null);

    useEffect(() => {
        if(isLoadingRedirect || isLoadingLoginStatus || !setTestData || !setLoadingData) return;

        const params = new URLSearchParams(window.location.search);

        if(params.size !== 3){
            window.location.replace("/pages/errors/401.html");
                return;
            }
            const rawTimeLimit = params.get("timeLimit");
            const rawModuleName = params.get("moduleName");
            const rawQuestionAmount = Number(params.get("questionsAmount"));

            setModuleName(rawModuleName);
            setTimeLimit(rawTimeLimit);
            setQuestionsAmount(rawQuestionAmount);

            let cancelled = false;
            const load = async () => {
                try{
                    const response = await fetch("/api/start-test", {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify({
                            timeLimit: rawTimeLimit,
                            moduleName: rawModuleName,
                            questionsAmount: rawQuestionAmount
                        })
                    });
                    if(!response.ok){
                        window.location.replace("/pages/errors/500.html");
                        return;
                    }
                    if(cancelled){
                        return;
                    }
                    const data = await response.json();
                    console.log("RAW DATA:", data);
                    console.log("IS ARRAY:", Array.isArray(data?.questions), data?.questions?.length);
                    console.log("useTestData: \n", data.questions);
                    console.log("AFTER SET:", typeof setTestData, data.questions.length)

                    setTestData(data.questions);
                    setTimeLimit(data.timeLimit);
                    setQuestionsAmount(data.questionsAmount);
                    setLoadingData(false);
                }
                catch (err){
                    window.location.replace("/pages/errors/500.html");
                }
        }
        void load();
            return () => {
                cancelled = true;
            }

    }, [isLoadingLoginStatus, isLoadingRedirect, setTestData, setLoadingData]);
    return [timeLimit, questionsAmount, moduleName];
}

export function useSubmit(submit, userAnswers, timeLimit){

    useEffect(() => {
        if(!submit || !userAnswers) return;

        let cancelled = false;
        const submitAnswers = async () => {
            const response = await fetch("/api/submit-test", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({testData: userAnswers, timeLimit: timeLimit})
            });

            if(!response.ok || cancelled){
                window.location.replace("/pages/errors/500.html");
            }

            const {passed, points, questionsAmount} = await response.json();
            if(!passed || !points || !questionsAmount){
                window.location.replace("/pages/errors/500.html");
                return;
            }
            const params = new URLSearchParams({
                passed: passed,
                points: points,
                questionsAmount: questionsAmount
            });
            window.location.replace(`/pages/test_result.html?${params.toString()}`);
        }

        void submitAnswers();
        return () => {
            cancelled = true;
        }
    }, [submit , userAnswers]);
}

export function useQuestion(questionIndex ,setCurrentQuestion, testData){
    useEffect(() =>  {
        if(questionIndex == null || !setCurrentQuestion || !Array.isArray(testData)) return;
        setCurrentQuestion(testData[questionIndex]);

    }, [questionIndex, setCurrentQuestion, testData]);
}

export function useSelectAnswer(questionId, answerNumber, testData, setTestData){
    //answerNumber to numerek odpowiedzi przypisany w obiekcie pytan
    useEffect(() => {
        // || !testData - mozliwe ze to trzeba dodac do ifa
        if(!questionId || answerNumber == null) return;
        const question = testData.find(q => q.id === questionId);
        const questionIndex = testData.findIndex((el) => el === question);
        question.answers = question.answers.map(q => {
            if (q.number === answerNumber) {
                q.isCorrect = true;
                return q;
            }
            return {
                number: q.number,
                text: q.text
            }
        });
        testData[questionIndex] = question;
        setTestData(testData);

    }, [answerNumber]);

}