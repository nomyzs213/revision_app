

import "../../global_styles.css";
import "./confirm_register.css";
import {useState} from "react";

const ConfirmRegister = () => {
    // proby "wpisywania" dla frontu
    // backend i tak po 5 blokuje i forcuje resend
    const [tries, setTries] = useState(0);

    return(
        <>
            <main>
                <header>
                    <h1>Potwierdź swoje konto!</h1>
                    <p>Na twoim mailu powinniem się znaleść email od nas z kodem potwierdzającym rejstrację</p>
                </header>

                <section>
                    <h2>NIE MA KODU :(</h2>
                    <p>Jeżeli nie dostałeś miala to możemy ci kod wysłać ponownie. Kliknij tu gdzieś poniżej jak się layout nie rozjechał </p>
                    <button>wyślij ponownie</button>
                </section>
            </main>
        </>
    )
}