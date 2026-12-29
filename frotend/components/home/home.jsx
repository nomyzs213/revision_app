import TopMenu from "../general_components/top_menu/top_menu.jsx";
import Footer from "../general_components/footer/footer.jsx";
import "../../global_styles.css";
import "./home.css";
import {useState} from "react";
import {useLoginStatus, useRedirectUser} from "../../custom_hooks/session_hooks.js";

const Home = () => {
    const [loggedIn, setLoggedIn] = useState(null);
    const [isLoadingStatus, setIsLoadingStatus] = useState(true);
    const [isLoadingRedirect , setIsLoadingRedirect] = useState(true);
    useLoginStatus(setIsLoadingStatus,setLoggedIn);
    useRedirectUser(setIsLoadingRedirect);
    return (
        <>
            {!isLoadingStatus && !isLoadingRedirect && <TopMenu loggedIn={loggedIn}/>}
            {(isLoadingStatus || isLoadingRedirect) && <h1>Ładowanie...</h1>}
            {!isLoadingStatus && !isLoadingRedirect && <main>
                <h1>Przygotuj się do INF.03 w swoim tempie!</h1>

                <section>
                    <h2>Testy</h2>
                    <p>Chcesz zobaczyć swój postęp lub ile ci brakuje ci do zdania egzaminu zawodowego?
                        To dobrze trafiłeś!Testy obejmuja zasób pytań , który pojawia się na egzaminie zawodowym.
                    </p>
                </section>

                <section>
                    <h2>Lekcje</h2>
                    <p>
                        Temat jeszcze nie jest opanowany? Zajrzyj do wybranego przez siebie modułu:
                        HTML, CSS, JS aby zasięgnąć wiedzy której ci brakuje.
                    </p>
                </section>

                <section>
                    <h2>Wszystko opanowane ?</h2>
                    <p>Nie będziemy cie tu nie potrzebnie trzymać.Usuń swoje konto i idź odpocznij.My polecamy gry komputerowe - mogą dobrze odstresować</p>
                </section>

                <button className={"redirect-btn"} onClick={() => window.location.replace("/pages/login.html")}>
                    zaloguj/zarejstruj się

                </button>
            </main>}

            <Footer/>
        </>
    )
}

export default Home;