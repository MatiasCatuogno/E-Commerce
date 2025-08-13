// Importamos las dependencias necesarias
import { useContext } from "react";
import { CartContext } from "../context/CartContext.jsx";

// Creamos el componente CartItem que recibe las props id, name, price y quantity
const CartItem = ({ id, name, price, quantity }) => {
 const { removeItem } = useContext(CartContext);

 const subtotal = price * quantity;

// Retornamos el componente CartItem
 return (
  <article className="flex justify-between shadow-sm m-12 p-12 w-100 rounded-lg bg-orange-200">
   <h2 className="my-auto font-bold text-xl text-center px-12">{name}</h2>
   <p className="my-auto text-xl text-center px-12">Cantidad: {quantity}</p>
   <p className="my-auto text-xl text-center px-12">Precio x unidad: ${price}</p>
   <p className="my-auto text-xl text-center px-12">Subtotal: ${subtotal}</p>
   <button onClick={() => {{removeItem(id)}}} className="px-5 py-3 text-xl text-white rounded-xl bg-indigo-500 hover:bg-indigo-600">
    X
   </button>
  </article>
 );
};

// Exportamos el componente CartItem
export default CartItem;