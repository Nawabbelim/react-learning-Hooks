export default function Form({ data, close }) {
  return (
    <div
      className={`fixed ${data ? "top-1/2" : "-top-250"} -translate-y-1/2 right-1/2 translate-x-1/2 h-110 w-100  bg-blue-200 rounded-4xl p-3 z-100 border-3 transition-all duration-400`}
    >
      <h1 className="absolute left-1/2 -translate-1/2  top-5 p-2 text-gray-300! text-center  mt-5 text-xl bg-black rounded-2xl trim underline-offset-3">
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
      <div className="absolute top-16 ">
        <form className="p-5 grid gap-3 place-items-left ">
          <div className="">
            <label htmlFor="name" className="text-gray-900!">
              Name:
            </label>
            <input
              type="text"
              id="name"
              placeholder="Lucifer Bible"
              className="text-gray-200! border-2 placeholder:text-blue-900 ml-5 mb-2 bg-black rounded-lg"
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
              className="ml-5 mb-2 border-2   bg-black rounded-lg  placeholder:text-blue-900"
            />
          </div>{" "}
          <div>
            <label htmlFor="number" className="text-gray-900!">
              Phone Number:
            </label>
            <input
              type="number"
              name="Number"
              id="number"
              placeholder="+123456789"
              className="  placeholder:text-blue-900 ml-5 mb-2 border-2  bg-black rounded-lg"
            />
          </div>{" "}
          <div>
            <label htmlFor="select" className="text-gray-900!">
              Select item for enquiry:
            </label>
            <select
              name="Select"
              id="select"
              className="text-white!  bg-black rounded-lg ml-2"
            >
              <option value="">Select a Product</option>
              <option value="Condum">Condum</option>
              <option value="X toys">X toys</option>
              <option value="DildO">DildO</option>
              <option value="realdih">realdih</option>
            </select>
          </div>{" "}
          <div>
            {" "}
            <label htmlFor="msg" className="text-gray-900! pb-5">
              Your Message:
            </label>{" "}
            <br />
            <textarea
              required
              name="message"
              id="msg"
              rows={5}
              cols={35}
              placeholder="Tell us more about it..."
              className=" border-2 border-blue-300  p-1 mt-2  bg-black rounded-lg  placeholder:text-blue-900"
            ></textarea>
          </div>
        </form>
      </div>
    </div>
  );
}
