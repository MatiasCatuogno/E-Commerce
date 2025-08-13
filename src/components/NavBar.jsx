// Importamos las dependencias de React y los componentes
import CartWidget from "./CartWidget.jsx";
import { NavLink, Link } from "react-router-dom";

// Creamos el componente NavBar
function NavBar() {
 return (
  <nav className="flex justify-evenly items-center py-2 px-8 text-black bg-orange-200">
   <Link to="/">
    <h3 className="px-2 py-1 gap-5 rounded-md text-2xl text-indigo-900">Mc - Electrónica</h3>
   </Link>
   <div className="flex space-between text-center gap-12">
    <NavLink to={`/category/celular`} className={"my-2 px-4 py-3 gap-5 rounded-xl text-white bg-indigo-500 hover:bg-indigo-600"}>Celulares</NavLink>
    <NavLink to={`/category/tablet`} className={"my-2 px-4 py-3 gap-5 rounded-xl text-white bg-indigo-500 hover:bg-indigo-600"}>Tablets</NavLink>
    <NavLink to={`/category/notebook`} className={"my-2 px-4 py-3 gap-5 rounded-xl text-white bg-indigo-500 hover:bg-indigo-600"}>Notebooks</NavLink>
   </div>
   <CartWidget />
  </nav>
 );
}

// Exportamos el componente NavBar
export default NavBar;