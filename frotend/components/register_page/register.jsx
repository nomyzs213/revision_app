// code again by Szymon Jaworek (noway)
import TopMenu from "../general_components/top_menu/top_menu.jsx";
import Footer from "../general_components/footer/footer.jsx";
import { useRef, useState } from "react";
import "./register.css";
import "../../global_styles.css";
import {useLoginStatus, useRedirectUser} from "../../custom_hooks/session_hooks.js";

const RegisterForm = () => {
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
        const cleanConfirm = confirmRef.current.value.replaceAll(" ", "");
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
        if (cleanPassword !== cleanConfirm) {
            setMessage("Passwords must be the same");
            return;
        }
        try {
            const res = await fetch("/api/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify({
                    email: cleanEmail,
                    password: cleanPassword,
                }),
            });
            if (!res.ok) {
                setMessage(data.message || "Failed to register");
                return;
            }
        } catch {
            setMessage("Błąd połączenia z serwerem");
        }
        setMessage("Konto zostało utworzone");
    };
    return (
        <>
            {!isLoadingStatus && !isLoadingRedirect && <TopMenu loggedIn={false}/>}
            {(isLoadingStatus || isLoadingRedirect) && <h1>Ładowanie...</h1>}
            {!isLoadingStatus && !isLoadingRedirect && <section className={"register-container"}>
                <h1>rejestracja</h1>
                <form
                    method={"post"}
                    name={"login-form"}
                    onSubmit={(e) => cleanFormData(e)}
                >
                    <input
                        type={"email"}
                        name={"email"}
                        placeholder={"Podaj email"}
                        ref={emailRef}
                    />
                    <input
                        type={"password"}
                        name={"password"}
                        placeholder={"podaj hasło"}
                        ref={passwordRef}
                    />
                    <input
                        type={"password"}
                        name={"confirmPassword"}
                        placeholder={"potwierdź hasło"}
                        ref={confirmRef}
                    />
                    <input type={"submit"} />
                </form>
                {message && <p>{message}</p>}
                <h3>Masz już konto? Zaloguj się!</h3>
            </section>}

            <Footer />
        </>
    );
};
export default RegisterForm;
