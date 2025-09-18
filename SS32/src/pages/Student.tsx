import { useSelector } from 'react-redux';
export default function Student() {
    const result = useSelector((data: any)=>{
        console.log("data", data);
        return data.student.users
    })
  return (
    <div>
      <h1>Trang quản lí sinh viên</h1>
      <ul>
        {result.map((item: any, index: number)=>{
            return <li key={item.index}>{item.name}</li>
        })}
      </ul>
    </div>
  )
}
