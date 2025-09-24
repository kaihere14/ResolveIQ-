import { useState } from 'react'
import { Navigate } from 'react-router-dom'


function App() {
  const [islogin,setislogin] = useState('false')

  if(!islogin){
    return <Navigate to="/login" />
  }else{
    return (
      <>
       <div className='text-2xl text-black'>Hello comming soon...</div>
      </>
    )
  }
  
}

export default App
