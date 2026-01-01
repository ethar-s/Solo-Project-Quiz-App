export default function FirstPage(props) {
    return (
        <>
            <section className="first-page">
                <h1>Quizzical</h1>
                <button onClick={props.startQuiz} className="start-btn">Start quiz</button>
            </section>
        </>
    )
}