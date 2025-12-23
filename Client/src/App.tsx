import { BrowserRouter,Routes,Route } from "react-router-dom"
import Login from "./pages/Login"
import Signup from "./pages/Signup"
import ForgetPassword from "./pages/ForgetPassword"
import ResetPassword from "./pages/resetPassword"
import { ToastContainer } from "react-toastify"
import Layout from "./Layout/Layout"

function App() {


  return (
  <BrowserRouter>
          <ToastContainer position="top-right" autoClose={3000} />

<Routes>

<Route path="/" element={<Layout />}>
  <Route path="/login" element={<Login />} />
  <Route path="login" element={<Login />} />
  <Route path="signup" element={<Signup />} />
  <Route path="forget-password" element={<ForgetPassword />} />
  <Route path="reset-password" element={<ResetPassword />} />
</Route>

</Routes>

  </BrowserRouter>

  )
}

export default App
