import {useEffect, useState} from "react";

export function useModule(
    isLoadingRedirect,
    isLoadingStatus,
    setAccessKeys,
    setModuleData,
    setMaxLessonNumber
) {
    const [moduleName, setModuleName] = useState(null);

    useEffect(() => {
        if (
            !setModuleData ||
            !setAccessKeys ||
            !setMaxLessonNumber ||
            isLoadingRedirect ||
            isLoadingStatus
        ) {
            return;
        }

        const params = new URLSearchParams(window.location.search);
        const name = params.get("name");

        if (!name) {
            window.location.replace("/pages/errors/401.html");
            return;
        }

        if (!["html", "css", "js"].includes(name)) {
            console.log("nie ma name!");
            // window.location.replace("/pages/errors/500.html");
            return;
        }

        let cancelled = false;

        const load = async () => {
            try {
                const response = await fetch("/api/get-module", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ name }),
                });

                if (!response.ok) {
                    console.log("backend poszedł");
                    // window.location.replace("/pages/errors/500.html");
                    return;
                }

                const data = await response.json();

                if(cancelled) return;

                console.log(data);
                setModuleName(name);
                setMaxLessonNumber(data.maxLesson);
                setModuleData(data.moduleData);
                setAccessKeys(data.accessKeys);
            } catch {
                if (!cancelled) {
                    console.log("cancelled!");
                    // window.location.replace("/pages/errors/500.html");
                }
            }
        };

        void load();

        return () => {
            cancelled = true;
        };
    }, [
        isLoadingRedirect,
        isLoadingStatus,
        setAccessKeys,
        setModuleData,
        setMaxLessonNumber,
    ]);

    return moduleName;
}

export function useLesson(lessonNumber, accessKeys, moduleData, setCurrentLesson){
    useEffect(()=> {
        if(!accessKeys  || !moduleData || !setCurrentLesson ) return;
        const lessonKey = accessKeys[lessonNumber - 1];
        if(!lessonKey) return;
        setCurrentLesson(moduleData[lessonKey]);
    }, [lessonNumber, accessKeys, moduleData, setCurrentLesson]);
}

export function useProgress(){

}