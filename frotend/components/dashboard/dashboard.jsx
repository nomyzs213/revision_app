import {useEffect, useRef} from "react";
import Footer from "../general_components/footer/footer.jsx";
import TopMenu from "../general_components/top_menu/top_menu.jsx";
import "./dashboard.css";
import "../../global_styles.css";

const Dashboard = () => {
    const isLoading = false;
    let unlockedFinalTest, unlockedModuleTest , lessonProgress , maxLessons;
    lessonProgress = 20;
    maxLessons = 30;
    // symulacja pobierania danych o dostępnych testach
    // /api/get_unlocked_tests
    useEffect(() => {
        unlockedFinalTest = true;
        unlockedModuleTest = true;

    });

    const progressInPercentage = Math.floor((lessonProgress / maxLessons) * 100);

    return (
        <>
            <TopMenu/>
            {isLoading && <h1>ładowanie...</h1>}
            {!isLoading && <main>

               <div className={"learning-info"}>
                   <header>
                       <h1>Przygotowanie do INF.03</h1>
                       <p className={"basic-text"}>Ćwicz do egzaminu zawodowego w swoim tempie</p>
                   </header>
                   <ContinueLearning moduleName={"HTML"} lessonName={"tworzenie tabel"}/>
                   {progressInPercentage >0 && <ProgressBar lessonProgress={lessonProgress} maxLessons={maxLessons} progressInPercentage={progressInPercentage}/>}
               </div>


                <TestsSections unlockedModuleTest={true} unlockedFinalTest={true}/>


            </main>}

            <Footer/>
        </>
    )
}

const ContinueLearning = ({moduleName, lessonName}) => {
    return (
        <div className={"continue-learning"}>
            <div className={"overview-container"}>
                <p>Kontynuuj naukę</p>
                <h2>{moduleName}</h2>
                <p className={"basic-text"}>{lessonName}</p>
            </div>


            <button className={"redirect-btn"} onClick={() => window.location.href="/pages/module.html"}>
                wznów naukę
            </button>


        </div>
    )
}

const TestsSections = ({unlockedFinalTest , unlockedModuleTest}) => {

    const testsClicked = (e)=> {
        e.preventDefault()
        window.location.href="/pages/choose_test.html"
    }
    return (
        <div className={"test-sections"}>
            <section className={"test-section"} >
                <h2>Testy</h2>
                <p className={"basic-text"}>Przetestuj swoje postępy w nauce do egzaminu korzystajac z testow!</p>
            </section>

            {unlockedFinalTest && <section className={"redirect-container test-section"}>
                <h3>Test końcowy</h3>
                <p className={"basic-text"}>Sprawdź co potrafisz w tescie obejmującym wszystkie 3 moduły: HTML , CSS , JS</p>
                <button className={"redirect-btn"} onClick={(e) => testsClicked(e)}>przejdź do testu</button>
            </section>}

            {unlockedModuleTest && <section className={"redirect-container test-section"}>
                <h3>Test Modułu</h3>
                <p className={"basic-text"}>Spradź co potrafisz z wybranego modułu</p>
                <button className={"redirect-btn"} onClick={(e) => testsClicked(e)}>przejdź do testu</button>
            </section>}

        </div>
    )
}

const ProgressBar = ({lessonProgress, maxLessons, progressInPercentage}) => {
    const progressRef = useRef(null);
    useEffect(() => {
        progressRef.current.value = progressInPercentage;
    })
    return (
        <div className={"progress-bar"}>
            <h2>Postępy</h2>
            <div className={"progress-label"}>
                <p className={"basic-text"}>ukończono {lessonProgress} z {maxLessons} lekcji</p>
                <p>{progressInPercentage}%</p>
            </div>

            <div>
                <input type={"range"} style={{pointerEvents:"none"}} min={1} max={100} aria-valuemin={1} aria-valuemax={100} ref={progressRef}/>
            </div>
        </div>
    )
}

export default Dashboard;