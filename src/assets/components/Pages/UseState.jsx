import { useState } from "react";
import Header from "../common/Header.jsx";
import Footer from "../common/Footer.jsx";

export default function UseState() {
  let fakecount = 1;
  let [count, setcount] = useState(1);
  let changeV = () => {
    setcount(count + 1);
  };

  return (
    <div className=" bg-blue-300 w-full">
      <div>
        <Header />
      </div>
      <div className="mb-5">
        <ul className=" ml-2 text-left text-xl  mt-5 list-decimal list-inside ">
          <li className="font-bold text-lg">useState():</li>

          <p className=" hover:text-2xl! ml-3">
            A react hook that allows a functional component to store data(state)
            and update it, causing the component to re-render whenever the state
            changes. Its heart of react.
          </p>

          <div className="bg-blue-100 text-blue-900! border-2 border-blue-400 p-1 m-2 text-center wrap-break-words">
            <h2 className="font-bold text-lg  ">
              Syntex: let [state, setState] = useState(initialValue);
            </h2>
            <h3 className="font-bold text-sm  ">
              let [count, setCount] = useState(1);
            </h3>
            <p>
              Here, <strong>count</strong> is the state variable and{" "}
              <strong>setCount</strong> is the function to update it.
            </p>
            <p>
              useState(1) is a init value which says current begging of the
              count.
            </p>
          </div>

          <h3 className="font-bold text-sm mt-4">Lets Build a Example:</h3>
          <button className="text-xs border-2 border-blue-400 block mx-auto bg-blue-900! text-white! p-1 ">
            Change Count: {fakecount}
          </button>
          <p className="pt-2 hover:text-2xl!">
            this is a normal button, but it will not change its count, as we are
            not using useState() ,so will not re-render and thus will not see
            the update on screen.
            <br />
            Also if you follow react's rules like: onClick properly And all but
            still without using useState you will able to see updates in console
            but in display it won't visible, bcz react will not re-render the
            component, so we will not see the update on screen.
          </p>
          <h2 className="font-bold text-sm mt-4">
            Lets make a Button with Hook- useState.
          </h2>
          <p className="text-[8px]! hover:text-base! ">
            react says, do not call btn elemt and change it, make a function
            which changes value and then call it in onlick. so will do same
          </p>
          <button
            onClick={changeV}
            className="text-xs border-2 border-blue-400 block mx-auto bg-blue-900! text-white! p-1 "
          >
            Chhange Value {count}
          </button>
          <ul className="text-sm mt-2 hover:text-base! list-decimal list-inside">
            <li>Initialise useState import, declare</li>
            <li>
              Make a function to update the state with useState's fun setcount
            </li>
            <li>Call the function in onClick of button</li>
          </ul>
        </ul>

        <h3 className="font-bold text-sm mt-4 ml-2">Example 2:</h3>
        <p className=" hover:text-2xl! ml-4">
          with useState Hook for opening and closing a model in btn click.
          <br /> in header we added a enquiry box and btn
        </p>
        <h3 className="font-bold text-sm mt-4 ml-2">Example 3:</h3>
        <p className=" hover:text-2xl! ml-4">we made a FAQ which opens and close with click using useState also made it dynamic import from a array file and update each dynamacally using props. <br /> Check it with using footer link <strong>"FAQ"</strong></p>
      </div>
      <div>
        <Footer />
      </div>
    </div>
  );
}
