import StatsLine from "./StatsLine"

function Statistics({good, bad, neutral, total, average, positive_percentage}){
    if(total === 0){
        return(
            <p>No feedback given</p>
        )
    }
    return(
        <>
            <StatsLine text="good" value={good} />
            <StatsLine text="neutral" value={neutral} />
            <StatsLine text="bad" value={bad} />
            <StatsLine text="total" value={total} />
            <StatsLine text="average" value={average} />
            <StatsLine text="positive" value={`${positive_percentage.toFixed(1)}%`} />
        </>
    )
}

export default Statistics