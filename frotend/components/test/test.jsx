import {useLoginStatus, useRedirectUser} from "../../custom_hooks/session_hooks.js";
import {useEffect, useState} from "react";
import TopMenu from "../general_components/top_menu/top_menu.jsx";
import Footer from "../general_components/footer/footer.jsx";
import {useTestData, useSubmit, useQuestion, useSelectAnswer} from "../../custom_hooks/tests_hooks.js";

import "../../global_styles.css";
import "./test.css";

const Test = () => {
    // const [loggedIn, setLoggedIn] = useState(null);
    // const [isLoadingStatus, setIsLoadingStatus] = useState(true);
    // const [isLoadingRedirect , setIsLoadingRedirect] = useState(true);
    // useLoginStatus(setIsLoadingStatus,setLoggedIn);
    // useRedirectUser(setIsLoadingRedirect);

    const isLoadingStatus = false;
    const isLoadingRedirect =false;
    const [testData, setTestData] = useState(null);
    const [isLoadingData, setIsLoadingData] = useState(true);

    const [currentIndex, setCurrentIndex] = useState(0);
    const [currentQuestion, setCurrentQuestion] = useState(null);

    const [timeLimit, questionsAmount, moduleName] = useTestData(isLoadingStatus, isLoadingRedirect, setTestData, setIsLoadingData);
    const [submit, setSubmit] = useState(false);

    // useSubmit(submit, userAnswers, timeLimit);
    useQuestion(currentIndex, setCurrentQuestion, testData);

    const [userAnswers, setUserAnswers] = useState(null);
    return (
        <>
            {!isLoadingStatus && !isLoadingRedirect && !isLoadingData && testData && <TopMenu loggedIn={true}/>}
            {(isLoadingStatus || isLoadingRedirect || !testData) && <h1>Ładowanie...</h1>}
            {!isLoadingStatus && !isLoadingRedirect && !isLoadingData && testData && <main>

                <h1>Rozwiązujesz test z {moduleName === "mix" ? "mieszanka html'a , css'a  , js'a" : moduleName}</h1>
                {timeLimit !== false && <TimeManager limit={timeLimit} setSubmit={setSubmit} setUserAnswers={setUserAnswers} testData={testData} />}
                <Question
                    item={currentQuestion}
                    questionAmount={questionsAmount}
                    currentIndex={currentIndex}
                    setCurrentIndex={setCurrentIndex}
                    setCurrentQuestion={setCurrentQuestion}
                    testData={testData}
                    setTestData={setTestData}
                />
            </main>}

            <Footer/>
        </>
    )
}

const Question = ({item, questionAmount, currentIndex, setCurrentIndex, testData, setTestData}) => {
    console.log("item:" , item);
    console.log("rest:" , Boolean(questionAmount && currentIndex != null && setCurrentIndex && testData && setTestData));

    const [answerNumber, setAnswerNumber] = useState(null);
    const [questionId, setQuestionId] = useState(null);
    useSelectAnswer(questionId, answerNumber, testData, setTestData);

    useEffect(() => {
        if(!item?.id) return;
        setQuestionId(item.id);
        setAnswerNumber(null);
    }, [item?.id]);

    if (!item || !Array.isArray(item.answers)) {
        return <p>Ładowanie pytania...</p>;
    }

    const letters = ["a" , "b" , "c" , "d"];
    let idx = 0;

    const mappedAnswers = item.answers.map(a => {
        a.letter = letters[idx]
        idx++;
        return a;
    });

    return (
        <section className={"question"}>
            <h2>{item.question}</h2>
            <div className={"answers-box"}>
                {mappedAnswers.map(a => <Answer item={a} key={a.id} answerNumber={answerNumber} setNumber={setAnswerNumber}/>)}
            </div>

            <div className={"change-question-box"}>
                {currentIndex > 0 && answerNumber != null && <button className={"change-question"} onClick={() => setCurrentIndex(prevState => prevState -1)}>poprzednie pytanie</button>}
                {currentIndex <questionAmount - 1 && answerNumber != null && <button className={"change-question"} onClick={() => setCurrentIndex(prevState => prevState + 1)}>następne pytanie</button>}
                {currentIndex === questionAmount -1 && answerNumber !=null && <button className={"end-test"}>zatwierdź odpowiedzi</button>}
                <p>pytanie {currentIndex + 1} / {questionAmount}</p>
            </div>

        </section>
    )
}

const Answer = ({item, answerNumber, setNumber}) => {

    const toggleSelect = () => {
        if(item.number === answerNumber) setNumber(null);
        else setNumber(item.number);
    }
    return (
            <div className={`${item.number === answerNumber ? "selected-answer" : "unselected-answer"}`} onClick={() => toggleSelect()} >
                <p className={"letter-box"}>{item.letter.toUpperCase()}</p>
                <p>{item.text}</p>
            </div>
    )
}

const TimeManager= ({limit, setSubmit, testData, setUserAnswers}) => {
    const [maxMinutes] = useState(() => Math.max(1, Math.round((limit - Date.now()) / 60_000)));
    const [minutes, setMinutes] = useState(0);
    const [seconds, setSeconds] = useState(0);

    useEffect(() => {
        if (limit - Date.now() <= 0) {
            setUserAnswers?.(testData);
            setSubmit(true);
            return;
        }

        const timer = setTimeout(() => {
            if (limit - Date.now() <= 0) {
                setUserAnswers?.(testData);
                setSubmit(true);
                return;
            }

            if (seconds >= 59) {
                setMinutes((prev) => prev + 1);
                setSeconds(0);
            } else {
                setSeconds((prev) => prev + 1);
            }
        }, 1000);

        return () => clearTimeout(timer);
    }, [limit, minutes, seconds, setSubmit, setUserAnswers, testData]);

    const addZero = (num) => num < 10 ? `0${num}` : `${num}`;

    return (
        <>
            {maxMinutes && <div className={"time-manager"}>
                <p>{`${addZero(minutes)}:${addZero(seconds)}`} / {`${addZero(maxMinutes)}:00`}</p>
            </div>}
        </>

    );
}
export default Test;