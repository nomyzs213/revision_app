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
            console.log("nie można wczytać strony z brakującymi parametrami!");
            window.location.replace("/pages/errors/401.html");
            return;
        }
        setTimeLimit(params.get("timeLimit"));
        setModuleName(params.get("moduleName"));
        setQuestionsAmount(params.get("questionsAmount"));

        const load = async () => {
            const response = await fetch("/api/start-test", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    timeLimit: timeLimit,
                    moduleName: moduleName,
                    questionsAmount: questionsAmount
                })
            });
            if(!response.ok){
                window.location.replace("/pages/errors/500.html");
                return;
            }
            const data = await response.json();
            if(!data?.timeLimit || !data?.questions || !data?.questionsAmount){
                window.location.replace("/pages/errors/500.html");
                return;
            }
            setTestData(data);
            setLoadingData(false);
        }
        void load();

    }, [isLoadingLoginStatus, isLoadingRedirect]);
    return [timeLimit, questionsAmount, moduleName];
}

export function useSubmit(submit, userAnswers){

    useEffect(() => {
        if(!submit || userAnswers == null) return;
        const submit = async () => {
            const response = await fetch("/api/submit-test", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({testData: userAnswers})
            })
        }
        // tu backend bedzie robil redirect na strone z wynikami
        void submit();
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
        const questionIndex = testData.findIndex(question);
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