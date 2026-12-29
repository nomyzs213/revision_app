import {useState} from 'react';
import TopMenu from "../general_components/top_menu/top_menu.jsx";
import { useMediaQuery } from "@uidotdev/usehooks";
import Footer from "../general_components/footer/footer.jsx";

import "../../global_styles.css";
import "./choose_module.css";
import {useLoginStatus, useRedirectUser} from "../../custom_hooks/session_hooks.js";

const ChooseModule = () => {
    const [moduleSelected, setModuleSelected] = useState(null);

    const [loggedIn, setLoggedIn] = useState(null);
    const [isLoadingStatus, setIsLoadingStatus] = useState(true);
    const [isLoadingRedirect , setIsLoadingRedirect] = useState(true);
    useLoginStatus(setIsLoadingStatus,setLoggedIn);
    useRedirectUser(setIsLoadingRedirect, loggedIn);

    const loadModule = async (m) => {
        window.location.replace(`/api/load_module?module=${m.name}`;) // tymczasowo to jest do poprawny
    }

    return (
        <>
            {!isLoadingStatus && !isLoadingRedirect && <TopMenu loggedIn={loggedIn}/>}
            {(isLoadingStatus || isLoadingRedirect) && <h1>Ładowanie...</h1>}
            {!isLoadingStatus && !isLoadingRedirect && <main>
                    <h1>Wybierz modół</h1>
                    <div className={"modules-container"}>
                        {modules.map(m => <Module module={m}/>)}
                    </div>
            </main>}

            <Footer/>
        </>
    )

}


const Module = ({module , selectModule}) => {
    return (
        <section >
            <img src={module.img} alt="module img"/>
            <h2>{module.name}</h2>
        </section>
    )
}

export default ChooseModule;
