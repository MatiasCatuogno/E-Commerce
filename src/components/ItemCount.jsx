// Importamos el hook useState de react.
import { useState } from "react";

// Creamos el componente ItemCount que recibe las props stock, initial y onAdd.
function ItemCount({ stock, initial, onAdd }) {
 const [quantity, setQuantity] = useState(initial);

// Creamos las funciones increment y decrement que modifican el estado quantity.
 const increment = () => {
  if (quantity < stock) {
   setQuantity(quantity + 1);
  }
 };

 const decrement = () => {
  if (quantity > 1) {
   setQuantity(quantity - 1);
  }
 };

// Retornamos el componente ItemCount que muestra dos botones para incrementar y decrementar la cantidad de productos y un botón para agregar al carrito.
 return (
  <div>
   <div className="flex justify-center p-5 gap-6">
    <button onClick={decrement} className="text-xl px-3 py-2 rounded-md text-white bg-indigo-500 hover:bg-indigo-600">-</button>
    <h4 className="my-auto px-3 py-1 font-bold text-2xl rounded-md">{quantity}</h4>
    <button onClick={increment} className="text-xl px-3 py-2 rounded-md text-white bg-indigo-500 hover:bg-indigo-600">+</button>
   </div>
   <div>
    <button onClick={() => onAdd(quantity)} disabled={!stock} className="px-3 py-3 text-md text-white rounded-md bg-indigo-500 hover:bg-indigo-600">
     Agregar al Carrito
    </button>
   </div>
  </div>
 );
}

// Exportamos el componente ItemCount.
export default ItemCount;