import  { useDispatch, useSelector } from 'react-redux'
export default function Counter() {
  const result:any = useSelector((data:any) =>{
      console.log("data", data);
      return data.counter;
  })
  const dispatch = useDispatch()
  const increase = ()=>{
      dispatch({
      type: "INCREAMENT"
      })
  }
  const decrease = ()=>{
    dispatch({
      type: "DECREASEMENT"
    })
  }
  return (
    <div>
      <h1>Ung dung Counter Reducer</h1>
      <p>gia tri: {result.count}</p>
      <button onClick={increase}>tăng</button>
      <button onClick={decrease}>giảm</button>
    </div>
  )
}


