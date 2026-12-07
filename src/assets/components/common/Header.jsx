import { NavLink } from "react-router-dom";
import ReactLogo from "../../React.png";
import "./Header.css";
import Form from "../Pages/Form";
import { useState } from "react";

export default function Header() {
  let [state ,setstate] = useState(false);
  let openenq = ()=>{

    setstate(true);
  }
  let closeenq = ()=>{
    setstate(false);
  }
  return (
    <>
      <Form data={state} close={closeenq}/>

      <div className="flex justify-between m-3 border-3 border-blue-200 px-5 sticky top-3 bg-blue-400! text-blue-900! rounded-xl">
        <figure className="flex flex-row items-center h-15 w-15 gap-1 justify-center pl-3  bg-blue-400!">
          <img src={ReactLogo} alt="react logo" className="h-8  bg-blue-400!" />
          <figcaption className="text-sm text-blue-900! font-bold  bg-blue-400!">
            React
            <br />
            Learning
          </figcaption>
        </figure>
        <ul className="  bg-blue-400! flex flex-row  gap-8 items-center text-xl  ">
          <li className=" hover:text-2xl!  bg-blue-400! ">
            <NavLink to="/" className=" nav-Link bg-blue-400!">
              Home
            </NavLink>
          </li>
          <li className="hover:text-2xl! bg-blue-400!">
            <NavLink to="/usestate" className=" nav-Link bg-blue-400! ">
              useState
            </NavLink>
          </li>
          <li className="hover:text-2xl!  bg-blue-400! ">
            <NavLink to="/contact" className=" nav-Link bg-blue-400!">
              Contact
            </NavLink>
          </li>
          <li>

            <button onClick={openenq} className="bg-yellow-300! p-1 rounded-lg hover:border-3 hover:border-amber-500 hover:shadow hover:shadow-white ">Enquery</button>
          </li>
        </ul>
      </div>
      <p className="text-blue-900! text-right pr-5">using Navlink</p>
    </>
  );
}
