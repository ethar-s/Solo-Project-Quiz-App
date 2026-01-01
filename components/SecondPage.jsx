import { Fragment } from 'react';
import he from "he"
import clsx from 'clsx';

export default function SeconodPage(props) {
    const checkAnswer = Object.keys(props.sumbittedAnswers).length === props.questions.length
    let count = 0
    if (props.thirdPage) {
        for (const[key,value] of Object.entries(props.sumbittedAnswers)){
            if (String(key).toLowerCase()==String(value).toLowerCase()){
                count = count + 1
            }
        }
    }
    const questionElements = props.questions.map((questionObj, index) => {
        const answersElements = props.answers[index].map((answerEl, i) => {
            
            
            let correctAnswer = ""
            let wrongAnswer = ""
            const toDisable = clsx({"to-disable":props.thirdPage})
            for (const[key,value]of Object.entries(props.sumbittedAnswers)) {
                
                if (String(key).toLowerCase()==String(answerEl).toLowerCase()
                && String(answerEl).toLowerCase()!=String(value).toLowerCase()){
                        wrongAnswer = clsx({"wrong-answer":props.thirdPage})
                }
                if (String(key).toLowerCase()==String(answerEl).toLowerCase()
                && String(answerEl).toLowerCase()==String(value).toLowerCase()){
                        correctAnswer = clsx({"correct-answer":props.thirdPage})
                }
            }
            
            const style = `label-btn ${toDisable} ${wrongAnswer} ${correctAnswer}`
            return (
                <Fragment  key={`${questionObj.question}+${index}+${i}`}>  
                    <input
                        type="radio"
                        className="radio-answer"
                        value={answerEl}
                        id={`${index}+${i}+${answerEl}+${questionObj.correct_answer}`}
                        key={`${index}+${i}`}
                        name={questionObj.question}
                        ref={props.ref}
                        onClick={props.checked}
                        //disabled={props.thirdPage && !toNotDisable}
                    />
                    <label 
                        key={`${questionObj.question}+${index}+${i}`}
                        className={style}
                        htmlFor={`${index}+${i}+${answerEl}+${questionObj.correct_answer}`}>{he.decode(answerEl)}
                    </label>
                </ Fragment>
            )
        })
        return (
            <div className="question-end" key={`${questionObj.question}+${index}`}>
                <h2 key={questionObj.question}>{he.decode(questionObj.question)}</h2>
                <div>
                    {answersElements}
                </div>
            </div>
        )
    })
    
    return (
        <div className="section-2">
            <div className="second-page">{questionElements}</div>
            {props.secondPage && <button onClick={()=>{
                if(checkAnswer){
                    props.submitAnswer()
                }
            }}  className="start-btn">Check answers</button>}
            {props.thirdPage && 
            <div className="score-play-again">
                <p className="score">You scored {count}/{Object.keys(props.sumbittedAnswers).length} correct answers</p>
                {<button className="play-again" onClick={props.playAgain}>Play again</button>}
            </div>}
        </div>
    )
}