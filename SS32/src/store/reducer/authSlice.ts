import { createSlice } from "@reduxjs/toolkit";
import type {PayloadAction} from "@reduxjs/toolkit";
interface User {
  email: string;
  password: string;
}

interface AuthState {
  registeredUser: User | null;
  loggedInUser: User | null; 
}

const initialState: AuthState = {
  registeredUser: null,
  loggedInUser: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    register: (state, action: PayloadAction<User>) => {
      state.registeredUser = action.payload;
    },
     login: (state, action: PayloadAction<User>) => {
      state.loggedInUser = action.payload;
    },
    logout: (state) => {
      state.loggedInUser = null;
    },
  },
});

export const { register, login, logout } = authSlice.actions;
export default authSlice.reducer;
