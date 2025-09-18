import { combineReducers } from "redux";
import { reducerCounter } from "./ReducerCount";
import { reducerStudents } from "./ReducerStudent";
import {userReducer} from "./Profile"
import { listStudents } from "./ListReducer";
import randomReducer from "./RandomSlice"; 
import companyReducer from "./companySlice"; 
import toggleTheme from "./themeSlice";
import authReducer from "./authSlice";
const rootReducer = combineReducers({
  counter: reducerCounter,
  students: reducerStudents,
  profile: userReducer,
  listUser: listStudents,
  random: randomReducer,
  change: companyReducer,
  theme: toggleTheme,
  auth: authReducer,
});