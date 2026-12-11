import { useState } from "react";
import { FaPlusCircle } from "react-icons/fa";
import FAQD from "./Data";
import Header from "../common/Header";

export default function FAQ() {
  let [count, setcount] = useState(0);
  // let address = () => {
  //     setcount(count++);
  // }
  //   let [state, setstate] = useState(false);
  //   let open = () => {
  //     setstate((old) => !old); //toggle
  //   };

  return (
    <>
     
      <div className="bg-lime-400 min-h-screen">
         <Header />
        <h1 className="p-3  text-2xl font-bold text-lime-500! bg-lime-200 text-center ">
          FAQs About
        </h1>
        {FAQD.map((obj, index) => {
          return (
            <div key={index}>
              <div className=" mt-3 flex items-center justify-between md:p-3 p-1 md:mx-20 mx-1  bg-blue-500 text-white! border-2 border-black">
                <p className="text-lg!  text-white!">{obj.question}</p>
                <button onClick={() => setcount(count === obj.id ? 0 : obj.id)}>
                  <FaPlusCircle
                    className={` ${obj.id === count ? "rotate-45" : "rotate-0"} transition-transform duration-400 size-6 fill-white! [&_path]:text-inherit `}
                  />
                </button>
              </div>
              <div
                className={`${obj.id === count ? "grid" : "hidden"} md:mx-20 mx-1  border transform duration-500 `}
              >
                <p className="text-lg! bg-blue-300 text-black! md:p-3 p-1 border border-black ">
                  {obj.answer}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
