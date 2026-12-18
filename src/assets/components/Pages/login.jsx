import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Login() {
  const navigate = useNavigate();
  const [value, setvalue] = useState({ name: "", email: "", num: "" });
  const [login, setlogin] = useState([]); //[] bcz we want to store multiple obj.
  const [ShowHis, setShowHis] = useState(false);

  // update state dynamically ,store data

  const clearsrn = (e) => {
    e.preventDefault(); //stop reload on submit click
    setvalue(() => ({
      name: "",
      email: "",
      num: "",
    }));

    setlogin((prv) => [...prv, value]);
  };

  return (
    <div className="h-screen grid place-items-center">
      <div className={` bg-black ${ShowHis ? "fixed" : "hidden"} z-100 h-[50%] overflow-scroll  scrollbar-thumb-gray-500 rounded-lg`}>
        <button
          onClick={() => {
            setShowHis(false);
          }}
          className="absolute right-2 "
        >
          X
        </button>
        <div className="m-5 bg-gray-700 p-2 flex flex-col  rounded-2xl hover:-translate-y-1 hover:scale-105 ">
          {login.map((data, idx) => (
            <div key={idx} className="">
              <h1 className="text-white! font-bold">{data.name}</h1>
              <h1 className="text-white! font-bold">{data.num}</h1>
              <h1 className="text-white! font-bold">{data.email}</h1>
              <hr className="h-1 border-0 bg-blue-600 rounded-3xl m-3"/>
            </div>
          ))}
        </div>
      </div>
      <div className="rounded-2xl  bg-blue-500 relative">
        <button
          onClick={() => {
            setShowHis(true);
          }}
          className="absolute -top-6 right-0 bg-gray-500 p-1 rounded-2xl text-white!"
        >
          Check History
        </button>
        <button
          onClick={() => {
            navigate("/");
          }}
          className="cursor-pointer absolute right-5 top-2 font-bold text-lg"
        >
          X
        </button>
        <form
          onSubmit={clearsrn}
          className="flex flex-col overflow-y-auto h-full p-5 place-items-left "
        >
          <div className="">
            <label htmlFor="name" className="text-gray-900!">
              Name:
            </label>
            <input
              value={value.name}
              onChange={(e) => {
                setvalue((prv) => ({
                  ...prv,
                  name: e.target.value,
                }));
              }}
              type="text"
              id="name"
              placeholder="Lucifer Bible"
              className=" text-gray-200! border-2 placeholder:text-blue-900 p-1 ml-5 mb-2 bg-black rounded-lg"
            ></input>
          </div>
          <div>
            {" "}
            <label htmlFor="Email" className="text-gray-900!">
              Email:
            </label>
            <input
              value={value.email} //using state current to display live
              onChange={(e) => {
                setvalue((prv) => ({
                  ...prv,
                  email: e.target.value,
                }));
              }}
              type="email"
              id="Email"
              name="mail"
              placeholder="luci123@gmail.com"
              required
              className="  text-gray-200! p-1 ml-5 mb-2 border-2   bg-black rounded-lg  placeholder:text-blue-900"
            />
          </div>{" "}
          <div>
            <label htmlFor="number" className="text-gray-900!">
              Phone Number:
            </label>
            <input
              value={value.num}
              onChange={(e) => {
                setvalue((prv) => ({
                  ...prv,
                  num: e.target.value,
                }));
              }}
              type="tel"
              name="Number"
              id="number"
              placeholder="+123456789"
              className=" text-gray-200!  p-1 placeholder:text-blue-900 ml-5 mb-2 border-2  bg-black rounded-lg"
            />
          </div>
          <div className="flex justify-center">
            <button
              type="submit"
              className="border-2 border-white rounded-lg p-1 w-20 mt-2 text-black! hover:bg-black hover:text-white! active:translate-y-0.5 active:border-amber-200"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
