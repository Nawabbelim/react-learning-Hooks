import { FaCircleInfo } from "react-icons/fa6";
import { FaPhoneAlt } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";


export default function Contact() {
  return (
    <div className="bg-white min-h-dvh">
      <div className="h-[80dvh] ">
        
        <div className="flex flex-col justify-center items-center">
          <h1 className="text-3xl font-bold mt-2">Contact Us</h1>
          <p className="mt-1 font-medium">
            Any questions or remarks? just write us a massage!
          </p>
        </div>
        <div>
          <form className="grid grid-rows-2 place-content-center  p-1">
            <div className="flex flex-row">
              <div className="flex flex-col">
                <label htmlFor="name" className="text-xs mt-5">
                  Name:
                </label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  placeholder="Lucifer_bible"
                  className="ml-5 p-1 pl-2 rounded-2xl m-1 bg-gray-300 placeholder:italic border-2 border-blue-300 hover:border-2 hover:border-blue-500 active:translate-y-0.75 active:border-3 active:border-blue-600 placeholder:select-none"
                />
              </div>
              <div className="flex flex-col">
                <label htmlFor="email" className="text-xs mt-5">
                  Email:
                </label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  placeholder="luci.123@gmail.com"
                  className="ml-5  p-1 pl-2 rounded-2xl m-1 bg-gray-300 placeholder:italic border-2 border-blue-300 hover:border-2 hover:border-blue-500 active:translate-y-0.75 active:border-3 active:border-blue-600 placeholder:select-none"
                />
              </div>
            </div>
            <div className="flex ">
              <textarea
                name="query"
                id="query"
                placeholder="write something about your query..."
                className="resize-none w-[80%] h-20 mx-auto placeholder:text-sm text-sm rounded-lg p-1 mt-2 border-2 border-blue-300 hover:border-2 hover:border-blue-500 active:translate-y-0.75 active:border-3 active:border-blue-600 placeholder:select-none"
              ></textarea>
            </div>

            <button type="submit" className="bg-blue-300 rounded-2xl mt-5 p-1 select-none">
              Submit
            </button>
          </form>
        </div>
      </div>

      <div className="relative bg-blue-300 w-full flex justify-center h-[20dvh]">
        <div className="-mt-8 -top-5 h-full bg-gray-300 w-[80%] p-5 flex flex-row justify-between">
          <div className="">
            <figure className="relative flex flex-col items-center">
              <FaCircleInfo className=" absolute -top-14 left-1/2 -translate-x-1/2 bg-blue-300 rounded-full p-1 size-15" />
              <figcaption className="mt-5 font-bold text-lg">
                About us
              </figcaption>
            </figure>
            <p className="text-xs! text-center  text-blue-800!">
              learing site. <br />
              by Nawab
            </p>
          </div>
          <div>
            <figure className="relative flex flex-col items-center">
              <FaPhoneAlt className=" absolute  -top-14 left-1/2 -translate-x-1/2 bg-blue-300 rounded-full  size-15 m-auto p-1" />
              <figcaption className="mt-5 font-bold text-lg">
                Phone (Landline)
              </figcaption>
            </figure>

            <p className="text-xs! text-center  text-blue-800!">
              +123456789 <br />
              +987654321
            </p>
          </div>
          <div>
            <figure className="relative flex flex-col items-center">
              <FaLocationDot className=" absolute -top-14 left-1/2 -translate-x-1/2 bg-blue-300 rounded-full p-1 size-15 m-auto" />
              <figcaption className="mt-5 font-bold text-lg">
                Our Office Location
              </figcaption>
            </figure>
            <p className="text-xs! text-center text-blue-800!">
              abc building abc floor <br /> Near abc tower, abc,ABC
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
