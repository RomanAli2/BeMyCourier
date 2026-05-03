import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Login from "../LoginPages/Login";
import ForgetPassword from "../LoginPages/forgetPassword";
import Otp from "../LoginPages/OTP";
import Dashboard from "../Dashboard/Dashboard";
import HomePage from "../Pages/HomePage";
import CategoriesPage from "../Pages/CategoriesPage";
import PackagesPage from "../Pages/PackagePage";
import TripsPage from "../Pages/TripPage";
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
        <Route element={<PackagesPage/>} path="/Packages"/>
        <Route element={<TripsPage/>} path="/Trip"/>


        

        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default router