export default function Form({ data, close }) {
  return (
    <div
      className={`gap-3 flex flex-col fixed ${data ? "top-1/2" : "-top-250"} -translate-y-1/2 right-1/2 translate-x-1/2 max-h-[75dvh] w-100  bg-blue-200 rounded-4xl p-2 z-100 border-3 transition-all duration-400`}
    >
      <div
        //   For Head&btn*
        className="relative flex items-center justify-center "
      >
        <h1 className=" p-2 text-black! border-2 text-center  mt-5 text-xl bg-orange-200 rounded-2xl trim underline-offset-3">
          Enquiry Form
        </h1>
        <button onClick={close} className="pr-3 absolute right-0 top-3">
          <svg
            className="hover:h-[2em] hover:w-[2em] "
            stroke="black"
            fill="black"
            strokeWidth="0"
            viewBox="0 0 512 512"
            height="1.5em"
            width="1.5em"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M256 48C141.1 48 48 141.1 48 256s93.1 208 208 208 208-93.1 208-208S370.9 48 256 48zm52.7 283.3L256 278.6l-52.7 52.7c-6.2 6.2-16.4 6.2-22.6 0-3.1-3.1-4.7-7.2-4.7-11.3 0-4.1 1.6-8.2 4.7-11.3l52.7-52.7-52.7-52.7c-3.1-3.1-4.7-7.2-4.7-11.3 0-4.1 1.6-8.2 4.7-11.3 6.2-6.2 16.4-6.2 22.6 0l52.7 52.7 52.7-52.7c6.2-6.2 16.4-6.2 22.6 0 6.2 6.2 6.2 16.4 0 22.6L278.6 256l52.7 52.7c6.2 6.2 6.2 16.4 0 22.6-6.2 6.3-16.4 6.3-22.6 0z"></path>
          </svg>
        </button>
      </div>
      <div className="flex-1 min-h-0 rounded-2xl  bg-blue-500">
        <form className="flex flex-col overflow-y-auto h-full p-5 place-items-left ">
          <div className="">
            <label htmlFor="name" className="text-gray-900!">
              Name:
            </label>
            <input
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
              type="tel"
              name="Number"
              id="number"
              placeholder="+123456789"
              className=" text-gray-200!  p-1 placeholder:text-blue-900 ml-5 mb-2 border-2  bg-black rounded-lg"
            />
          </div>{" "}
          <div>
            <label htmlFor="select" className="text-gray-900!">
              Select item for enquiry:
            </label>
            <select
              name="Select"
              id="select"
              className="p-1 text-white!  bg-black rounded-lg ml-2"
            >
              <option value="">Select a Product</option>
              <option value="Condum">Condum</option>
              <option value="X toys">X toys</option>
              <option value="DildO">DildO</option>
              <option value="realdih">realdih</option>
            </select>
          </div>{" "}
          <div className="flex-1 min-h-0 flex flex-col">
            <label htmlFor="msg" className="text-gray-900!">
              Your Message:
            </label>

            <textarea
              required
              name="message"
              id="msg"
              placeholder="Tell us more about it..."
              className=" text-gray-200! flex-1 min-h-20 w-full resize-none mb-2 overflow-y-auto border-2 border-blue-300  p-2  bg-black rounded-lg  placeholder:text-blue-900"
            ></textarea>
          </div>
        </form>
      </div>
    </div>
  );
}
