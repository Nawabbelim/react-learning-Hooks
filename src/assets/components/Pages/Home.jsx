import Header from "../common/Header.jsx";

export default function Home() {
  return (

    
    <div className="bg-blue-300">
        <Header/>
      <div className=" bg-blue-100 text-center text-2xl text-blue-900! underline underline-offset-4">
        Lets understand Hooks.
      </div>
      <p className="text-center text-sm mt-1 text-blue-700!">
        In React, hooks are the Special Functions that allow functional
        components to use React features.
      </p>

      <div className=" grid grid-cols-3 gap-5 m-10 place-items-center ">

        <Card data="useState" />
        <Card data="useEffect" />
        <Card data="useContext" />
        <Card data="useRef" />
        <Card data="useMemo" />
        <Card data="useCallback" />
      </div>
    </div>
  );
}




 function 
Card({data}) {
  return (
    <div>
        <div className="bg-blue-800! w-40 h-50 rounded-2xl hover:rotate-180 hover: transition-transform duration-300 text-white! text-center p-2 text-xl underline underline-offset-4 decoration-dotted decoration-blue-300">
          {data}
        </div>
    </div>
  )
}
