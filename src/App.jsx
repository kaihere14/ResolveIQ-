import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import Navbar from './assets/Components/Admin/Navbar'

function App() {
  const [islogin,setislogin] = useState('false')

  if(!islogin){
    return <Navigate to="/login" />
  }else{
    return (
      <>
      <Navbar/>
       <div className='text-2xl text-black'>Hello comming soon...</div>
      </>
    )
  }
  
}

export default App
