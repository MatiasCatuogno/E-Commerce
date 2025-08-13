// Importamos el componente Item
import Item from "./Item.jsx";

// Creamos el componente ItemList que recibe como prop products
function ItemList({ products }) {
 return (
  <div className="flex gap-12">
   {products.map(prod => <Item key={prod.id} {...prod} />)}
  </div>
 );
}

// Exportamos el componente ItemList
export default ItemList;