import { Route, Routes } from "react-router-dom";
import { Home } from "../pages/Home";
import { Products } from "../pages/Products"
import { Cart } from "../pages/Cart"
import { UserForm } from "../pages/UserForm"
import { Login } from "../Features/Authentication/Login";
import { Signup } from "../Features/Authentication/Signup";
import { UserList } from "../pages/UserList";
import SingleProduct from "../Features/ProductList/SingleProduct";

export const AppRouter = () => {
  return (
    <Routes>
      {/* <Route path="/" element={<UserForm />} /> */}
      <Route path="/" element={<Home />} />
      <Route path="/Products" element={<Products />} />
      <Route path="/Cart" element={<Cart />} />
      <Route path="products/:id" element={<SingleProduct/>} />

      <Route path="/UserForm" element={<UserForm />} />
      <Route path="/Login" element={<Login />} />
      <Route path="/Signup" element={<Signup />} />
      <Route path="/UserList" element={<UserList />} />
    
    </Routes>
  )
}  