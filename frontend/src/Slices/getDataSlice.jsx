import { createSlice } from "@reduxjs/toolkit";
import getData from "../Thunks/getDataThunk";

const userSclice = createSlice({
  name: "user",
  initialState: {
    data: null,
    token: null,
    pending: false,
    error: false,
    success: false,
  },
  reducers: {
    logout: (state) => {
      state.data = null;
      state.token = null;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(getData.fulfilled, (state, action) => {
      state.data = action.payload.user;
      state.token = action.payload.token;
      console.log("payload======>", action.payload.user);
      localStorage.setItem("token", action.payload.token);
      console.log("token======>", action.payload.token);
      state.pending = false;
      state.success = true;
      state.error = false;
    });
    builder.addCase(getData.pending, (state) => {
      state.pending = true;
      state.success = false;
    });
    builder.addCase(getData.rejected, (state) => {
      state.error = true;
      state.pending = false;
    });
    builder.addCase("reset", (state) => {
      state.pending = false;
      state.success = false;
      state.error = false;
    });
  },
});
export const { logout } = userSclice.actions;
export default userSclice.reducer;
