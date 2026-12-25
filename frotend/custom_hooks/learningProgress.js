import {useEffect, useState} from "react";

function useLatestLesson(setLatestLesson){
    const [isLoading, setIsLoading] = useState(true);
    useEffect(() => {
        const load = async () => {
            const response = await fetch("/api/get_latest_lesson");

            if(response.status !== 200){
                console.log("problem with downloading progress \n");
                const err = await response.json();
                console.log(err.message);
            }

            const data = await response.json();
            if(data) setLatestLesson(data);
            setIsLoading(false);
        }

        void load();
    });
    return isLoading;
}

function useModulesProgress(setModuleProgress){
    const [isLoading, setIsLoading] = useState(true);
    useEffect(() => {
        const load = async () => {
            const response = await fetch("/api/get_latest_progress");

            if(response.status !== 200){
                console.log("problem with downloading progress \n");
                const err = await response.json();
                console.log(err.message);
            }

            const data = await response.json();
            if(data) setModuleProgress(data);
            setIsLoading(false);
        }

        void load();
    });
    return isLoading;
}