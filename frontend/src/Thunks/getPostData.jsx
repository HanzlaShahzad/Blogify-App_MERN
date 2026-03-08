import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8000",
});

const getPostData = createAsyncThunk(
  "blog/getBlogData",
  async (_, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("token");
      const res = await api.get("/blog/get-blog", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      console.log("getthunkData=======>", res.data);
      return res.data;
    } catch (error) {
      console.log("postData error=========>", error);
      return rejectWithValue(error.response?.data || error.message);
    }
  },
);

export default getPostData;
