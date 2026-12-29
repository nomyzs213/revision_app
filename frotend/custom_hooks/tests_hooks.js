import {useEffect} from "react";

export default function useTestData(isLoadingLoginStatus ,isLoadingRedirect, setTestData){
    if(isLoadingRedirect || isLoadingLoginStatus) return;

    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        if(params.size !== 3){
            console.log("nie można wczytać strony z brakującymi parametrami!");
        }
        const timeLimit = params.get("timeLimit");
        const moduleName = params.get("moduleName");
        const questionsAmount = params.get("questionsAmount");

        const load = async () => {
            const response = await fetch("/api/start-test", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    timeLimit: timeLimit,
                    moduleName: moduleName,
                    questionsAmount: questionsAmount
                })
            });
            if(!response.ok){
                window.location.replace("/pages/errors/500.html");
                return;
            }
            const data = await response.json();
            if(!data?.timeLimit || !data?.questions || !data?.questionsAmount){
                window.location.replace("/pages/errors/500.html");
                return;
            }
            setTestData(data);
        }
        void load();

    }, [isLoadingLoginStatus, isLoadingRedirect]);

}