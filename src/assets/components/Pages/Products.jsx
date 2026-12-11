import Header from "../common/Header";
import datacard from "./Datacard";
import Footer from "../common/Footer";
export default function Products() {
  return (
    <div>
      <Header />
      <h1 className="text-2xl text-center m-1 bg-yellow-200 text-shadow-2xs  text-shadow-amber-50">
        Mens Shirt
      </h1>
      <div className="grid grid-cols-5 p-1 justify-items-center">
        {datacard.map((obj) => {
          return <Card key={obj.id} data={obj} />;
        })}
      </div>
      <Footer />
    </div>
  );
}

function Card({ data }) {
  const { name, description, images, discountPrice, price, discount, id } =
    data;
  return (
    <div key={id}>
      <figure>
        <img src={images[0]} alt={name} className="size-30" />
        <caption>{name}</caption>
      </figure>
      <p>{description}</p>
      <span>{discount}</span>
      <span>{price}</span>
      <span>{discountPrice}</span>
    </div>
  );
}
