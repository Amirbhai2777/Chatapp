// import React, { useEffect, useState } from "react";
// import { FaBars } from "react-icons/fa6";
// import { CiLogout, CiHome } from "react-icons/ci";
// import { useNavigate } from "react-router-dom";
// import { useDispatch, useSelector } from "react-redux";
// import { logout } from "../redux/slice/AuthSlice";
// import { removeSelectedUser, setSelectedUser } from "../redux/slice/SelectedUser";

// export const Sidebar = ({ socket }) => {
//   const { user } = useSelector((state) => state.auth);
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   const [isSidebarOpen, setSidebarOpen] = useState(false);
//   const [isDropdownOpen, setDropdownOpen] = useState(false);
//   const [userdata, setUserdata] = useState([]);
//   const [search, setSearch] = useState("");
//   const [onlineUsers, setOnlineUsers] = useState([]);

//   // Fetch users using fetch API
//   const fetchUsers = async () => {
//     try {
//       const res = await fetch("http://localhost:4000/api/Auth/get_user");
//       const data = await res.json();
//       setUserdata(data.users || []);
//     } catch (error) {
//       console.error("Error fetching users:", error);
//     }
//   };

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   // Listen for online users via socket
//   useEffect(() => {
//     if (!socket) return;

//     socket.on("getUsers", (users) => {
//       setOnlineUsers(users); // users = [{ userId: "xxx" }]
//     });

//     return () => {
//       if (socket) socket.off("getUsers");
//     };
//   }, [socket]);

//   const handleSearch = (value) => setSearch(value);

//   const handleLogout = () => {
//     dispatch(logout());
//     if (socket) socket.disconnect();
//     dispatch(removeSelectedUser());
//     navigate("/login");
//   };

//   const handleUserSelect = (selectedUser) => {
//     dispatch(setSelectedUser(selectedUser));
//     setSidebarOpen(false);
//   };

//   const isUserOnline = (userId) => {
//     return onlineUsers.some((u) => u.userId === userId);
//   };

//   const filteredUsers = userdata
//     .filter((u) => u._id !== user?._id)
//     .filter((u) => u.name.toLowerCase().includes(search.toLowerCase()));

//   return (
//     <>
//       {/* Sidebar toggle button */}
//       <button
//         className="md:hidden fixed top-4 left-0 z-50 p-2 bg-[#F0F2F5] text-black rounded-lg"
//         onClick={() => setSidebarOpen(!isSidebarOpen)}
//       >
//         <FaBars />
//       </button>

//       {/* Sidebar */}
//       <div
//         className={`sidebar fixed top-0 left-0 max-h-screen bg-[#FFFFFF] z-10 shadow-lg transition-transform duration-300
//         ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"} md:static md:translate-x-0 md:block w-70 overflow-y-auto h-screen py-6 px-4`}
//       >
//         {/* Search + profile dropdown */}
//         <div className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between md:mt-0 mt-11">
//           <input
//             type="text"
//             value={search}
//             onChange={(e) => handleSearch(e.target.value)}
//             placeholder="Search users..."
//             className="w-full md:w-2/3 px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
//           />

//           <div className="relative mt-4 md:mt-0 md:ml-4">
//             <button
//               type="button"
//               className="flex items-center rounded-full text-sm outline-none"
//               onClick={() => setDropdownOpen(!isDropdownOpen)}
//             >
//               <img src={user?.profile} alt="Profile" className="w-9 h-9 rounded-full" />
//             </button>

//             <ul
//               className={`absolute right-0 mt-2 shadow-lg bg-white py-2 z-[1000] min-w-24 w-15 rounded-lg max-h-60 overflow-x-hidden ${isDropdownOpen ? "block" : "hidden"
//                 }`}
//             >
//               <li
//                 className="py-2.5 px-5 flex items-center gap-2 hover:bg-gray-100 cursor-pointer"
//                 onClick={() => navigate("/")}
//               >
//                 <CiHome /> Home
//               </li>
//               <li
//                 className="py-2.5 px-5 flex items-center gap-2 hover:bg-gray-100 cursor-pointer"
//                 onClick={handleLogout}
//               >
//                 <CiLogout /> Logout
//               </li>
//             </ul>
//           </div>
//         </div>

