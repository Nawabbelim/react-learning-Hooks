import { TiSocialFacebookCircular } from "react-icons/ti";
import { TiSocialGooglePlusCircular } from "react-icons/ti";
import { TiSocialLinkedinCircular } from "react-icons/ti";
import { TiSocialTwitterCircular } from "react-icons/ti";
import { TiSocialYoutubeCircular } from "react-icons/ti";
import { NavLink } from "react-router-dom";

export default function Footer() {
  return (
    <div className="md:h-[15vh] h-[20vh] w-screen  pt-1 px-5 md:py-1 flex flex-col gap-1 justify-center items-center border-2 border-gray-400">
      <div className=" flex flex-rows cursor-pointer gap-2 ">
        <TiSocialFacebookCircular className="size-7" />
        <TiSocialGooglePlusCircular className="size-7" />
        <TiSocialLinkedinCircular className="size-7" />
        <TiSocialTwitterCircular className="size-7" />
        <TiSocialYoutubeCircular className="size-7" />
      </div>
      <div>
        <ul
          className="md:flex md:gap-5 grid grid-cols-2 items-center
 underline underline-offset-2"
        >
          <li>
            <NavLink
              to="/faq"
              className="nav-Link font-extrabold text-blue-700!"
            >
              FAQ
            </NavLink>
          </li>
          <li>
            <NavLink>Service</NavLink>
          </li>
          <li>
            <NavLink>About Us</NavLink>
          </li>
          <li>
            <NavLink>Contact</NavLink>
          </li>
          <li>
            <NavLink>Privacy Policy</NavLink>
          </li>
        </ul>
      </div>
      <div>
        <p className="md:text-2xl text-sm">
          © 2026 Nawab Belim | All Rights Reserved
        </p>
      </div>
    </div>
  );
}
