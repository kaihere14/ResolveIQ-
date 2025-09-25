import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import Navbar from './assets/Components/Admin/Navbar'

function App() {
  const [islogin,setislogin] = useState('false')
  const role = localStorage.getItem('role')
  if(role==="admin"){
  return <Navigate to={"/admin/home" }/>
  }
  if(role==="user"){
    return <Navigate to={"/user"}/>
  }

    return (
      <Navigate to={"/login"} />
    )

  
}

export default App
