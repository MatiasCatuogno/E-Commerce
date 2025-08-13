// Importamos las dependencias de React
import { Link } from "react-router-dom";

// Creamos el componente Item que recibe las propiedades id, name, img, price y stock
const Item = ({ id, name, img, price, stock }) => {
 return (
  <article className="flex flex-col mx-12 p-12 shadow-sm rounded-xl bg-orange-200">
   <header className="text-center py-4">
    <h2 className="font-bold text-xl">{name}</h2>
   </header>
   <picture className="mt-4">
    <img src={img} alt={name} className="mx-auto" style={{width: 200, display: "block"}}/>
   </picture>
   <footer className="mt-auto text-center">
    <p className="pb-1">
     Precio: ${price}
    </p>
    <p className="pb-6">
     Stock disponible: {stock}
    </p>
    <Link to={`/item/${id}`} className="p-4 rounded-lg text-white bg-indigo-500 hover:bg-indigo-600">Ver detalle</Link>
   </footer>
  </article>
 );
};

// Exportamos el compontente Item
export default Item;