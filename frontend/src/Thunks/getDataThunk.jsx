import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8000",
});

const getData = createAsyncThunk(
  "/getData",
  async ({ email, password }, thunkAPI) => {
    try {
      console.log("request --->", email);
      const response = await api.post("/user/signin", { email, password });
      console.log("API DATA: ", response.data);
      return response.data;
    } catch (error) {
      console.log("getData error==========>", error);
      return thunkAPI.rejectWithValue(
        error.response?.data || "An unexpected error occurred",
      );
    }
  },
);

export default getData;
