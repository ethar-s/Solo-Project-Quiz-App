import FirstPage from "./components/FirstPage.jsx"
import SecondPage from "./components/SecondPage"
import {useState, useEffect, useRef} from "react"


export default function App () {
    const [questions, setQuestions] = useState([])
    const [pageToLoad , setPageToLoad] = useState([true,false,false])
    const [answers, setAnswers] = useState([])
    const [sumbittedAnswers, setSumbittedAnswers] = useState({})
    
    const firstPage = pageToLoad[0] && !pageToLoad[1] && !pageToLoad[2]
    const secondPage = !pageToLoad[0] && pageToLoad[1] && !pageToLoad[2]
    const thirdPage = !pageToLoad[0] && !pageToLoad[1] && pageToLoad[2]
    const ref = useRef(null)
    
    async function loadQuestions() {
        const res = await fetch("https://opentdb.com/api.php?amount=5")
        const data = await res.json()
        setQuestions(data.results)
    }

    
    useEffect(()=>{
        async function load(){
            loadQuestions()
        }
        load()
    },[])
    
    useEffect(()=>{
        setAnswers(createAnswers(questions))
    }, [questions])
    
    
    function submitAnswer() {
        setPageToLoad([false,false,true])
    }
    
    
    function startQuiz() {
        setPageToLoad([false,true,false])
    }
    
    function createAnswers(questions) {
        const questionsArray = Object.values(questions);

        return questionsArray.map(question => {
            const answers = [
                question.correct_answer,
                ...question.incorrect_answers
            ];
            return shuffleArray(answers);
        });
    }

    
    function checked(e) {
        const idArray = e.target.id.split("+")
        setSumbittedAnswers(prev => (
            {...prev,
            [idArray[3]]:idArray[2]
            }
        ))
    }
    function shuffleArray(arr) {
        
        const newArr = [...arr]; // copy to avoid mutation
        for (let i = newArr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
        }
        
        return newArr;
    }
    
    function playAgain(){
        setSumbittedAnswers({})
        setPageToLoad([false,true,false])
        loadQuestions()
    }


    return (
        <>
            {firstPage && <FirstPage key="1" startQuiz={startQuiz} />}
            {(secondPage || thirdPage) && <SecondPage sumbittedAnswers={sumbittedAnswers} submitAnswer={submitAnswer} key="2" questions={questions} answers={answers} checked={checked} ref={ref} thirdPage={thirdPage} secondPage={secondPage} playAgain={playAgain}   />}
        </>
    )
} 