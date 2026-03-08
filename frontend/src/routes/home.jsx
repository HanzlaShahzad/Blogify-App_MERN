import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import getData from "../Thunks/getDataThunk";
import { useNavigate } from "react-router-dom";
import { logout } from "../Slices/getDataSlice";
import { persistor } from "../store/userStore";
import Blog from "./blogData";

function Navbar() {
  const user = useSelector((state) => state.user.data);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    dispatch(logout());
    await persistor.purge();
  };

  useEffect(() => {
    dispatch(getData());
  }, [dispatch]);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <>
      <nav className="bg-gray-100 shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-10 h-16 items-center">
            {/* Brand */}
            <div className="flex-shrink-0 flex items-center">
              <a href="#" className="text-xl font-bold text-gray-800">
                Navbar
              </a>
            </div>

            <div className="hidden lg:flex lg:items-center lg:space-x-4">
              <a href="#" className="text-gray-800 hover:text-green-600">
                Home
              </a>
              <div className="flex items-center  cursor-pointer">
                <p onClick={() => navigate("/new-blog")}>Add Blog</p>
              </div>
              <p
                onClick={() => navigate("/user/signup")}
                className="text-gray-800 hover:text-green-600 cursor-pointer"
              >
                Create Account
              </p>

              <div className="relative">
                <button
                  onClick={() => (user ? "/" : navigate("/user/signin"))}
                  className="flex items-center text-gray-800 hover:text-green-600"
                >
                  {user ? user.fullName : "Signin"}
                  <svg
                    onClick={() => setDropdownOpen((prev) => !prev)}
                    className="ml-1 w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>

                {dropdownOpen && (
                  <div className="absolute mt-2 w-48 bg-white border rounded shadow-lg z-10">
                    <a
                      href="/"
                      className="block px-4 py-2 hover:bg-gray-100"
                      onClick={handleLogout}
                    >
                      Logout
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </nav>
      <div>
        <Blog />
      </div>
    </>
  );
}
export default Navbar;
