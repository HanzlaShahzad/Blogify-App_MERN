import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import getData from "../Thunks/getDataThunk";
import { useState } from "react";
export default function Signin() {
  const dispatch = useDispatch();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const [alert, setAlert] = useState(false);
  const { data, pending, error, success } = useSelector((state) => state.user);

  const handleSubmit = (e) => {
    e.preventDefault();

    dispatch(getData({ email, password }));
  };
  useEffect(() => {
    if (success && data) {
      navigate("/");
      dispatch({ type: "reset" });
    }

    if (error) {
      setAlert(true);
      setEmail("");
      setFullName("");
      setPassword("");

      // reset after showing error
      const timer = setTimeout(() => {
        dispatch({ type: "reset" });
      }, 1500);

      return () => clearTimeout(timer);
    }
  }, [success, error, data, navigate, dispatch]);

  return (
    <div className="bg-gray-100 min-h-screen">
      {alert && (
        <div
          className="bg-red-100 border my-5 mx-5 block border-red-400 text-red-700 px-4 py-3 rounded-lg relative"
          role="alert"
        >
          <strong className="font-semibold">Error!</strong>
          <span className="block sm:inline">
            {" "}
            A simple danger alert—check it out!
          </span>
        </div>
      )}
      <div className="flex justify-center items-center">
        <form
          onSubmit={handleSubmit}
          className="bg-white shadow-lg rounded-xl p-8 max-w-md w-full"
        >
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
            Sign In
          </h2>

          {/* Full Name */}
          <div className="mb-5">
            <label
              className="block text-gray-700 font-medium mb-2"
              htmlFor="fullName"
            >
              Full Name
            </label>
            <input
              type="text"
              name="fullName"
              id="fullName"
              required
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Enter your full name"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
            />
          </div>

          {/* Email */}
          <div className="mb-5">
            <label
              className="block text-gray-700 font-medium mb-2"
              htmlFor="email"
            >
              Email address
            </label>
            <input
              type="email"
              name="email"
              id="email"
              required
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
            />
            <p className="text-sm text-gray-500 mt-1">
              We'll never share your email with anyone else.
            </p>
          </div>

          {/* Password */}
          <div className="mb-6">
            <label
              className="block text-gray-700 font-medium mb-2"
              htmlFor="password"
            >
              Password
            </label>
            <input
              type="password"
              name="password"
              id="password"
              required
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition-all duration-200 shadow-md"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}
