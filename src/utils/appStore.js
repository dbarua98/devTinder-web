import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./userSlice";

const stateLogger = (store) => (next) => (action) => {
  console.debug("[redux] action", action.type, action.payload);
  const result = next(action);
  // Snapshot the state so later updates don't change what you see in the console
  console.debug("[redux] state", JSON.parse(JSON.stringify(store.getState())));
  return result;
};

const appStore = configureStore({
  reducer: {
    user: userReducer,
  },
  middleware: (getDefault) =>
    import.meta.env.DEV ? getDefault().concat(stateLogger) : getDefault(),
  devTools: true,
});

export default appStore;