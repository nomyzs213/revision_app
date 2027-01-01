import {useState, useEffect} from "react";
import Footer from "../general_components/footer/footer.jsx";
import TopMenu from "../general_components/top_menu/top_menu.jsx";


import "../../global_styles.css";
import "./module.css";
import {useLoginStatus, useRedirectUser} from "../../custom_hooks/session_hooks.js";
import {useLesson, useModule} from "../../custom_hooks/module_hooks.js";

const Module = () => {
    // tu uzycie hooka do redirecta
    // hook do pobierania ktory modól jest otwarty
    // pobieranie wszystkich lekcji- tylko headery modulow oraz ich numer
    // jak sie kliknie na dana lekcje to dopiero pobieramy cale dane lekcji
    // const [loggedIn, setLoggedIn] = useState(null);
    // const [isLoadingStatus, setIsLoadingStatus] = useState(true);
    // const [isLoadingRedirect , setIsLoadingRedirect] = useState(true);
    // useLoginStatus(setIsLoadingStatus,setLoggedIn);
    // useRedirectUser(setIsLoadingRedirect);

    const isLoadingStatus = false;
    const isLoadingRedirect = false;

    const [moduleData, setModuleData] = useState(null);
    const [accessKeys , setAccessKeys] = useState(null);
    const [maxLessonNumber, setMaxLessonNumber] = useState(null);
    const [usedLessonNumber, setUsedLessonNumber] = useState(1);
    // usedKey dla progressu backendu , current lesson dla ladowania odpowiedniej lekcji
    const [currentLesson, setCurrentLesson] = useState(null);

    const moduleName = useModule(isLoadingRedirect, isLoadingStatus, setAccessKeys, setModuleData, setMaxLessonNumber);
    useLesson(usedLessonNumber,accessKeys, moduleData, setCurrentLesson);

    return (
        <>
            {!isLoadingStatus && !isLoadingRedirect && <TopMenu loggedIn={false}/>}
            {(isLoadingStatus || isLoadingRedirect) && <h1>Ładowanie...</h1>}
            {!isLoadingStatus && !isLoadingRedirect && <main>
                {moduleData && <LessonsProgressBar moduleData={moduleData} moduleName={moduleName} setUsedLessonNumber={setUsedLessonNumber} />}
                {currentLesson && <Lesson lessonData={currentLesson} maxLessonNumber={maxLessonNumber} usedLessonNumber={usedLessonNumber} setUsedLessonNumber={setUsedLessonNumber}/>}
            </main>}

            <Footer/>
        </>
    )
}

const Lesson = ({lessonData, maxLessonNumber, usedLessonNumber, setUsedLessonNumber}) => {

    const getNextLesson = () => {
        if(lessonData.number + 1 < maxLessonNumber) setUsedLessonNumber(prevState => prevState +1);
    }
    const getLastLesson = () => {
        if(lessonData.number - 1 >= 1) setUsedLessonNumber(prevState => prevState - 1);
    }

    return (
        <div className={"lesson-container"}>
           <header>
               <h2>{lessonData.title}</h2>
               <p>{lessonData.description}</p>
           </header>

            <p>{lessonData.explanation}</p>
            <pre>{lessonData.codeExample}</pre>
            <pre>{lessonData.codeResult} </pre>

            <div className={"get-lesson-container"}>
                {lessonData.number !== 1 && <button onClick={() => getLastLesson()} className={"get-lesson-btn"}>poprzednia lekcja</button>}
                {lessonData.number < maxLessonNumber && <button onClick={() => getNextLesson()} className={"get-lesson-btn"}>następna lekcja</button> }
            </div>


        </div>
    )
}

const LessonsProgressBar = ({moduleData, setUsedLessonNumber}) => {

        const list = Object.values(moduleData);


    const latestLessonNumber = 30;
    return (
        <div className={"lesson-progress-bar"}>
            {list.map(l => <AsideLesson title={l.title} number={l.number} key={l.number} latestLessonNumber={latestLessonNumber} setUsedLessonNumber={setUsedLessonNumber}/>)}
        </div>
    )
}

const AsideLesson = ({ title, number, latestLessonNumber, setUsedLessonNumber }) => {
    const isCompleted = Number(number) <= Number(latestLessonNumber);

    return (
        <section
            className={`aside-lesson ${isCompleted ? "enabled" : "disabled"}`}
            onClick={() => {
                if (isCompleted) {
                    setUsedLessonNumber(number);
                console.log("zrobione!");}
            }}
        >
            <p className={isCompleted ? "completed-lesson" : "not-completed-lesson"}>
                {`${number}. `}{title}
            </p>
        </section>
    );
};

export default Module;