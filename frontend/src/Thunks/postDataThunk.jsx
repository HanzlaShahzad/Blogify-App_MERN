import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8000",
});

const postData = createAsyncThunk(
  "postData",
  async (formData, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("token");

      console.log("thunkData=======>", formData);
      const res = await api.post("/blog/new-blog", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      return res.data.blog;
    } catch (error) {
      console.log("postData error=========>", error);
      return rejectWithValue(error.response?.data || error.message);
    }
  },
);

export default postData;
