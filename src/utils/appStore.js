import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./userSlice";
import feedReducer from "./feedSlice";
import connectionReducer from "./conectionSlice";
import requestReducer from "./requestSlice";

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
    feed: feedReducer,
    connections: connectionReducer,
    requests: requestReducer,
  },
  middleware: (getDefault) =>
    import.meta.env.DEV ? getDefault().concat(stateLogger) : getDefault(),
  devTools: true,
});

export default appStore;