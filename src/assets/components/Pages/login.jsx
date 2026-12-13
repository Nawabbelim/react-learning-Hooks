export default function Login() {
  return (
    <div className="h-screen grid place-items-center">
      <div
        className="
 rounded-2xl  bg-blue-500 "
      >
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
