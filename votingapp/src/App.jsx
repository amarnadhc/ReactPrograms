import { useEffect } from "react"
import { useState } from "react"


function App() {
const[c1 , setc1] = useState(0)
const[c2 , setc2] = useState(0)
const[c3 , setc3] = useState(0)

const[leader, setleader] = useState('')


useEffect(
  () => {
    if (c1 > c2 && c1 > c3)
  setleader('Candidate 1')
else if (c2 > c3 && c2 > c1)
  setleader('Candidate 2')
else if (c3 > c1 && c3 > c2)
  setleader('Candidate 3')
else
  setleader('NO ONE')
  }
  ,
  [c1,c2,c3]
)

  return (
    <>
      <h1>VOTING APP!</h1>
      <button onClick={() => setc1(c1+1)}>
        Vote for Candidate 1
      </button>
      <br></br><br></br>
      <button onClick={() => setc2(c2+1)}>
        Vote for Candidate 2
      </button>
      <br></br><br></br>
      <button onClick={() => setc3(c3+1)}>
        Vote for Candidate 3
      </button>

      <h3> Votes of Candidate 1: {c1} </h3>
      <h3> Votes of Candidate 2: {c2} </h3>
      <h3> Votes of Candidate 3: {c3} </h3>

      <h2>Current Leader : {leader}</h2>
    </>
  )
}

export default App
