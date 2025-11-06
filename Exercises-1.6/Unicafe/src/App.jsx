import { useState } from 'react'
import Button from "./Button.jsx"
import Statistics from './Statistics.jsx'

function App() {
  
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)
  let total = good+neutral+bad
  let average = total === 0 ? 0 : (good - bad)/total
  let positive_percentage = total === 0 ? 0 : ((good/total)*100)

  const updateGCount = () => {
    setGood(good+1)
  }

  const updateNCount = () => {
    setNeutral(neutral+1)
  }

  const updateBCount = () => {
    setBad(bad+1)
  }

  return (
    <>
      <h3>Feedback forum</h3>
      <Button onClick={updateGCount} text = "Good" />
      <Button onClick={updateNCount} text = "Neutral" />
      <Button onClick={updateBCount} text = "Bad" />
      <h3>statistics</h3>
      <Statistics good={good} bad={bad} neutral={neutral} total={total} average={average} positive_percentage={positive_percentage} />
    </>
  )
}

export default App
