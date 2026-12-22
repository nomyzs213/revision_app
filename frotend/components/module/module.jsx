import {useState, useEffect} from "react";
import Footer from "../general_components/footer/footer.jsx";
import TopMenu from "../general_components/top_menu/top_menu.jsx";
import {mockLessonData, mockLessonsProgress} from "./mockLessonData.js";


const Module = () => {
    // tu uzycie hooka do redirecta
    // hook do pobierania ktory modól jest otwarty
    // pobieranie wszystkich lekcji- tylko headery modulow oraz ich numer
    // jak sie kliknie na dana lekcje to dopiero pobieramy cale dane lekcji

    const [error, setError] = useState(null);
    const [lessonData, setLessonData] = useState(null);
    const [loadedLessonNumber, setLoadedLessonNumber] = useState(1);
    const [moduleName, setModuleName] = useState(null);
    const isLoading = false;

    // na czas testowania symulujemy przychodzenie danych z serwera
    useEffect(() => {
        setLessonData(mockLessonData[0]);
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
            if (data.title === null || data ===  {}) window.location.href="/pages/choose_module.html";
            setLessonData(data);
        }
        catch (err){
            console.log(err);
        }

    }
    return (
        <>
            <TopMenu/>
            {!loading && <main>
                <LessonsProgressBar/>
                <Lesson lessonData={lessonData}/>
            </main>}

            {isLoading && <h1>ładowanie...</h1>}
            <Footer/>
        </>
    )
}

const Lesson = ({lessonData, lastLessonNumber}) => {
    return (
        <div>
           <header>
               <h2>{lessonData.title}</h2>
               <p>{lessonData.description}</p>
           </header>

            <p>{lessonData.explanation}</p>
            <pre>{lessonData.codeExample}</pre>
            <img src={lessonData.codeResult} alt={"code result"}/>
            <button>następna lekcja</button>
            {lessonData.number !== 1 && <button>poprzednia lekcja</button>}
            {lessonData.number === lastLessonNumber && <button></button> }

        </div>
    )
}

const LessonsProgressBar = ({moduleName , setLoadedLesson, setLoadedLessonNumber}) => {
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
                window.location.href="/pages/choose_module.html";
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
        <div>
            {data.map(l => <AsideLesson title={l.title} number={l.number} key={l.number}/>)}
        </div>
    )
}

const AsideLesson = ({title, number, loadedLessonNumber}) => {
    return (
        <section>
            <h3 className={loadedLessonNumber === number ? "loaded-lesson-header" : "lesson-header"}>{`${number}.`}{title}</h3>
        </section>
    )
}