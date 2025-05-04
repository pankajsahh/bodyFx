import { createStore, applyMiddleware } from "redux";
// import thunk from "redux-thunk";
import logger from "redux-logger";
import createRootReducer from "./root-reducer";

// const isClient = typeof window !== "undefined";

export default (history, initialState = {}) => {
  // const middlewares = [thunk];

  // if (isClient && process.env.NODE_ENV !== "production") {
  //   middlewares.push(logger);
  // }

  const store = createStore(
    createRootReducer(history),
    initialState,
    applyMiddleware(logger)
  );
  return store;
};
