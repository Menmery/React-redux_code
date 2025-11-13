import { useDispatch, useSelector } from "react-redux"
import { increment, decrement, addToNum } from "./store/modules/counterStore"
import { fetchChannelList } from '../src/store/modules/channelStore'
import { useEffect } from "react"

function App() {
  // 这里的state.counter就是index里的
  const { count } = useSelector(state => state.counter)
  const { channelList } = useSelector(state => state.channel)
  // 调用的方法
  const dispatch = useDispatch()
  useEffect(() => {
    dispatch(fetchChannelList())
  }, [dispatch])
  return (
    <div>
      <button onClick={() => dispatch(decrement())}>-</button>
      {count}
      <button onClick={() => dispatch(increment())}>+</button>
      <button onClick={() => dispatch(addToNum(10))}>addTo10</button>
      <button onClick={() => dispatch(addToNum(20))}>addTo20</button>
      <ul>
        {channelList.map(item => <li key={item.id}>{item.name}</li>)}
      </ul>
    </div>
  );
}

export default App;
