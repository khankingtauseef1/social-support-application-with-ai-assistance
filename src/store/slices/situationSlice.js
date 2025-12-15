import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  financialSituation: "",
  employmentCircumstances: "",
  reasonForApplying: "",
};

export const situationSlice = createSlice({
  name: "situations",
  initialState,
  reducers: {
    // Reset the form to initial state
    resetSituation: () => initialState,
    //Set the whole state at once
    setSituation: (state, action) => {
      return { ...state, ...action.payload };
    },
  },
});

export const { resetSituation, setSituation } = situationSlice.actions;

export default situationSlice.reducer;
