import { configureStore, combineSlices } from "@reduxjs/toolkit";
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from "redux-persist";
import storage from "redux-persist/lib/storage"; // defaults to localStorage for web

import personalInfoReducer from "./slices/personalInfoSlice";
import familyInfoReducer from "./slices/familyInfoSlice";
import situationReducer from "./slices/situationSlice";

// Combine all reducers
const rootReducer = combineSlices({
  personalInfo: personalInfoReducer,
  familyInfo: familyInfoReducer,
  situations: situationReducer,
});

// Persist configuration
const persistConfig = {
  key: "root", // key for localStorage
  version: 1,
  storage, // use localStorage
  whitelist: ["personalInfo", "familyInfo", "situations"],
};

// Create a persisted reducer
const persistedReducer = persistReducer(persistConfig, rootReducer);

// Configure store with persisted reducer
export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore these action types from redux-persist
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

// Create persistor
export const persistor = persistStore(store);

export default store;
