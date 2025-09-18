import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../store/store";
import { toggleTheme } from "../store/reducer/themeSlice";

export default function ThemeToggle() {
  const dispatch = useDispatch<AppDispatch>();
  const mode = useSelector((state: RootState) => state.theme.mode);

  const handleChange = () => {
    dispatch(toggleTheme());
  };

  return (
    <div
      style={{
        backgroundColor: mode === "light" ? "#fff" : "#000",
        color: mode === "light" ? "#000" : "#fff",
        padding: "20px",
        textAlign: "center",
      }}
    >
      <label>
        <input
          type="checkbox"
          checked={mode === "dark"}
          onChange={handleChange}
        />
        {mode === "light" ? " Sáng" : " Tối"}
      </label>
    </div>
  );
}
