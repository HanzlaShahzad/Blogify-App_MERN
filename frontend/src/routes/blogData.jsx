import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import getPostData from "../Thunks/getPostData";

export default function Blog() {
  const data = useSelector((state) => state.blog.data);
  const dispatch = useDispatch();
  console.log("data: ", data);
  useEffect(() => {
    dispatch(getPostData());
  }, [dispatch]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Latest Blogs</h2>
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {data && data.blog ? (
          data.blog.map((post) => (
            <li
              key={post._id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              {post.coverImage && (
                <img
                  src={`http://localhost:8000/${post.coverImage}`}
                  alt={post.title}
                  className="w-full h-48 object-cover"
                />
              )}
              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {post.title}
                </h3>
                <p className="text-gray-700 text-sm mb-2">{post.body}</p>
                <p className="text-gray-500 text-xs">By: {post.createdBy}</p>
              </div>
            </li>
          ))
        ) : (
          <p className="col-span-full text-gray-500 text-center">
            No blogs available.
          </p>
        )}
      </ul>
    </div>
  );
}
