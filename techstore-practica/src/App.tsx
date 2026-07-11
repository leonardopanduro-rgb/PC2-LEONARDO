import { Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./Components/Navbar" ;
import ProtectedRoute from "./Components/ProtectedRoute";


function App() {
  

  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Navigate to="login" replace /> } />

        <Route path="/register" element = {}

      </Routes>


      
    </>
  )
}

export default App
