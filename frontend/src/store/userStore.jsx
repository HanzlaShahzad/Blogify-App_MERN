import { combineReducers, configureStore } from "@reduxjs/toolkit";
import userReducer from "../Slices/getDataSlice";
import postReducer from "../Slices/postDataSlice";
import { persistReducer, persistStore } from "redux-persist";
import storage from "redux-persist/lib/storage";
import blogReducer from "../Slices/getPostData";
const multipleReducers = combineReducers({
  post: postReducer,
  user: userReducer,
  blog: blogReducer,
});

const obj = {
  key: "root",
  storage,
};

const persistData = persistReducer(obj, multipleReducers);

export const store = configureStore({
  reducer: persistData,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ["persist/PERSIST", "persist/REHYDRATE"],
      },
    }),
});

export const persistor = persistStore(store);
