import { createRoot } from 'react-dom/client';
import {StrictMode} from "react";
import ChooseModule from "./choose_module.jsx";

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <ChooseModule/>
    </StrictMode>
)