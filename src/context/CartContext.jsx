// Importamos la dependencia de createContext y useState
import { createContext, useState } from "react";

// Creamos el contexto
export const CartContext = createContext({
 cart: [],
});

// Creamos el provider
export const CartProvider = ({ children }) => {
 const [ cart, setCart ] = useState([]);

// Funciones para agregar productos al carrito
 const addItem = (item, quantity) => {
  if (!isInCart(item.id)) {
   setCart((prev) => [...prev, { ...item, quantity }]);
  } else {
   console.error("El producto ya fue agregado");
  }
 };

// Funcion para remover un item del carrito
 const removeItem = (itemId) => {
  const cartUpdated = cart.filter((prod) => prod.id !== itemId);
  setCart(cartUpdated);
 };

// Función par limpiar el carrito
 const clearCart = () => {
  setCart([]);
 };

// Función para verificar si un producto ya está en el carrito
 const isInCart = (itemId) => {
  return cart.some((prod) => prod.id === itemId);
 };

// Función para obtener el total de productos y el total de lacompra
 const total = cart.reduce((acc, prod) => acc + prod.price * prod.quantity, 0);
 const totalQuantity = cart.reduce((acc, prod) => acc + prod.quantity, 0);

// Retornamos el provider con el contexto y las funciones
 return (
  <CartContext.Provider value={{ cart, addItem, removeItem, clearCart, total, totalQuantity }}>
   {children}
  </CartContext.Provider>
 );
};