//         {/* User list */}
//         <div className="my-8 flex-1">
//           <h6 className="text-sm text-gray-700 font-semibold mb-6">Teams</h6>
//           <ul className="space-y-6">
//             {filteredUsers.map((u) => (
//               <li
//                 key={u._id}
//                 onClick={() => handleUserSelect(u)}
//                 className="flex items-center text-sm text-black hover:text-blue-500 cursor-pointer"
//               >
//                 <span className="relative inline-block mr-4">
//                   <img
//                     src={u.profile}
//                     alt={u.name}
//                     className="ml-[13px] rounded-full w-[50px] h-[50px] object-cover"
//                   />
//                   {isUserOnline(u._id) && (
//                     <span className="absolute bottom-1 right-0 h-2.5 w-2.5 rounded-full bg-green-600 border border-white"></span>
//                   )}
//                 </span>
//                 <span className="font-medium">{u.name}</span>
//               </li>
//             ))}
//           </ul>
//         </div>
//       </div>
//     </>
//   );
// };



import React, { useEffect, useState } from "react";
import { FaBars } from "react-icons/fa6";
import { CiLogout, CiHome } from "react-icons/ci";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../redux/slice/AuthSlice";
import { removeSelectedUser, setSelectedUser } from "../redux/slice/SelectedUser";

const Sidebar = ({ socket }) => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [isDropdownOpen, setDropdownOpen] = useState(false);
  const [userdata, setUserdata] = useState([]);
  const [search, setSearch] = useState("");
  const [onlineUsers, setOnlineUsers] = useState([]);

  // Fetch users
  const fetchUsers = async () => {
    try {
      const res = await fetch("http://localhost:4000/api/Auth/get_user");
      const data = await res.json();
      setUserdata(data.users || []);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Socket listener for online users
  useEffect(() => {
    if (!socket) return;

    socket.on("getUsers", (users) => {
      setOnlineUsers(users);
    });

    return () => {
      if (socket) socket.off("getUsers");
    };
  }, [socket]);

  const handleSearch = (value) => setSearch(value);

  const handleLogout = () => {
    dispatch(logout());
    if (socket) socket.disconnect();
    dispatch(removeSelectedUser());
    navigate("/login");
  };

  const handleUserSelect = (selectedUser) => {
    dispatch(setSelectedUser(selectedUser));
    setSidebarOpen(false);
  };

  const isUserOnline = (userId) => {
    return onlineUsers.some((u) => u.userId === userId);
  };

  const filteredUsers = userdata
    .filter((u) => u._id !== user?._id)
    .filter((u) => u.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <>
      {/* Sidebar toggle button */}
      <button
        className="md:hidden fixed top-4 left-0 z-50 p-2 bg-[#F0F2F5] text-black rounded-lg"
        onClick={() => setSidebarOpen(!isSidebarOpen)}
      >
        <FaBars />
      </button>

      {/* Sidebar */}
      <div
        className={`sidebar fixed top-0 left-0 max-h-screen bg-[#FFFFFF] z-10 shadow-lg transition-transform duration-300
        ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"} md:static md:translate-x-0 md:block w-70 overflow-y-auto h-screen py-6 px-4`}
      >
        {/* Search + profile dropdown */}
        <div className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between md:mt-0 mt-11">
          <input
            type="text"
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            placeholder="Search users..."
            className="w-full md:w-2/3 px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <div className="relative mt-4 md:mt-0 md:ml-4">
            <button
              type="button"
              className="flex items-center rounded-full text-sm outline-none"
              onClick={() => setDropdownOpen(!isDropdownOpen)}
            >
              <img src={user?.profile} alt="Profile" className="w-9 h-9 rounded-full" />
            </button>

            <ul
              className={`absolute right-0 mt-2 shadow-lg bg-white py-2 z-[1000] min-w-24 w-15 rounded-lg max-h-60 overflow-x-hidden ${
                isDropdownOpen ? "block" : "hidden"
              }`}
            >
              <li
                className="py-2.5 px-5 flex items-center gap-2 hover:bg-gray-100 cursor-pointer"
                onClick={() => navigate("/")}
              >
                <CiHome /> Home
              </li>
              <li
                className="py-2.5 px-5 flex items-center gap-2 hover:bg-gray-100 cursor-pointer"
                onClick={handleLogout}
              >
                <CiLogout /> Logout
              </li>
            </ul>
          </div>
        </div>

        {/* User list */}
        <div className="my-8 flex-1">
          <h6 className="text-sm text-gray-700 font-semibold mb-6">Teams</h6>
          <ul className="space-y-6">
            {filteredUsers.map((u) => (
              <li
                key={u._id}
                onClick={() => handleUserSelect(u)}
                className="flex items-center text-sm text-black hover:text-blue-500 cursor-pointer"
              >
                <span className="relative inline-block mr-4">
                  <img
                    src={u.profile}
                    alt={u.name}
                    className="ml-[13px] rounded-full w-[50px] h-[50px] object-cover"
                  />
                  {isUserOnline(u._id) && (
                    <span className="absolute bottom-1 right-0 h-2.5 w-2.5 rounded-full bg-green-600 border border-white"></span>
                  )}
                </span>
                <span className="font-medium">{u.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
