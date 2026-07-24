

import { BrowserRouter, Routes, Route } from "react-router-dom";

import Nav from "./Component/Nav";
import Home from "./Component/Home";
import Login from "./Component/Login";
import Register from "./Component/Register";
import AddProduct from "./Component/AddProduct";
import UpdateProduct from "./Component/UpdateProduct";

function App() {
  return (
    <BrowserRouter>
      <Nav />

      <Routes>
       
        <Route path="/" element={<Register />} />
         <Route path="/login" element={<Login />} />
         <Route path="/home" element={<Home />} />
       

        <Route path="/add-product" element={<AddProduct />} />
        <Route path="/update-product/:id" element={<UpdateProduct />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;