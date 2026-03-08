import { createSlice } from "@reduxjs/toolkit";
import getPostData from "../Thunks/getPostData";

const getPostDataSlice = createSlice({
  name: "blog",
  initialState: {
    data: [],
    pending: false,
    error: false,
  },

  extraReducers: (builder) => {
    builder.addCase(getPostData.fulfilled, (state, action) => {
      state.pending = false;
      state.data = action.payload;
      state.error = false;
      console.log("sliceData====>: ", action.payload);
    });
    builder.addCase(getPostData.pending, (state) => {
      state.pending = true;
      state.error = false;
    });
    builder.addCase(getPostData.rejected, (state, action) => {
      state.error = action.payload?.message || true;
      state.pending = false;
    });
  },
});

export default getPostDataSlice.reducer;
