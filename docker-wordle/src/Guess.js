export default function Guess({lettersArr}) {
    return (
        <div className="guess_container">
            {lettersArr.map((letter, index) => (
                <div key={index} className={`guess_letter ${letter.status}`}>{letter.value}</div>
            ))}
        </div>
    )
}
