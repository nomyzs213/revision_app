import TopMenu from "../general_components/top_menu/top_menu.jsx";
import Footer from "../general_components/footer/footer.jsx";
import {useRef, useState} from "react";

import "../../global_styles.css";
import "./account.css";
import Popup from "../general_components/popup/popup.jsx";
import {useLoginStatus, useRedirectUser} from "../../custom_hooks/session_hooks.js";

const Account = () => {

    const [loggedIn, setLoggedIn] = useState(null);
    const [isLoadingStatus, setIsLoadingStatus] = useState(true);
    const [isLoadingRedirect , setIsLoadingRedirect] = useState(true);
    useLoginStatus(setIsLoadingStatus,setLoggedIn);
    useRedirectUser(setIsLoadingRedirect);

    const emailRef = useRef(null);
    const passwordRef = useRef(null);
    const newPasswordRef = useRef(null);

    const [passwordError, setPasswordError] = useState(null);
    const [emailError, setEmailError] = useState(null);

    const [popUpVisible, setPopUpVisible] = useState(false);

    const cleanPassword = (elementRef) => {
        elementRef.current.value = elementRef.current.value.replaceAll(" " , "");
    }

    const forbbiden = [
        ' ',
        '"',
        '(', ')',
        '<', '>',
        '[', ']',
        ':', ';',
        '@',
        '\\',
        ','
    ];

    const cleanEmail = () => {
        const value =  passwordRef.current.value;
        if(forbbiden.includes(value.at(-1))) {
            passwordRef.current.value = value.slice(0, value.length -1);
        }
    }

    const validatePassword = () => {
        setPasswordError(null);
        if(!passwordRef.current.value || !newPasswordRef.current.value){
            setPasswordError("pola nie mogą być puste!");
        }
        if (passwordRef.current.value.length < 8 ){
            setPasswordError("obecne hasło jest niepoprawne!");
        }
        if(newPasswordRef.current.value.length < 8 ){
            setPasswordError("nowe hasło musi mieć przynajmniej 8 znaków!");
        }
    }

    const resetPassword = async (e) => {
        e.preventDefault();
        if(passwordRef.current.value.replaceAll(" " , "") === "" || newPasswordRef.current.value.replaceAll(" " , "") === "" ){
            setPasswordError("hasła są niepoprawne!");
            return;
        }
        validatePassword();
        const response = await fetch("/api/passwordReset" , {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({password: newPasswordRef.current.value})
        });

        if(!response.ok){
            setPasswordError("problem z serwerem. Spróbuj ponownie pózniej.");
        }
    }

    const resetEmailOrThrow = async (e) => {
        e.preventDefault();

        setEmailError(null);
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        if(!emailRegex.test(emailRef.current.value)){
            setEmailError("format emaila jest niepoprawny!");
            return;
        }

        const response = await fetch("/api/resetPassword" , {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({email: emailRef.current.value})
        });

        if(!response.ok) {
            setEmailError("problem z serwerem. Spróbuj ponownie pózniej.")
        }

    }
    {/*{!true && <Popup/>}*/}
    return(
        <>
        {!isLoadingStatus && !isLoadingRedirect && <TopMenu loggedIn={loggedIn}/>}
            {(isLoadingStatus || isLoadingRedirect) && <h1>Ładowanie...</h1>}
            {!isLoadingStatus && !isLoadingRedirect && <main>
                <h1>Konto</h1>

                <section className={"change-section"}>
                    <h2>Zmień hasło</h2>
                    <form onSubmit={(e) => resetPassword(e)}>
                        <label>Obecne hasło <input type={"password"} className={"password-input"} ref={passwordRef} onInput={() => cleanPassword(passwordRef)}/> </label>
                        <label>Nowe hasło <input type={"password"} className={"password-input"} ref={newPasswordRef} onInput={() => cleanPassword(newPasswordRef)}/> </label>
                        <input type={"submit"} value={"potwierdź"} className={"action-btn"}/>
                        {passwordError && <p className={"error"}>{passwordError}</p>}
                    </form>
                </section>

                <section className={"change-section"}>
                    <h2> Zmień email</h2>
                    <form onSubmit={(e) => resetEmailOrThrow(e)}>
                        <label>Nowy email <input type={"email"} ref={emailRef} onInput={cleanEmail}/> </label>
                        <input type={"submit"} value={"potwierdź"} className={"action-btn"}/>
                        {emailError && <p className={"error"}>{emailError}</p>}
                    </form>
                </section>

                <section className={"change-section delete-account"}>
                    <h2> usuń konto</h2>
                    <p>Trwałe usunięcie konta wywala wszystkie dane i postępy. <br/>
                        No cóż, jak nie zdążyłeś się nauczyć, to tracisz narzędzie :(</p>
                    <form>
                        <input type={"submit"} value={"potwierdź"} className={"action-btn"} style={{backgroundColor: "red"}}/>
                    </form>
                </section>

            </main>}

            <Footer/>
        </>
    )
}

export default Account;