
// import React, { useState } from 'react';
// import { AiOutlineEye, AiOutlineEyeInvisible } from 'react-icons/ai';

// function Register() {
//   const [name, setName] = useState('');
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [showPassword, setShowPassword] = useState(false);
//   const [profilePhoto, setProfilePhoto] = useState(null);

//   const handleRegister = (e) => {
//     e.preventDefault();
//     console.log('Name:', name);
//     console.log('Email:', email);
//     console.log('Password:', password);
//     console.log('Profile Photo:', profilePhoto);
//     // Handle registration here
//   };

//   const handlePhotoChange = (e) => {
//     setProfilePhoto(URL.createObjectURL(e.target.files[0]));
//   };

//   return (
//     <div className="flex items-center justify-center min-h-screen bg-gray-100">
//       <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
//         <h2 className="text-2xl font-bold text-start mb-6">Register</h2>
//         <form onSubmit={handleRegister} className="space-y-4">
//           <div className="flex flex-col items-center">
//             <label htmlFor="profilePhoto" className="cursor-pointer">
//               <div className="flex text-white text-base px-5 py-0 outline-none rounded w-max cursor-pointer mx-auto font-[sans-serif]">
//                 <img
//                   src={
//                     profilePhoto
//                       ? profilePhoto
//                       : 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_aZ5dsa-PRx_4ozdsfmRi6kNoZdG18gCv8Em9EtWrHCYJD3OT5sKer3_UfZ4c2uc8lrg&usqp=CAU'
//                   }
//                   alt="Profile"
//                   className="rounded-[50%] w-[95px] h-[95px] object-cover"
//                 />
//               </div>
//             </label>
//             <input
//               type="file"
//               id="profilePhoto"
//               accept="image/*"
//               className="hidden"
//               onChange={handlePhotoChange}
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
//             <input
//               type="text"
//               value={name}
//               onChange={(e) => setName(e.target.value)}
//               placeholder="Enter your name"
//               className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
//               required
//             />
//           </div>
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
//             <input
//               type="email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               placeholder="Enter your email"
//               className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
//               required
//             />
//           </div>

//           <div className="relative">
//             <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
//             <input
//               type={showPassword ? 'text' : 'password'}
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               placeholder="Enter your password"
//               className="w-full p-3 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
//               required
//             />
//             <button
//               type="button"
//               onClick={() => setShowPassword(!showPassword)}
//               className="absolute right-3 top-1/2  text-gray-500 hover:text-gray-700"
//             >
//               {showPassword ? <AiOutlineEyeInvisible size={20} /> : <AiOutlineEye size={20} />}
//             </button>
//           </div>

//           <button
//             type="submit"
//             className="w-full bg-blue-500 text-white py-3 rounded-lg hover:bg-green-600 transition-colors"
//           >
//             Register
//           </button>
//         </form>
//         <p className="text-sm text-gray-600 text-center mt-4">
//           Already have an account? <a href="/login" className="text-blue-500 hover:underline font-medium">Login here</a>
//         </p>
//       </div>
//     </div>
//   );
// }

// export default Register;




// import React, { useState } from 'react';
// import { AiOutlineEye, AiOutlineEyeInvisible } from 'react-icons/ai';

// function Register() {
//   const [name, setName] = useState('');
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [showPassword, setShowPassword] = useState(false);
//   const [profilePhoto, setProfilePhoto] = useState(null);
//   const [previewPhoto, setPreviewPhoto] = useState(null);
//   const [loading, setLoading] = useState(false);

//   // Handle image preview
//   const handlePhotoChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       setProfilePhoto(file);
//       setPreviewPhoto(URL.createObjectURL(file));
//     }
//   };

//   // Handle registration with Fetch API
//   const handleRegister = async (e) => {
//     e.preventDefault();

//     if (!name || !email || !password) {
//       alert('Please fill in all fields.');
//       return;
//     }

//     setLoading(true);

//     try {
//       const formData = new FormData();
//       formData.append('name', name);
//       formData.append('email', email);
//       formData.append('password', password);
//       if (profilePhoto) {
//         formData.append('profilePhoto', profilePhoto);
//       }


//       const response = await fetch('http://localhost:4000/api/auth/register', {
//         method: 'POST',
//         body: formData, // no need to set headers manually for FormData
//       });

//       if (!response.ok) {
//         const errorData = await response.json();
//         throw new Error(errorData.message || 'Registration failed');
//       }

//       const data = await response.json();
//       console.log('✅ Registration successful:', data);

//       alert('Registration successful!');
//       // Optionally redirect
//       // window.location.href = '/login';

//     } catch (error) {
//       console.error('❌ Error during registration:', error);
//       alert(error.message || 'Something went wrong. Please try again.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="flex items-center justify-center min-h-screen bg-gray-100">
//       <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
//         <h2 className="text-2xl font-bold text-start mb-6">Register</h2>

//         <form onSubmit={handleRegister} className="space-y-4">

