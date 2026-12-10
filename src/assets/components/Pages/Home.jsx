import Footer from "../common/Footer.jsx";
import Header from "../common/Header.jsx";

export default function Home() {
  return (
    <div className="bg-blue-300 ">
      <Header />
      <div className="md:min-h-[73vh] min-h-[68vh] ">
        <div className=" bg-blue-300 text-center md:text-2xl text-lg text-blue-900! underline underline-offset-4">
          Lets understand Hooks.
        </div>
        <p className="text-center text-sm mt-1 text-blue-700!">
          In React, hooks are the Special Functions that allow functional
          components to use React features.
        </p>

        <div className=" p-1 grid grid-cols-3 gap-10 m-10 place-items-center ">
          <Card data="useState"  />
          <Card data="useEffect" />
          <Card data="useContext" />
          <Card data="useRef" />
          <Card data="useMemo" />
          <Card data="useCallback" />
        </div>
      </div>
      <Footer />
    </div>
  );
}

function Card({ data }) {
  return (
    <div>
      <div className="bg-blue-800! md:w-40 w-25 h-20 md:rotate-180 rounded-2xl md:hover:rotate-0 hover: transition-transform duration-300 text-white! text-center p-2 md:text-xl text-base underline underline-offset-4 decoration-dotted decoration-blue-300">
        {data}
      </div>
    </div>
  );
}
