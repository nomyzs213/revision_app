import {useState, useEffect} from "react";
import Footer from "../general_components/footer/footer.jsx";
import TopMenu from "../general_components/top_menu/top_menu.jsx";
import {mockLessonData, mockLessonsProgress} from "./mockLessonData.js";


import "../../global_styles.css";
import "./module.css";
import {useLoginStatus, useRedirectUser} from "../../custom_hooks/session_hooks.js";

const Module = () => {
    // tu uzycie hooka do redirecta
    // hook do pobierania ktory modól jest otwarty
    // pobieranie wszystkich lekcji- tylko headery modulow oraz ich numer
    // jak sie kliknie na dana lekcje to dopiero pobieramy cale dane lekcji
    const [loggedIn, setLoggedIn] = useState(null);
    const [isLoadingStatus, setIsLoadingStatus] = useState(true);
    const [isLoadingRedirect , setIsLoadingRedirect] = useState(true);
    useLoginStatus(setIsLoadingStatus,setLoggedIn);
    useRedirectUser(setIsLoadingRedirect);

    const [error, setError] = useState(null);
    const [lessonData, setLessonData] = useState(null);
    const [loadedLessonNumber, setLoadedLessonNumber] = useState(1);
    const [moduleName, setModuleName] = useState(null);
    const [maxLesson, setMaxLesson] = useState(null);

    // na czas testowania symulujemy przychodzenie danych z serwera
    useEffect(() => {
        setLessonData(mockLessonData);
        setMaxLesson(mockLessonsProgress.length);
    });

    const loadLesson = async (moduleName, lessonTitle) => {
        try{
            const response = await fetch("/api/get_lesson_data", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    name: moduleName,
                    title: lessonNumber
                })
            });

            if(response.status !== 200){
                setError("coś poszło nie tak podczas ładownia lekcji! \n spróbuj ponownie pózniej");
            }

            const data = await response.json();
            if (data.title === null || data ===  {}) window.location.replace("/pages/choose_module.html");
            setLessonData(data);
        }
        catch (err){
            console.log(err);
        }

    }
    return (
        <>
            {!isLoadingStatus && !isLoadingRedirect && <TopMenu loggedIn={loggedIn}/>}
            {(isLoadingStatus || isLoadingRedirect) && <h1>Ładowanie...</h1>}
            {!isLoadingStatus && !isLoadingRedirect && <main>
                <LessonsProgressBar compressedLessons={mockLessonsProgress}/>
                <Lesson lessonData={lessonData} maxLessonNumber={maxLesson} loadLesson={loadLesson} moduleName={moduleName}/>
            </main>}

            {/*<Footer/>*/}
        </>
    )
}

const Lesson = ({lessonData, maxLessonNumber, loadLesson, moduleName}) => {

    const getNextLesson = () => {
        if(lessonData.number + 1 < maxLessonNumber) loadLesson(moduleName, lessonData.number-1);
    }
    const getLastLesson = () => {
        if(lessonData.number - 1 >= 1) loadLesson(moduleName, lessonData.number -1);
    }

    return (
        <div className={"lesson-container"}>
           <header>
               <h2>{lessonData.title}</h2>
               <p>{lessonData.description}</p>
           </header>

            <p>{lessonData.explanation}</p>
            <pre>{lessonData.codeExample}</pre>
            <img src={lessonData.codeResult} alt={"code result"}/>

            <div className={"get-lesson-container"}>
                {lessonData.number !== 1 && <button onClick={() => getLastLesson} className={"get-lesson-btn"}>poprzednia lekcja</button>}
                {lessonData.number < maxLessonNumber && <button onClick={() => getNextLesson} className={"get-lesson-btn"}>następna lekcja</button> }
            </div>


        </div>
    )
}

const LessonsProgressBar = ({compressedLessons , moduleName , setLoadedLesson, setLoadedLessonNumber}) => {
    const getLesson = async (lessonNumber) => {
        try{
            const response = await fetch("/api/get_next_lesson", {
                method: "POST",
                headers:{
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    moduleName: moduleName,
                    lessonNumber: lessonNumber
                })
            });

            if(response.status !== 200){
                // tu mozna zrobic ze w localstorage ustawiamy wiadmosc
                // odczytujemy ja na drugiej stronie
                // powiadamiamy co sie stalo
                window.location.replace("/pages/choose_module.html");
            }
            const data = await response.json();
            setLoadedLesson(data);
            setLoadedLessonNumber(data.number);
        }
        catch (err){
            console.log(err);
        }

    }
    return (
        <div className={"lesson-progress-bar"}>
            {compressedLessons.map(l => <AsideLesson title={l.title} number={l.number} key={l.number}/>)}
        </div>
    )
}

const AsideLesson = ({title, number, loadedLessonNumber}) => {
    return (
        <section className={"aside-lesson"}>
            <p className={loadedLessonNumber === number ? "loaded-lesson-header" : "lesson-header"}>{`${number}.`}{title}</p>
        </section>
    )
}

export default Module;