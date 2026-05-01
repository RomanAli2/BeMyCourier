import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Login from "../LoginPages/Login";
import ForgetPassword from "../LoginPages/forgetPassword";
import Otp from "../LoginPages/OTP";
import Dashboard from "../Dashboard/Dashboard";
import HomePage from "../Pages/HomePage";
import CategoriesPage from "../Pages/CategoriesPage";
function router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login/>} />
        <Route path="/forgetPassword" element={<ForgetPassword/>} />
        <Route path="/Otp" element={<Otp/>} />
        <Route  element={<Dashboard/>}>
        <Route  path="/Dashboard" index element={<HomePage/>} />
        <Route element={<CategoriesPage/>} path="/Categories"/>
        

        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default router