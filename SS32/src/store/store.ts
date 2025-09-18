import { createStore, combineReducers } from "redux";
import { reducerCounter } from "./reducer/ReducerCount";
import { userReducer } from "./reducer/Profile";
import { listStudents } from "./reducer/ListReducer";
import { numberCount } from "./reducer/NumberCount";
import randomReducer from "./reducer/RandomSlice";
import companyReducer from "./reducer/companySlice";
import themeReducer from "./reducer/themeSlice";
import authSlice from "./reducer/authSlice";
const rootReducer = combineReducers({
  counter: reducerCounter,
  profile : userReducer,
  listUser: listStudents,
  numberCount: numberCount,
  random: randomReducer,
  company: companyReducer,
  theme: themeReducer,
  auth: authSlice,
});
export type RootState = ReturnType<typeof rootReducer>;
const store = createStore(rootReducer);
export type AppDispatch = typeof store.dispatch;
export default store;
