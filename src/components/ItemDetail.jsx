// Importamos los hooks necesarios, y los componentes.
import { useContext, useState } from "react";
import ItemCount from "./ItemCount.jsx";
import { Link } from "react-router-dom";

import { CartContext } from "../context/CartContext.jsx";

// Creamos y exportamos el componente ItemDetail
function ItemDetail({ id, name, img, category, description, price, stock }) {
 const [ quantityAdded, setQuantityAdded ] = useState(0);

 const { addItem } = useContext(CartContext);

// Función que se ejecuta cuando se agrega un producto al carrito.
 const handleOnAdd = (quantity) => {
  setQuantityAdded(quantity);

  const item = {
   id, name, price
  }

  addItem(item, quantity)
 };

// Retornamos el componente ItemDetail
 return (
  <article className="grid text-center mt-12 px-12 rounded-xl bg-orange-200">
   <header className="mt-8 mb-4">
    <h2 className="text-center font-bold pt-6">{name}</h2>
   </header>
   <picture className="m-auto">
    <img src={img} alt={name} style={{width: 250}}/>
   </picture>
   <section>
    <p>Categoría: {category}</p>
    <p className="py-2">Descripción: {description}</p>
    <p>Precio: ${price}</p>
   </section>
   <footer className="my-12">
    {
     quantityAdded > 0 ? (
      <Link to="/cart" className="p-4 rounded-lg text-white bg-indigo-500 hover:bg-indigo-600">Terminar compra</Link>
     ) : (
      <ItemCount initial={1} stock={stock} onAdd={handleOnAdd} />
     )
    }
   </footer>
  </article>
 );
}

// Exportamos el componente ItemDetail
export default ItemDetail;