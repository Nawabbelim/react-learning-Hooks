import { useParams } from "react-router-dom";
import Datacard from "./Datacard.jsx";
export default function ProductsDetail() {
  let obj = useParams(); //always gives a object,use: get dynamic valye
  console.log(obj); //url end point num , inshort product num

  let Card = Datacard.filter((data) => data.id == obj.id);

  //   const Card = Datacard.filter((card) => {
  //     Datacard.id === card.id;
  //   });
  return (
    <div>
      <h1>Hello this is prodct ${obj.id}</h1>
      {Card.map(() => {
        return (
          <>
            <h1>{Card.id}</h1>
            <p>{Card.description}</p>
          </>
        );
      })}
    </div>
  );
}
