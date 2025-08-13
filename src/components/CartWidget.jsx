// Importamos las librerías y dependencias necesarias
import { useContext } from "react";
import { CartContext } from "../context/CartContext.jsx";
import { Link } from "react-router-dom";
import { MdShoppingCart } from "react-icons/md";

// Creamos el componente CartWidget
const CartWidget = () => {
 const { totalQuantity } = useContext(CartContext)

// Retornamos el componente CartWidget
 return (
  <Link to="/cart" className="py-2 px-4 rounded-xl text-xl text-white bg-indigo-500 hover:bg-indigo-600" style={{display: totalQuantity > 0 ? "block" : "none"}}>
   <div className="flex gap-2">
    <MdShoppingCart className="text-xl my-auto" /> {totalQuantity}
   </div>
  </Link>
 );
}

// Exportamos el componente CartWidget
export default CartWidget;