import {useState} from 'react';
import TopMenu from "../general_components/top_menu/top_menu.jsx";
import { useMediaQuery } from "@uidotdev/usehooks";
import Footer from "../general_components/footer/footer.jsx";

import "../../global_styles.css";
import "./choose_module.css";

const ChooseModule = () => {
    const [moduleSelected, setModuleSelected] = useState(null);

    const modules = [];
    const isLoading = false
    const loadModule = async (m) => {
        window.location.href = `/api/load_module?module=${m.name}`;
    }

    return (
        <>
            <TopMenu/>
            {!isLoading && <main>
                    <h1>Wybierz modół</h1>
                    <div className={"modules-container"}>
                        {modules.map(m => <Module module={m}/>)}
                    </div>
            </main>}
            {isLoading && <h1>loading...</h1>}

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