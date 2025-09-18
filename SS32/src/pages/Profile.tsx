import { useSelector } from "react-redux";
import type { RootState } from "../store/store";

export default function Profile() {
  const user = useSelector((state: RootState) => state.profile);

  return (
    <div className="container mt-4">
      <h2>Thông tin cá nhân</h2>
      <p><strong>Id:</strong> {user.id}</p>
      <p><strong>Họ và tên:</strong> {user.userName}</p>
      <p><strong>Giới tính:</strong> {user.gender}</p>
      <p><strong>Ngày sinh:</strong> {user.dateBirth}</p>
      <p><strong>Địa chỉ:</strong> {user.address}</p>
    </div>
  );
}