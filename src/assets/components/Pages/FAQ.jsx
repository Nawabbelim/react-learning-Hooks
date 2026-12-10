import { useState } from "react";
import { FaPlusCircle } from "react-icons/fa";
import FAQD from "./Data";

export default function FAQ() {
    let [count , setcount]= useState(0);
    // let address = () => {
    //     setcount(count++);
    // }
//   let [state, setstate] = useState(false);
//   let open = () => {
//     setstate((old) => !old); //toggle
//   };

  return (
    <div className="bg-lime-400 min-h-screen">
      <h1 className="p-5 text-2xl font-bold bg-lime-200 text-center ">
        FAQs About
      </h1>
      {FAQD.map((obj, index) => {
        return (
          <div key={index}>
            <div className=" mt-3 flex items-center justify-between p-3 mx-20 bg-blue-500 text-white! border-2 border-black">
              <p className="text-lg!  text-white!">{obj.question}</p>
              <button onClick={()=>setcount(count===obj.id ? 0 : obj.id)}>
                <FaPlusCircle
                  className={` ${obj.id===count ? "rotate-45" :  "rotate-0" } transition-transform duration-400 size-6 fill-white! [&_path]:text-inherit `}
                />
              </button>
            </div>
            <div
              className={`${obj.id===count ? "grid" : "hidden"} mx-20 border transform duration-500 `}
            >
              <p className="text-lg! bg-blue-300 text-black! p-3 border border-black ">
                {obj.answer}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
