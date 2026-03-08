import { useState } from "react";
import { useDispatch } from "react-redux";
import postData from "../Thunks/postDataThunk";
import { useNavigate } from "react-router";

export default function Blog() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [file, setFile] = useState(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("formDataBlog===>", title, body, file);

    const formData = new FormData();

    formData.append("title", title);
    formData.append("body", body);
    formData.append("coverImage", file);

    dispatch(postData(formData));

    setTitle("");
    setBody("");
    setFile(null);
  };

  return (
    <div className="h-auto py-3 flex items-center justify-center bg-gray-100 p-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white w-full max-w-lg p-8 rounded-2xl shadow-lg"
      >
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          Create Post
        </h2>
        {/* Title */}
        <div className="mb-5">
          <label className="block text-gray-700 font-medium mb-2">Title</label>
          <input
            type="text"
            value={title}
            name="title"
            onChange={(e) => setTitle(e.target.value)}
            required
            placeholder="Enter post title"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        {/* Body */}
        <div className="mb-5">
          <label className="block text-gray-700 font-medium mb-2">Body</label>
          <textarea
            rows="4"
            value={body}
            name="body"
            onChange={(e) => setBody(e.target.value)}
            required
            placeholder="Write your content here..."
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
          ></textarea>
        </div>
        {/* File Upload */}
        <div className="mb-6">
          <label className="block text-gray-700 font-medium mb-2">
            Upload File
          </label>
          <input
            type="file"
            name="coverImage"
            onChange={(e) => setFile(e.target.files[0])}
            className="w-full text-gray-600 cursor-pointer"
          />
        </div>
        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-200"
        >
          Submit
        </button>
        <p
          onClick={() => navigate("/")}
          className="text-blue-600 mt-2 cursor-pointer flex justify-center items-center"
        >
          {" "}
          Go Back
        </p>
      </form>
    </div>
  );
}
