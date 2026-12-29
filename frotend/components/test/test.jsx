import {useLoginStatus, useRedirectUser} from "../../custom_hooks/session_hooks.js";
import {useState} from "react";
import TopMenu from "../general_components/top_menu/top_menu.jsx";
import Footer from "../general_components/footer/footer.jsx";

const Test = () => {
    // const [loggedIn, setLoggedIn] = useState(null);
    // const [isLoadingStatus, setIsLoadingStatus] = useState(true);
    // const [isLoadingRedirect , setIsLoadingRedirect] = useState(true);
    // useLoginStatus(setIsLoadingStatus,setLoggedIn);
    // useRedirectUser(setIsLoadingRedirect);

    const isLoadingStatus = false;
    const isLoadingRedirect =false;

    return (
        <>
            {!isLoadingStatus && !isLoadingRedirect && <TopMenu loggedIn={loggedIn}/>}
            {(isLoadingStatus || isLoadingRedirect) && <h1>Ładowanie...</h1>}
            {!isLoadingStatus && !isLoadingRedirect && <main>

            </main>}

            <Footer/>
        </>
    )
}

const Question = ({item}) => {
    const letters = ["a" , "b" , "c" , "d"];
    let idx = 0;
    item.answers = item.answers.map(a => {
        a.letter = letters[idx]
        idx++;
        return a;
    })

    return (
        <section className={"question"}>
            <h2>{item.question}</h2>
            <div className={"answers-box"}>
                {item.answers.map(a => <Answer item={a} key={a.id}/>)}
            </div>
        </section>
    )
}

const Answer = ({item}) => {
    return (
        <>
            <div className={"single-answer"}>
                <p>{item.letter.toUpperCase()}</p>
                <p>{item.text}</p>
            </div>
        </>
    )
}
export default Test;