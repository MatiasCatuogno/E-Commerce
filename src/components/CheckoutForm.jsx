// Importamos el hook useState
import { useState } from "react";

// Creamos el componente CheckoutForm
function CheckoutForm({ onConfirm }) {
 const [ name, setName ] = useState("");
 const [ phone, setPhone ] = useState("");
 const [ email, setEmail ] = useState("");

// Creamos la funcion handleConfirm que se ejecutara al enviar el formulario
 const handleConfirm = (event) => {
  event.preventDefault();

  const userData = {
   name,
   phone,
   email,
  };

  onConfirm(userData);
 };

// Retornamos el componente CheckoutForm
 return (
  <form onSubmit={handleConfirm} className="grid gap-6">
   <label className="block">
    <span className="block mb-2 text-gray-700 font-semibold">Nombre</span>
    <input type="text" value={name} onChange={({ target }) => setName(target.value)} className="w-full py-1 border-b-2 border-indigo-500 focus:outline-none focus:border-indigo-600" />
   </label>
   <label className="block">
    <span className="block mb-2 text-gray-700 font-semibold">Teléfono</span>
    <input type="text" value={phone} onChange={({ target }) => setPhone(target.value)} className="w-full py-1 border-b-2 border-indigo-500 focus:outline-none focus:border-indigo-600" />
   </label>
   <label className="block">
    <span className="block mb-2 text-gray-700 font-semibold">Email</span>
    <input type="email" value={email} onChange={({ target }) => setEmail(target.value)} className="w-full py-1 border-b-2 border-indigo-500 focus:outline-none focus:border-indigo-600" />
   </label>
   <div className="flex justify-center">
    <button type="submit" className="py-2 px-6 rounded-xl font-bold text-white bg-indigo-500 hover:bg-indigo-600">
     Crear Orden
    </button>
   </div>
  </form>
 );
}

// Exportamos el componente CheckoutForm
export default CheckoutForm;