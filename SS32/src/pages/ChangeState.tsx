import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../store/store";
import { changeCompany } from "../store/reducer/companySlice";

export default function ChangeState() {
  const companyName = useSelector((state: RootState) => state.company.name);
  const dispatch = useDispatch<AppDispatch>();

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h1>{companyName}</h1>
      <button
        onClick={() => dispatch(changeCompany())}
        style={{ padding: "8px 16px", cursor: "pointer" }}
      >
        Change state
      </button>
    </div>
  );
}