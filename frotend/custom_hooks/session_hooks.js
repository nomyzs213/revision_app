import {useEffect, useState} from "react";

export const useLoginStatus = (setIsLoading, setLoginStatus) => {
    useEffect(() => {
        const load = async () => {
            const response = await fetch("/api/logged-in", {
                method: "GET",
                headers: {
                    "Content-Type": "application/json"
                }
            });

           if(!response.ok){
               setLoginStatus(false);
               setIsLoading(false);
               const err = await response.json();
               console.log(err?.message ,err?.status || 500);
               return;
           }
           const data = await response.json();
           setLoginStatus(data.loggedIn);
           setIsLoading(false);
        }
        void load();
    });
}


// określamy ktorego uzytkownika wywalac
// np. uzytkownik niezalogowany nie powwiniem miec dostępu do account
// ale za to zalogowany do strony logowania/rejstracji - ma juz sesje


export const useRedirectUser = (setIsLoading, loggedIn) => {
    useEffect(() => {
        if(setIsLoading === null) return;

        const page = window.location.pathname.split('/').pop();
        const loggedInSet = ["login.html", "register.html"];
        const loggedOutSet = ["account.html" , "admin.html" , "choose_module.html", "dashboard.html" , "module.html" , "test.html"];

        const check = async () => {
            if(loggedIn && loggedInSet.includes(page)){
                window.location.replace("/pages/dashboard.html");
                return;
            }
            if(!loggedIn && loggedOutSet.includes(page)){
                window.location.replace("/pages/home.html");
                return;
            }
            setIsLoading(false);
        }
        void check();
    }, [loggedIn, setIsLoading]);
}