//           <div className="flex flex-col items-center">
//             <label htmlFor="profilePhoto" className="cursor-pointer">
//               <div className="flex text-white text-base px-5 py-0 outline-none rounded w-max cursor-pointer mx-auto font-[sans-serif]">
//                 <img
//                   src={
//                     previewPhoto
//                       ? previewPhoto
//                       : 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_aZ5dsa-PRx_4ozdsfmRi6kNoZdG18gCv8Em9EtWrHCYJD3OT5sKer3_UfZ4c2uc8lrg&usqp=CAU'
//                   }
//                   alt="Profile"
//                   className="rounded-[50%] w-[95px] h-[95px] object-cover"
//                 />
//               </div>
//             </label>
//             <input
//               type="file"
//               id="profilePhoto"
//               accept="image/*"
//               className="hidden"
//               onChange={handlePhotoChange}
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">
//               Name
//             </label>
//             <input
//               type="text"
//               value={name}
//               onChange={(e) => setName(e.target.value)}
//               placeholder="Enter your name"
//               className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
//               required
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">
//               Email
//             </label>
//             <input
//               type="email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               placeholder="Enter your email"
//               className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
//               required
//             />
//           </div>

//           <div className="relative">
//             <label className="block text-sm font-medium text-gray-700 mb-1">
//               Password
//             </label>
//             <input
//               type={showPassword ? 'text' : 'password'}
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               placeholder="Enter your password"
//               className="w-full p-3 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
//               required
//             />
//             <button
//               type="button"
//               onClick={() => setShowPassword(!showPassword)}
//               className="absolute right-3 top-1/2 text-gray-500 hover:text-gray-700"
//             >
//               {showPassword ? (
//                 <AiOutlineEyeInvisible size={20} />
//               ) : (
//                 <AiOutlineEye size={20} />
//               )}
//             </button>
//           </div>

//           <button
//             type="submit"
//             disabled={loading}
//             className={`w-full ${
//               loading ? 'bg-gray-400' : 'bg-blue-500 hover:bg-green-600'
//             } text-white py-3 rounded-lg transition-colors`}
//           >
//             {loading ? 'Registering...' : 'Register'}
//           </button>
//         </form>

//         <p className="text-sm text-gray-600 text-center mt-4">
//           Already have an account?{' '}
//           <a
//             href="/login"
//             className="text-blue-500 hover:underline font-medium"
//           >
//             Login here
//           </a>
//         </p>
//       </div>
//     </div>
//   );
// }

// export default Register;



import React, { useState } from 'react';
import { AiOutlineEye, AiOutlineEyeInvisible } from 'react-icons/ai';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router';

