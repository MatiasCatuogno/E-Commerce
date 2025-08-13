// Importamos las librerías necesarias
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext.jsx";
import NavBar from "./components/NavBar.jsx";
import ItemListContainer from "./components/ItemListContainer.jsx";
import ItemDetailContainer from "./components/ItemDetailContainer.jsx";
import Cart from "./components/Cart.jsx";
import Checkout from "./components/Checkout.jsx";
import "./App.css";

// Creamos la función App con las rutas necesarias
function App() {
 return (
  <>
   <BrowserRouter>
    <CartProvider>
     <NavBar />
     <Routes>
      <Route exact path="/" element={<ItemListContainer greeting={"Todos nuestros productos"} />} />
      <Route exact path="/category/:categoryId" element={<ItemListContainer greeting={"Productos por categoría"} />} />
      <Route exact path="/item/:itemId" element={<ItemDetailContainer />} />
      <Route exact path="/cart" element={<Cart />} />
      <Route exact path="/checkout" element={<Checkout />} />
      <Route path="*" element={<h1 className="flex justify-center my-12 text-6xl text-center">ERROR 404 NOT FOUND</h1>} />
     </Routes>
    </CartProvider>
   </BrowserRouter>
  </>
 );
}

// Exportamos la función App
export default App;