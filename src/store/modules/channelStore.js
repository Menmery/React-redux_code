import { createSlice } from "@reduxjs/toolkit"
import axios from "axios"

const channelStore = createSlice({
  name: 'channel',
  initialState: {
    channelList: []
  },
  reducers: {
    setChannelList(state, action) {
      state.channelList = action.payload
    }
  }
})

const { setChannelList } = channelStore.actions
// 异步请求部分
// 由于函数返回的是dispatch，所以在组件中用dispatch调用
const fetchChannelList = () => {
  // Thunk middleware 自动注入 dispatch 使其能使用dispatch
  // 这个函数可以看为一个action
  return async (dispatch) => {
    const res = await axios.get('http://geek.itheima.net/v1_0/channels')
    dispatch(setChannelList(res.data.data.channels))
  }
}

export { fetchChannelList }

export { setChannelList }

const reducer = channelStore.reducer

export default reducer