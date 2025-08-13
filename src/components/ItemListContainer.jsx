// Importamos las dependencias de React, la base de datos de Firebase y los componentes
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../services/firebaseConfig.js";
import ItemList from "./ItemList.jsx";

// Creamos el componente ItemListContainer
function ItemListContainer({ greeting }) {
 const [ products, setProducts ] = useState([]);
 const [ loading, setLoading ] = useState(true);

 const { categoryId } = useParams();

// Creamos el useEffect para obtener los productos
 useEffect(() => {
  setLoading(true);

  const itemsRef = collection(db, "items");

  const q = categoryId
   ? query(itemsRef, where("category", "==", categoryId))
   : itemsRef;

  getDocs(q)
   .then((response) => {
    const productsAdapted = response.docs.map((doc) => ({
     id: doc.id,
     ...doc.data(),
    }));
    setProducts(productsAdapted);
   })
   .catch((error) => {
    console.log("Error al obtener los datos ", error);
   })
   .finally(() => {
    setLoading(false);
   });
 }, [categoryId]);

// Retornamos el componente
 return (
  <div className="grid justify-center m-auto">
   <h1 className="text-4xl text-center font-bold my-12">{greeting}</h1>
   <ItemList products={products} />
  </div>
 );
}

// Exportamos el componente ItemListContainer
export default ItemListContainer;