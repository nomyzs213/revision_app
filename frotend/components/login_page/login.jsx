// code by Szymon Jaworek (noway)
import TopMenu from "../general_components/top_menu/top_menu.jsx";
import Footer from "../general_components/footer/footer.jsx";
import { useRef, useState } from "react";
import "./login.css";
import "../../global_styles.css";

const LoginForm = () => {
    const [message, setMessage] = useState("");
    const emailRef = useRef(null);
    const passwordRef = useRef(null);
    const confirmRef = useRef(null);

    // const [loggedIn, setLoggedIn] = useState(null);
    // const [isLoadingStatus, setIsLoadingStatus] = useState(true);
    // const [isLoadingRedirect , setIsLoadingRedirect] = useState(true);
    // useLoginStatus(setIsLoadingStatus,setLoggedIn);
    // useRedirectUser(setIsLoadingRedirect);

    const isLoadingStatus = false;
    const isLoadingRedirect =false;

    const cleanFormData = async (e) => {
        e.preventDefault();

        const cleanEmail = emailRef.current.value.replaceAll(" ", "");
        const cleanPassword = passwordRef.current.value.replaceAll(" ", "");

        if (message !== null) {
            setMessage(null);
        }

        if (cleanPassword.length < 8) {
            setMessage("Password must be longer than 8 characters");
            return;
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        if (cleanEmail.length < 8 || !emailRegex.test(cleanEmail)) {
            setMessage("Invalid email address");
            return;
        }
        try {
            const res = await fetch("/api/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                credentials: "include",
                body: JSON.stringify({
                    email: cleanEmail,
                    password: cleanPassword,
                }),
            });
            if (!res.ok) {
                setMessage(data.message || "Failed to login");
                return;
            }
        } catch {
            setMessage("Błąd połączenia z serwerem");
        }
        setMessage("Zalogowano pomyślnie!");
    };
    return (
        <>
            {!isLoadingStatus && !isLoadingRedirect && <TopMenu loggedIn={loggedIn}/>}
            {(isLoadingStatus || isLoadingRedirect) && <h1>Ładowanie...</h1>}
            {!isLoadingStatus && !isLoadingRedirect && <section className={"login-container"}>
                <h1>Logowanie</h1>
                <form
                    method={"post"}
                    name="login-form"
                    onSubmit={(e) => cleanFormData(e)}
                >
                    <input
                        type={"email"}
                        name={"email"}
                        placeholder={"Podaj e-mail"}
                        ref={emailRef}
                    />
                    <input
                        type={"password"}
                        name={"password"}
                        placeholder={"Podaj hasło"}
                        ref={passwordRef}
                    />
                    <input type={"submit"} />
                </form>
                {message && <p>{message}</p>}
                <h3>Nie masz konta? Zarejestruj się!</h3>
            </section>}

            <Footer />
        </>
    );
};
export default LoginForm;
