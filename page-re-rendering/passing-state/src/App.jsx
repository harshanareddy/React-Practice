import { useState } from 'react'
import Display from './Display';
import Button from './Button';

function App() {
  let [name, setName] = useState("Harshana");

  const changeName = () => {
    setName("Harshana Reddy Gillala");
  }

  const resetName = () => {
    setName("Harshana");
  }

  return (
    <>
      <Display name = {name} />
      <Button onClick = {changeName} title = "Change Name"/>
      <Button onClick = {resetName} title = "Reset Name" />
      
    </>
  )
}

export default App
