import {useEffect, useState} from "react";
import {useLoginStatus, useRedirectUser} from "../../custom_hooks/session_hooks.js";
import TopMenu from "../general_components/top_menu/top_menu.jsx";

import "../../global_styles.css";
import "./test_result.css";

const TestResult = () => {

    // const [loggedIn, setLoggedIn] = useState(null);
    // const [isLoadingStatus, setIsLoadingStatus] = useState(true);
    // const [isLoadingRedirect , setIsLoadingRedirect] = useState(true);
    // useLoginStatus(setIsLoadingStatus,setLoggedIn);
    // useRedirectUser(setIsLoadingRedirect);

    const isLoadingStatus = false;
    const isLoadingRedirect = false;

    const [passed, setPassed ] = useState(null);
    const [points, setPoints] = useState(null);
    const [questionsAmount, setQuestionsAmount] =useState(null);
    useEffect(() => {
        if(!setPassed || !setPoints) return;

        const params = new URLSearchParams(window.location.search);
        if(params.size !== 3){
            window.location.replace("/pages/errors/500.html");
        }
        setPassed(params.get("passed"));
        setPoints(params.get("points"));
        setQuestionsAmount(params.get("questionsAmount"));
    }, [setPassed, setPoints, setQuestionsAmount]);

    return (
        <>
            {!isLoadingStatus && !isLoadingRedirect && <TopMenu loggedIn={false }/>}
            {(isLoadingStatus || isLoadingRedirect) && <h1>Ładowanie...</h1>}
            {!isLoadingStatus && !isLoadingRedirect && <main className={passed ? "passed" : "not-passed"}>

                    <section>
                        <h1>Oto twoje wyniki testu</h1>
                            {passed && <p className={"test-passed"}>test zdany</p>}
                        {!passed && <p className={"test-failed"}>test niezdany - wymagany próg poprawności 50%</p>}
                        <p>{points} na {questionsAmount} poprawnie</p>

                    </section>


                    <div>
                        <button className={"redirect-btn"} onClick={() => window.location.replace("/pages/choose_module.html")}>powrót do nauki</button>
                        <button className={"redirect-btn"} onClick={() => window.location.replace("/pages/dashboard.html")}>dashboard</button>
                    </div>


            </main>}
        </>
    )
}

export default TestResult;