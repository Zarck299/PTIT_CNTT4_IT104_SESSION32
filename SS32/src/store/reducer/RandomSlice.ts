import { createSlice } from "@reduxjs/toolkit";
import type {PayloadAction} from "@reduxjs/toolkit";
interface RandomState {
  numbers: number[];
}

const initialState: RandomState = {
  numbers: [],
};

const randomSlice = createSlice({
  name: "random",
  initialState,
  reducers: {
    addNumber: (state, action: PayloadAction<number>) => {
      state.numbers.push(action.payload);
    },
  },
});

export const { addNumber } = randomSlice.actions;
export default randomSlice.reducer;