import {useState} from "react";
import { useMediaQuery } from "@uidotdev/usehooks";
import "./top_menu.css";

const TopMenu = ({redirectLoggedOut}) => {
    // tu jescze jak jest wylogowany to przy renderowaniu top menu go wywala ze strony - useEffect custom hook
    //temp zmienna poki nie ma api pozniej dane przychodza z hooka
    const loggedIn = false;
    const isLoading = false;
    const isMobile = useMediaQuery("screen only and (max-width:768px)");

    return (
        <>

            <nav>
                <menu className={"top-menu"}>
                    {<li id={"inf03"}>INF 0.3</li>}
                    {!isMobile && !isLoading &&  <li> <MenuItems isMobile={isMobile} isLoading={false}/></li>}
                    {isLoading && <li>loading...</li>}
                </menu>
            </nav>

        </>
    )

}

const MobileMenu = ({isMobile, loggedIn}) => {
    const [menuOpened, setMenuOpened] = useState(false);

    let timer;
    const closeWithDelay = () =>{
        if(!timer) timer = setTimeout(() => setMenuOpened(false) , 400);
    }

    const cancelOrOpen = () =>{
        if(timer) clearTimeout(timer);
        else setMenuOpened(true);
    }
    return (
        <>
            <li>INF-03</li>
            <li
                onClick={() => setMenuOpened(!menuOpened)}
                onMouseOver={() => cancelOrOpen()}
                onMouseOut={() => closeWithDelay()}>
                {!menuOpened && loggedIn && <img src={"src_do_burgera.png"} alt={"burger menu"}/> }
                {menuOpened && loggedIn && <MenuItems isMobile={isMobile} loggedIn={loggedIn}/> }

                {/*jak nie jest zalogowany to nie moze sie poruszac po burgerze
                 cala zawartosc i tak jest dostepna dla zalogowanego*/}

                {!loggedIn && <a href={"/pages/login.html"}>login/register</a>}
            </li>
        </>
    )
}

const MenuItems = ({isMobile, loggedIn}) => {
    return (
        <div className={isMobile ? "mobile-items" : "desktop-items"}>
            {/* tu moze jescze ikonki przed nazwami dla mobili , fajnie sie wypelni */}
            <a href={"/pages/home.html"} className={isMobile ? "mobile-item" : "desktop-item"}>strona główna</a>
            {loggedIn && <a href={"/pages/dashboard.html"} className={isMobile ? "mobile-item" : "desktop-item"}>panel</a>}
            {loggedIn && <a href={"/pages/choose_test.html"} className={isMobile ? "mobile-item" : "desktop-item"}>testy</a> }
            {loggedIn && <a href={"/pages/learn.html"} className={isMobile ? "mobile-item" : "desktop-item"}>nauka</a>}
            {!loggedIn && <a href={"/pages/login.html"} className={isMobile ? "mobile-item" : "desktop-item"}>zaloguj/zarejstruj się</a> }
            {loggedIn && <a href={"/pages/account.html"} className={isMobile ? "mobile-item" : "desktop-item"}>konto</a> }
        </div>
    )
}

export default TopMenu;