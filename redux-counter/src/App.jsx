import { useSelector, useDispatch } from "react-redux"
import { decrement, increment } from "./counter"

function App() {

  const count = useSelector((state) => state)
  const dispatch = useDispatch()
  return (
    <>
      <h1>Counter App!</h1>
      <h3>Counter : { count }</h3>

      <button onClick={() => dispatch(decrement())}>
        - 
      </button>
      <button onClick={() => dispatch(increment())}>
        +
      </button>
    </>
  )
}

export default App
