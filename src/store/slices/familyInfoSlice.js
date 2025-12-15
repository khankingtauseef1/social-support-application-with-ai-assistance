import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  maritalStatus: "",
  dependents: "",
  employmentStatus: "",
  monthlyIncome: "",
  housingStatus: "",
};

export const familyInfoSlice = createSlice({
  name: "familyInfo",
  initialState,
  reducers: {
    // Reset the form to initial state
    resetFamilyInfo: () => initialState,
    // Set the whole state at once
    setFamilyInfo: (state, action) => {
      return { ...state, ...action.payload };
    },
  },
});

export const { resetFamilyInfo, setFamilyInfo } = familyInfoSlice.actions;

export default familyInfoSlice.reducer;
