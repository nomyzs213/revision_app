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

    return (
        <>
            {!isLoadingStatus && !isLoadingRedirect && <TopMenu loggedIn={loggedIn}/>}
            {(isLoadingStatus || isLoadingRedirect) && <h1>Ładowanie...</h1>}
            {!isLoadingStatus && !isLoadingRedirect && <main>
                    <h1>Wybierz modół</h1>
                    <div className={"modules-container"}>
                        { ["html" , "css" , "js"].map(name => <Module name={name}/>) }
                    </div>
            </main>}

            <Footer/>
        </>
    )

}

const Module = ({name}) => {
    return (
        <div className={"module-container"} onClick={() => window.location.replace(`/pages/module.html?name=${name}`)}>
            <p>{name.toUpperCase()}</p>
        </div>
    )
}

export default ChooseModule;
