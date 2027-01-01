import {useEffect} from "react";

export function usePanel(isLoadingStatus, isLoadingRedirect, setUsers){
    useEffect(() => {
        if(isLoadingRedirect || isLoadingStatus || !setUsers) return;
        let cancelled = false;
         const load = async () => {
             const response = await fetch("/api/admin-list", {
                 method: "POST",
                 headers: {
                     "Content-Type": "application/json"
                 }
             });

             if(!response.ok){
                 window.location.replace("/pages/errors/401.html");
             }

             const data = await response.json();
             if(cancelled) {
                 window.location.replace("/pages/errors/500.html");
             }
             setUsers(data);
        }

        void load();
         return () => {cancelled = true;}
    }, [isLoadingStatus, isLoadingRedirect, setUsers]);
}