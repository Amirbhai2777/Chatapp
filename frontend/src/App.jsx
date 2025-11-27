// import React from 'react'
// import { BrowserRouter, Route, Routes } from "react-router-dom";
// import Home from '../src/pages/Home';
// import Login from '../src/pages/Login';
// import Register from '../src/pages/Register';
// import { Toaster } from 'react-hot-toast';
// import { Provider } from 'react-redux';
// import { store } from './redux/Store';
// import { PersistGate } from 'redux-persist/integration/react';
// import { persistStore } from 'redux-persist';


// const App = () => {
//   return (

//    <Provider store={store}> 
//       <PersistGate loading={null} persistor={persistStore}>
//       <BrowserRouter>
//         <Toaster />
//         <Routes>
//           <Route path='/' element={<Home />} />
//           <Route path='/login' element={<Login />} />
//           <Route path='/register' element={<Register />} />

//         </Routes>
//       </BrowserRouter>
//       </PersistGate>
//     </Provider>

//   )
// }

// export default App




import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';

import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import { Toaster } from 'react-hot-toast';
import { persistor, store } from './redux/Store';
import { PersistGate } from 'redux-persist/integration/react';


function App() {

  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>

        <BrowserRouter>
          <Toaster />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Routes>
        </BrowserRouter>

      </PersistGate>
    </Provider>
  );
}

export default App;