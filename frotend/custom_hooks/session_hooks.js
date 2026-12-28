import {useEffect, useState} from "react";

export const useLoginStatus = (setLoginStatus) => {
    const [isLoading, setLoading] = useState(true);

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
               setLoading(false);
               const err = await response.json();
               console.log(err?.message ,err?.status || 500);
               return;
           }
           const data = await response.json();
           setLoginStatus(data.loggedIn);
           setLoading(false);
        }
        void load();
    });
    return isLoading;
}