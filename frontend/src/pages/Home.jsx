
// import Sidebar from '../components/SideBar'
// import Chat from '../components/Chat';
// import { useSelector } from 'react-redux';
// import { useNavigate } from 'react-router-dom';
// import { useEffect } from 'react';
// import {io} from 'socket.io-client';
// import { useState } from 'react';

// export default function Home() {
//   const navigate=useNavigate()
//   const {user, isAuthenticated}=useSelector((state)=>state.auth)

//   const{socket, setSocket} =useState(null);

//   useEffect(()=>{
//     if (!isAuthenticated) {
//       navigate('/login')
//     }
//   })
//   return (

//     <section
//       style={{
//         backgroundImage:
//           "url('https://w0.peakpx.com/wallpaper/744/548/HD-wallpaper-whatsapp-ma-doodle-pattern-thumbnail.jpg')",
//         backgroundSize: 'cover',
//         backgroundPosition: 'center',
//       }}
//       className="section bg-gray-200 opacity-100"
//     >
//       <div className="flex md:flex-row flex-col">
//         <div className="basis-[25%] h-[100vh] bg-white overflow-y-auto">
//           <Sidebar />
//         </div>
//         <div className="basis-[75%] h-[100vh] overflow-y-auto">
//           <Chat />
//         </div>
//       </div>
//     </section>

//   );
// }




import Sidebar from '../components/Sidebar';
import  Chat  from '../components/Chat';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { io } from 'socket.io-client';

export default function Home() {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const [socket, setSocket] = useState(null);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    const newSocket = io('http://localhost:4000', {
      transports: ['websocket'],
    });

    setSocket(newSocket);

    if (user?._id) {
      newSocket.emit('AddUserSocket', user._id);
    }

    return () => newSocket.disconnect();
  }, [isAuthenticated, navigate, user]);

  return (
    <section
      style={{
        backgroundImage:
          "url('https://w0.peakpx.com/wallpaper/744/548/HD-wallpaper-whatsapp-ma-doodle-pattern-thumbnail.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
      className="section bg-gray-200 opacity-100"
    >
      <div className="flex md:flex-row flex-col">
        <div className="basis-[25%] h-[100vh] bg-white overflow-y-auto">
          <Sidebar socket={socket} />
        </div>
        <div className="basis-[75%] h-[100vh] overflow-y-auto">
          <Chat socket={socket} />
        </div>
      </div>
    </section>
  );
}
