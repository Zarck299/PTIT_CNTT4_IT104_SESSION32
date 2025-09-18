import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../store/store";
import { addNumber } from "../store/reducer/RandomSlice";

export default function RandomNumber() {
  const dispatch = useDispatch<AppDispatch>();
  const numbers = useSelector((state: RootState) => state.random.numbers);
  const generateNumber = () => {
    const random = Math.floor(Math.random() * 100) + 1;
    dispatch(addNumber(random));
  };

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <button
        onClick={generateNumber}
        style={{
          padding: "10px 20px",
          fontSize: "16px",
          cursor: "pointer",
          marginBottom: "10px",
        }}
      >
        Generate Random Number
      </button>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {numbers.map((num, index) => (
          <li key={index} style={{ fontSize: "18px" }}>
            {num}
          </li>
        ))}
      </ul>
    </div>
  );
}