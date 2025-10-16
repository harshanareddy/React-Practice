import { useState } from "react";

function App() {
  let [name, setName] = useState("Harshana");

  const changeName = () =>{
    setName("Harshana Reddy");
  }


  return(
    <>
      <p>{name}</p>
      <button onClick={changeName}>click here</button>
    </>
    
  )
}

export default App
