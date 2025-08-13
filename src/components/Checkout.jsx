// Importamos las dependencias, los hooks, el contexto, la funcion de firebase y el componente CheckoutForm
import { useState, useContext } from "react";
import { CartContext } from "../context/CartContext.jsx";
import { collection, documentId, getDocs, query, Timestamp, where, writeBatch, addDoc } from "firebase/firestore";
import { db } from "../services/firebaseConfig.js";
import CheckoutForm from "./CheckoutForm.jsx";

// Creamos la funcion Checkout
function Checkout() {
 const [ loading, setLoading ] = useState(false);
 const [ orderId, setOrderId ] = useState("");

 const { cart, total, clearCart } = useContext(CartContext);

// Creamos la funcion createOrder
 const createOrder = async ({ name, phone, email }) => {
  setLoading(true);

  try {
   const objOrder = {
    buyer: {
     name,
     phone,
     email,
    },
    items: cart,
    total: total,
    date: Timestamp.fromDate(new Date()),
   };

   const batch = writeBatch(db);

   const outOfStock = [];

   const ids = cart.map((prod) => prod.id);

   const productsRef = collection(db, "items");

   const productsAddedFromFirestore = await getDocs(query(productsRef, where(documentId(), "in", ids)));

   const { docs } = productsAddedFromFirestore;

   docs.forEach((doc) => {
    const dataDoc = doc.data();
    const stockDb = dataDoc.stock;

    const producsAddedToCart = cart.find((prod) => prod.id === doc.id);
    const prodQuantity = producsAddedToCart?.quantity;

    if (stockDb >= prodQuantity) {
     batch.update(doc.ref, { stock: stockDb - prodQuantity });
    } else {
     outOfStock.push({ id: doc.id, ...dataDoc });
    }
   });

   if (outOfStock.length === 0) {
    await batch.commit();

    const orderRef = collection(db, "orders");

    const orderAdded = await addDoc(orderRef, objOrder);

    setOrderId(orderAdded.id);
    clearCart();
   } else {
    console.error("Hay productos que estna fuera de stock", outOfStock);
   }
  } catch (error) {
   console.log("Error al crear la orden: ",error);
  } finally {
   setLoading(false);
  }
 };

 if (loading) {
  return <h1 className="my-6 py-6 text-4xl font-bold text-center">Se esta generando su orden...</h1>;
 }

 if (orderId) {
  return <h1 className="my-6 py-6 text-4xl font-bold text-center">El id de su orden es: {orderId}</h1>;
 }

// Retornamos la estructura del componente
 return (
  <div className="py-12 flex flex-col items-center justify-center">
   <h1 className="text-4xl font-bold mb-12 text-black">Checkout</h1>
   <div className="bg-white rounded-lg p-8 shadow-md w-full max-w-md">
    <CheckoutForm onConfirm={createOrder} />
   </div>
  </div>
 );
}

// Exportamos el componente Checkout
export default Checkout;