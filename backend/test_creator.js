import {jsQuestions} from "./module_questions/js_questions.js";
import {cssQuestions} from "./module_questions/css_questions.js";
import {htmlQuestions} from "./module_questions/html_questions.js";


export class TestCreator{
    constructor(questionsAmount, moduleName) {
        if (!['html' , 'css' , 'js' , "mix"].includes(moduleName) ) {
            throw new Error(`invalid test parameter - moduleName: ${typeof moduleName} should be a string of content html, css or js`);
        }
        if (![15, 30, 45, 60].includes(questionsAmount)) {
            throw new Error(`invalid test parameter - questionAmount: ${typeof questionsAmount}`);
        }
        this.questionsAmount = questionsAmount;
        this.moduleName = moduleName;
    }

    #shuffleQuestions(questionsList){
        return questionsList.map(q => {
            q.answers = fisherYatesShuffle(q.answers);
            return q;
        });
    }

    #getUniqueQuestions(questionsList ,amount){
        const usedQuestions = [];
        const uniqueQuestions = [];
        while(uniqueQuestions.length < amount){
            const randomIndex = Math.floor(Math.random() * questionsList.length);
            const question = questionsList[randomIndex]
            if(!usedQuestions.includes(question.id)){
                usedQuestions.push(question.id);
                uniqueQuestions.push(question);
            }
        }
        return uniqueQuestions;
    }

    generate(){
        let allQuestions = [];
        let uniqueQuestions, shuffledQuestions;
        if(this.moduleName === "mix"){
            const equalAmountOfQuestions = this.questionsAmount / 3;
            for(const list of [htmlQuestions, cssQuestions, jsQuestions]){
                uniqueQuestions = this.#getUniqueQuestions(list, equalAmountOfQuestions);
                shuffledQuestions = this.#shuffleQuestions(uniqueQuestions);
                allQuestions.push(...shuffledQuestions);
            }
            this.allQuestions = allQuestions;
            return allQuestions;
        }
        switch(this.moduleName){
            case "html":
                uniqueQuestions = this.#getUniqueQuestions(htmlQuestions, this.questionsAmount);
                shuffledQuestions = this.#shuffleQuestions(uniqueQuestions);
                allQuestions.push(...shuffledQuestions);
                break;
            case "css":
                uniqueQuestions = this.#getUniqueQuestions(cssQuestions, this.questionsAmount);
                shuffledQuestions = this.#shuffleQuestions(uniqueQuestions);
                allQuestions.push(...shuffledQuestions);
                break;
            case "js":
                uniqueQuestions = this.#getUniqueQuestions(jsQuestions, this.questionsAmount);
                shuffledQuestions = this.#shuffleQuestions(uniqueQuestions);
                allQuestions.push(...shuffledQuestions);
                break;
            default:
                throw new Error("invalid module name");
        }
        this.allQuestions = allQuestions;
        return allQuestions;
    }

    filterCorrectAnswerTags() {
        if (!this.allQuestions) {
            throw new Error("there are no questions to filter!");
        }

        return this.allQuestions.map(q => {
            return {
                id: q.id,
                question: q.question,
                answers: q.answers.map(a => {
                    return {
                        number: a.number,
                        text: a.text
                    };
                })
            };
        });
    }
}


// Fisher-Yates Shuffle nie ogarniam w 100% ale ufam geeksforgeeks.org

function fisherYatesShuffle(array) {

    // Iterate over the array in reverse order
    for (let i = array.length - 1; i > 0; i--) {

        // Generate Random Index
        const j = Math.floor(Math.random() * (i + 1));

        // Swap elements
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}
