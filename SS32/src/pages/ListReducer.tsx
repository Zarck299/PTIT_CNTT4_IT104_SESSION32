import { useSelector } from "react-redux";
import type { RootState } from "../store/store";
export default function ListUser() {
  const users = useSelector((state: RootState) => state.listUser);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Danh sách User</h2>
      <table border={1} cellPadding={8} style={{ borderCollapse: "collapse", width: "100%" }}>
        <thead>
          <tr>
            <th>Id</th>
            <th>Tên</th>
            <th>Giới tính</th>
            <th>Ngày sinh</th>
            <th>Địa chỉ</th>
            <th>Chức năng</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u: any) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.userName}</td>
              <td>{u.gender}</td>
              <td>{u.dateBirth}</td>
              <td>{u.address}</td>
              <td>
                <button
                  style={{ marginRight: "5px" }}
                  onClick={() => alert("Sửa user " + u.id)}
                >
                  Sửa
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
