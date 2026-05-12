import Register from './pages/Register';
import Login from './pages/Login';
//import dashboard from './pages/Dashboard';
//import { useState } from 'react';
import {Routes,Route} from 'react-router-dom';

function App(){
  return(
    <Routes>
      <Route path='/' element={<Login/>}/>
      
      <Route path='/login' element={<Login/>}/>

      <Route path='/register' element={<Register/>}/>

      {/*<Route path='/dashboard' element={<Dashboard/>}/>*/}
    </Routes>
  );
}

export default App;

