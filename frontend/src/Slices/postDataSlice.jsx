import { createSlice } from "@reduxjs/toolkit";
import postData from "../Thunks/postDataThunk";

const initialState = {
  data: [],
  pending: false,
  error: false,
};

const postDataSlice = createSlice({
  name: "post",
  initialState,

  extraReducers: (builder) => {
    builder.addCase(postData.fulfilled, (state, action) => {
      state.pending = false;
      state.data = action.payload;
      state.error = false;
      console.log("sliceData====>: ", action.payload);
    });
    builder.addCase(postData.pending, (state) => {
      state.pending = true;
      state.error = false;
    });
    builder.addCase(postData.rejected, (state, action) => {
      state.error = action.payload?.message || true;
      state.pending = false;
    });
  },
});

export default postDataSlice.reducer;
