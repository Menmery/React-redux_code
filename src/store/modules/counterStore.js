import { createSlice } from "@reduxjs/toolkit"

const counterStore = createSlice({
  name: 'counter',
  // 初始化仓库
  initialState: {
    count: 0
  },
  // 修改状态方法
  reducers: {
    increment(state) {
      state.count++
    },
    decrement(state) {
      state.count--
    },
    addToNum(state, action) {
      state.count = action.payload
    }
  }
})

// 解构出来actionCreater函数
const { increment, decrement, addToNum } = counterStore.actions
// 获取reducer
const reducer = counterStore.reducer

// 按需导出actionCreater
export { increment, decrement, addToNum }
// 导出reducer
export default reducer