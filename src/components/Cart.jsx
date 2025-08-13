// Importamos las librerías, hooks, y dependencias necesarias
import { useContext } from "react";
import { CartContext } from "../context/CartContext.jsx";
import CartItem from "./CartItem.jsx";
import { Link } from "react-router-dom";

// Creamos el componente Cart
const Cart = () => {
 const { cart, clearCart, total, totalQuantity } = useContext(CartContext);

 if (totalQuantity === 0) {
  return (
   <div className="grid justify-center mt-6 text-center">
    <h1 className="my-6 text-4xl font-bold">No hay items en el carrito</h1>
    <Link to="/" className="my-6 p-4 text-white text-center rounded-xl bg-indigo-500 hover:bg-indigo-600">Productos</Link>
   </div>
  );
 }

// Retornamos el componente CartItem con sus respectivas props
 return (
  <div className="grid">
   { cart.map(p => <CartItem key={p.id} {...p}/>) }
   <h3 className="font-bold text-center text-2xl mb-5">Total: ${total}</h3>
   <div className="grid justify-center gap-6">
    <button className="py-5 px-5 w-50 text-xl text-white text-center rounded-xl bg-indigo-500" onClick={() => clearCart()}>Limpiar carrito</button>
    <Link to="/checkout" className="py-5 px-5 w-50 text-xl text-white text-center rounded-xl bg-indigo-500">Checkout</Link>
   </div>
  </div>
 );
};

// Exportamos el componente Cart
export default Cart;