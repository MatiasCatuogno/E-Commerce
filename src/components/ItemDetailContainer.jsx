// Importamos las librerías y hooks necesarios, y la base de datos de Firebase con sus componentes.
import { useState, useEffect } from "react";
import ItemDetail from "./ItemDetail.jsx";

import { useParams } from "react-router-dom";

import { getDoc, doc } from "firebase/firestore";
import { db } from "../services/firebaseConfig.js";

// Creamos el componente ItemDetailContainer.
function ItemDetailContainer() {
 const [ product, setProduct ] = useState(null);
 const [ loading, setLoading ] = useState(true);

 const { itemId } = useParams();

// Utilizamos el hook useEffect para obtener el producto de la base de datos.
 useEffect(() => {
  setLoading(true);

  const docRef = doc(db, "items", itemId);

  getDoc(docRef)
   .then((response) => {
    if (response.exists()) {
     const data = response.data();
     const productAdapted = { id: response.id, ...data };
     setProduct(productAdapted);
    } else {
     console.log("El producto no existe.");
    }
   })
   .catch((error) => {
    console.log("Error al obtener el producto:", error);
   })
   .finally(() => {
    setLoading(false);
   });
 }, [itemId]);

// Retornamos el componente ItemDetail con el producto obtenido de la base de datos.
 return (
  <div className="flex justify-center">
   {loading ? (
    <p className="text-center mt-6 text-xl">Cargando producto...</p>
   ) : product ? (
    <ItemDetail {...product} />
   ) : (
    <p className="text-center mt-6 text-xl">Producto no encontrado.</p>
   )}
  </div>
 );
}

// Exportamos el componente ItemDetailContainer.
export default ItemDetailContainer;