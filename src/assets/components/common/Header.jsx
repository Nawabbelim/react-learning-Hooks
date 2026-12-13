import { NavLink } from "react-router-dom";
import ReactLogo from "../../React.png";

import "./Header.css";
import Form from "../Pages/Form";
import { useState } from "react";

export default function Header() {
  let [state, setstate] = useState(false);
  let openenq = () => {
    setstate(true);
  };
  let closeenq = () => {
    setstate(false);
  };
  let [show, setshow] = useState(false);
  let showmenu = () => {
    setshow((previous) => !previous); //toggle
  };

  return (
    <>
    <div className="h-[12vh]">
      <Form data={state} close={closeenq} />

      <div className="sticky bg-blue-400! text-blue-900! rounded-xl flex justify-between z-50">
        <figure className="flex flex-row items-center h-15 w-15 gap-1 justify-center ml-8  bg-blue-400!">
          <img src={ReactLogo} alt="react logo" className="h-8  bg-blue-400!" />
          <figcaption className="text-sm text-blue-900! font-bold  bg-blue-400!">
            React
            <br />
            Learning
          </figcaption>
        </figure>
        <ul
          className={` bg-blue-400 ${show ? "grid" : "hidden"} md:static absolute right-1 top-full md:border-none border-2 z-50 md:flex justify-center items-center rounded-2xl p-3 gap-8 text-2xl`}
        >
          <li className="  bg-blue-400! ">
            <NavLink to="/" className=" nav-Link bg-blue-400!">
              Home
            </NavLink>
          </li>
          <li className="  bg-blue-400! ">
            <NavLink to="/login" className=" nav-Link bg-blue-400!">
              Login
            </NavLink>
          </li>
          
          <li className="  bg-blue-400! ">
            <NavLink to="/product" className=" nav-Link bg-blue-400!">
              Product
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
            <button
              onClick={openenq}
              className="bg-yellow-300! p-1 rounded-lg hover:border-3 hover:border-amber-500 hover:shadow shadow-pink-900 sha "
            >
              Enquery
            </button>
          </li>
        </ul>
        <ul className="md:hidden">
          {/* hidden in parent bcz justify-between should not count this  */}
          <button onClick={showmenu} className=" p-5 h-10 w-15">
            <svg
              stroke="currentColor"
              fill="currentColor"
              strokeWidth="5"
              viewBox="0 0 512 512"
              height="1.5em"
              width="1.5em"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M64 384h384v-42.666H64V384zm0-106.666h384v-42.667H64v42.667zM64 128v42.665h384V128H64z"></path>
            </svg>
          </button>
        </ul>
      </div>
      <p className="text-blue-900! text-right pr-5">using Navlink</p>
   </div>
    </>
  );
}
