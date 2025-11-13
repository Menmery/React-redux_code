import { useDispatch, useSelector } from "react-redux"
import { increment, decrement } from "./store/modules/counterStore"

function App() {
  // 这里的state.counter就是index里的
  const { count } = useSelector(state => state.counter)
  // 调用的方法
  const dispatch = useDispatch()
  return (
    <div>
      <button onClick={() => dispatch(decrement())}>-</button>
      {count}
      <button onClick={() => dispatch(increment())}>+</button>
    </div>
  );
}

export default App;
