import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  name: "",
  nationalId: "",
  phone: "",
  email: "",
  dateOfBirth: "",
  gender: "",
  address: "",
  city: "",
  state: "",
  country: "",
};

export const personalInfoSlice = createSlice({
  name: "personalInfo",
  initialState,
  reducers: {
    // Reset the form to initial state
    resetPersonalInfo: () => initialState,
    // Set the whole state at once
    setPersonalInfo: (state, action) => {
      return { ...state, ...action.payload };
    },
  },
});

export const { resetPersonalInfo, setPersonalInfo } = personalInfoSlice.actions;

export default personalInfoSlice.reducer;