function Register() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [profilePhoto, setProfilePhoto] = useState(null);
  const [previewPhoto, setPreviewPhoto] = useState(null);
  const [loading, setLoading] = useState(false);

  // Handle image preview
  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfilePhoto(file);
      setPreviewPhoto(URL.createObjectURL(file));
    }
  };

  // Handle registration with Fetch API
  const handleRegister = async (e) => {
    e.preventDefault();

    if (!name || !email || !password) {
      toast.error('Please fill in all fields.');
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append('name', name);
      formData.append('email', email);
      formData.append('password', password);
      if (profilePhoto) {
        formData.append('profile', profilePhoto);
      }

      const response = await fetch('http://localhost:4000/api/auth/register', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Registration failed');
      }

      toast.success(data.message || 'Registration successful!');
      // Reset form
      setName('');
      setEmail('');
      setPassword('');
      setProfilePhoto(null);
      setPreviewPhoto(null);

      navigate('/login');
    } catch (error) {
      console.error('❌ Error during registration:', error);
      toast.error(error.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold text-start mb-6">Register</h2>

        <form onSubmit={handleRegister} className="space-y-4">
          <div className="flex flex-col items-center">
            <label htmlFor="profilePhoto" className="cursor-pointer">
              <div className="flex text-white text-base px-5 py-0 outline-none rounded w-max cursor-pointer mx-auto font-[sans-serif]">
                <img
                  src={
                    previewPhoto
                      ? previewPhoto
                      : 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_aZ5dsa-PRx_4ozdsfmRi6kNoZdG18gCv8Em9EtWrHCYJD3OT5sKer3_UfZ4c2uc8lrg&usqp=CAU'
                  }
                  alt="Profile"
                  className="rounded-[50%] w-[95px] h-[95px] object-cover"
                />
              </div>
            </label>
            <input
              type="file"
              id="profilePhoto"
              accept="image/*"
              className="hidden"
              onChange={handlePhotoChange}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              required
            />
          </div>

          <div className="relative">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full p-3 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 text-gray-500 hover:text-gray-700"
            >
              {showPassword ? (
                <AiOutlineEyeInvisible size={20} />
              ) : (
                <AiOutlineEye size={20} />
              )}
            </button>
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full ${
              loading ? 'bg-gray-400' : 'bg-blue-500 hover:bg-green-600'
            } text-white py-3 rounded-lg transition-colors`}
          >
            {loading ? 'Registering...' : 'Register'}
          </button>
        </form>

        <p className="text-sm text-gray-600 text-center mt-4">
          Already have an account?{' '}
          <a
            href="/login"
            className="text-blue-500 hover:underline font-medium"
          >
            Login here
          </a>
        </p>
      </div>
    </div>
  );
}

export default Register;



// import { useState } from 'react'
// import { useNavigate } from "react-router";
// import axios from 'axios'







// import { useState } from 'react';
// import { useNavigate } from 'react-router';
// import toast from 'react-hot-toast';

// export default function Register() {
//   const navigate = useNavigate();
//   const [user, setUser] = useState({
//     name: '',
//     email: '',
//     password: '',
//     profile: null,
//   });

//   // Register API using fetch
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       const formData = new FormData();
//       formData.append('name', user.name);
//       formData.append('email', user.email);
//       formData.append('password', user.password);
//       formData.append('profile', user.profile);

//       const res = await fetch('http://localhost:4000/api/auth/register', {
//         method: 'POST',
//         body: formData,
//       });

//       const data = await res.json();

//       if (res.ok) {
//         toast.success(data.message);
//         setUser({
//           name: '',
//           email: '',
//           password: '',
//           profile: null,
//         });
//         navigate('/login');
//       } else {
//         toast.error(data.message || 'Something went wrong!');
//       }
//     } catch (error) {
//       console.error(error);
//       toast.error('Server error! Please try again later.');
//     }
//   };

//   // Handle input value
//   const handleInput = (e) => {
//     const { name, value, files } = e.target;

//     if (name === 'profile') {
//       setUser({ ...user, [name]: files[0] });
//     } else {
//       setUser({ ...user, [name]: value });
//     }
//   };

//   const handleLogin = () => {
//     navigate('/login');
//   };

//   return (
//     <section className="bg-gray-100 dark:bg-gray-900">
//       <div className="flex flex-col items-center justify-center px-6 py-7 mx-auto md:h-screen lg:py-0">
//         <div className="w-full bg-white rounded-lg shadow dark:border md:mt-0 sm:max-w-md xl:p-0 dark:bg-gray-800 dark:border-gray-700">
//           <div className="p-6 space-y-2 md:space-y-0 sm:p-8">
//             <h1 className="text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-2xl dark:text-white">
//               Register
//             </h1>
//             <form className="space-y-2 md:space-y-0" onSubmit={handleSubmit}>
//               <div>
//                 <label
//                   htmlFor="profile"
//                   className="flex text-white text-base px-5 py-0 outline-none rounded w-max cursor-pointer mx-auto font-[sans-serif]"
//                 >
//                   <img
//                     src={
//                       user.profile
//                         ? URL.createObjectURL(user.profile)
//                         : 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_aZ5dsa-PRx_4ozdsfmRi6kNoZdG18gCv8Em9EtWrHCYJD3OT5sKer3_UfZ4c2uc8lrg&usqp=CAU'
//                     }
//                     alt="Profile"
//                     className="rounded-[50%] w-[95px] h-[95px] object-cover"
//                   />
//                   <input
//                     type="file"
//                     id="profile"
//                     name="profile"
//                     onChange={handleInput}
//                     className="hidden"
//                   />
//                 </label>
//               </div>
//               <div>
//                 <label
//                   htmlFor="name"
//                   className="block mb-3 text-lg font-medium text-gray-900 dark:text-white"
//                 >
//                   Name
//                 </label>
//                 <input
//                   type="text"
//                   name="name"
//                   value={user.name}
//                   onChange={handleInput}
//                   id="name"
//                   placeholder="Enter your name"
//                   className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
//                   required
//                 />
//               </div>
//               <div>
//                 <label
//                   htmlFor="email"
//                   className="block mb-3 text-lg font-medium text-gray-900 dark:text-white"
//                 >
//                   Email
//                 </label>
//                 <input
//                   type="email"
//                   name="email"
//                   value={user.email}
//                   onChange={handleInput}
//                   id="email"
//                   placeholder="Enter your email"
//                   className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
//                   required
//                 />
//               </div>
//               <div>
//                 <label
//                   htmlFor="password"
//                   className="block mb-3 text-lg font-medium text-gray-900 dark:text-white"
//                 >
//                   Password
//                 </label>
//                 <input
//                   type="password"
//                   name="password"
//                   value={user.password}
//                   onChange={handleInput}
//                   id="password"
//                   placeholder="••••••••"
//                   className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 mb-1"
//                   required
//                 />
//               </div>
//               <button
//                 type="submit"
//                 className="mt-4 w-full bg-blue-500 text-white focus:ring-4 focus:outline-none focus:ring-primary-300 font-medium rounded-lg text-lg px-5 py-2 text-center dark:bg-primary-600 dark:hover:bg-primary-700 dark:focus:ring-primary-800"
//               >
//                 Register
//               </button>
//               <p className="text-gray-800 text-sm !mt-8 text-center">
//                 Already have an account?{' '}
//                 <a
//                   href="javascript:void(0);"
//                   className="text-blue-600 hover:underline ml-1 whitespace-nowrap font-semibold"
//                   onClick={handleLogin}
//                 >
//                   Login
//                 </a>
//               </p>
//             </form>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
